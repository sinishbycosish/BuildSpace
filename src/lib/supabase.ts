import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

const missingSupabaseConfig =
  "Supabase credentials are not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.";

export const userIntegrationAuth = {
  github: {
    name: "GitHub",
    provider: "github",
    scopes: "read:user user:email repo",
  },
  googleCalendar: {
    name: "Google Calendar",
    provider: "google",
    scopes:
      "openid email profile https://www.googleapis.com/auth/calendar.readonly https://www.googleapis.com/auth/calendar.events",
  },
  googleDrive: {
    name: "Google Drive",
    provider: "google",
    scopes: "openid email profile https://www.googleapis.com/auth/drive.file",
  },
  spotify: {
    name: "Spotify",
    provider: "spotify",
    scopes: "user-read-email user-read-private user-read-playback-state user-read-currently-playing",
  },
  slack: {
    name: "Slack",
    provider: "slack_oidc",
    scopes: "openid profile email",
  },
  discord: {
    name: "Discord",
    provider: "discord",
    scopes: "identify email guilds",
  },
} as const;

export type UserIntegrationId = keyof typeof userIntegrationAuth;

const userIntegrationStorageKey = "buildspace-user-integrations";

function getOAuthRedirectTo(nextPath = "/", integrationId?: UserIntegrationId) {
  if (typeof window === "undefined") {
    return undefined;
  }

  const url = new URL("/auth/callback", window.location.origin);
  url.searchParams.set("next", nextPath);

  if (integrationId) {
    url.searchParams.set("integration", integrationId);
  }

  return url.toString();
}

function readConnectedIntegrations() {
  if (typeof window === "undefined") {
    return new Set<UserIntegrationId>();
  }

  try {
    const value = window.localStorage.getItem(userIntegrationStorageKey);
    const parsed = value ? (JSON.parse(value) as UserIntegrationId[]) : [];
    return new Set(parsed.filter((id) => id in userIntegrationAuth));
  } catch {
    return new Set<UserIntegrationId>();
  }
}

export function rememberUserIntegration(integrationId: UserIntegrationId) {
  if (typeof window === "undefined") {
    return;
  }

  const connected = readConnectedIntegrations();
  connected.add(integrationId);
  window.localStorage.setItem(userIntegrationStorageKey, JSON.stringify([...connected]));
}

export function getSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  if (!browserClient) {
    browserClient = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }

  return browserClient;
}

export async function signInWithPassword(email: string, password: string) {
  const supabase = getSupabaseBrowserClient();

  if (!supabase) {
    return { error: missingSupabaseConfig };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return { error: error?.message };
}

export async function signUpWithPassword(email: string, password: string) {
  const supabase = getSupabaseBrowserClient();

  if (!supabase) {
    return { error: missingSupabaseConfig };
  }

  const { error } = await supabase.auth.signUp({ email, password });
  return { error: error?.message };
}

export async function resetPassword(email: string) {
  const supabase = getSupabaseBrowserClient();

  if (!supabase) {
    return { error: missingSupabaseConfig };
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email);
  return { error: error?.message };
}

export async function signInWithGitHub(nextPath = "/") {
  return connectUserIntegration("github", nextPath);
}

export async function connectUserIntegration(
  integrationId: UserIntegrationId,
  nextPath = "/#workspace",
) {
  const supabase = getSupabaseBrowserClient();
  const config = userIntegrationAuth[integrationId];

  if (!supabase) {
    return { error: missingSupabaseConfig };
  }

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) {
    return { error: sessionError.message };
  }

  const redirectTo = getOAuthRedirectTo(nextPath, integrationId);

  if (!session) {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: config.provider,
      options: {
        redirectTo,
        scopes: config.scopes,
      },
    });

    return { error: error?.message };
  }

  const existingIdentity = session.user.identities?.find(
    (identity) => identity.provider === config.provider,
  );

  if (existingIdentity) {
    rememberUserIntegration(integrationId);
    return { error: undefined };
  }

  const { error } = await supabase.auth.linkIdentity({
    provider: config.provider,
    options: {
      redirectTo,
      scopes: config.scopes,
    },
  });

  return { error: error?.message };
}

export async function getUserIntegrationStates() {
  const supabase = getSupabaseBrowserClient();
  const localConnected = readConnectedIntegrations();

  if (!supabase) {
    return Object.entries(userIntegrationAuth).map(([id, config]) => ({
      id: id as UserIntegrationId,
      name: config.name,
      provider: config.provider,
      status: "needs-auth" as const,
      error: missingSupabaseConfig,
    }));
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    return Object.entries(userIntegrationAuth).map(([id, config]) => ({
      id: id as UserIntegrationId,
      name: config.name,
      provider: config.provider,
      status: "needs-auth" as const,
      error: error.message,
    }));
  }

  return Object.entries(userIntegrationAuth).map(([id, config]) => {
    const integrationId = id as UserIntegrationId;
    const identity = user?.identities?.find((item) => item.provider === config.provider);
    const connected = localConnected.has(integrationId) || Boolean(identity && integrationId === "github");

    return {
      id: integrationId,
      name: config.name,
      provider: config.provider,
      status: connected ? ("connected" as const) : ("ready" as const),
      username:
        typeof identity?.identity_data?.user_name === "string"
          ? identity.identity_data.user_name
          : undefined,
    };
  });
}
