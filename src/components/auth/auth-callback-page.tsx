"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/react-bits/spotlight-card";
import {
  getSupabaseBrowserClient,
  rememberUserIntegration,
  userIntegrationAuth,
  type UserIntegrationId,
} from "@/lib/supabase";

function getSafeNextPath() {
  const params = new URLSearchParams(window.location.search);
  const next = params.get("next") ?? "/";

  return next.startsWith("/") ? next : "/";
}

export function AuthCallbackPage() {
  const [message, setMessage] = useState("Finishing GitHub sign in...");

  useEffect(() => {
    let active = true;

    const finishAuth = async () => {
      const supabase = getSupabaseBrowserClient();

      if (!supabase) {
        setMessage("Supabase credentials are missing. Add the public URL and anon key.");
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      const integration = params.get("integration");

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          const {
            data: { session },
          } = await supabase.auth.getSession();

          if (!session) {
            setMessage(error.message);
            return;
          }
        }
      } else {
        await supabase.auth.getSession();
      }

      if (integration && integration in userIntegrationAuth) {
        rememberUserIntegration(integration as UserIntegrationId);
      }

      if (active) {
        window.location.replace(getSafeNextPath());
      }
    };

    void finishAuth();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="fine-noise relative grid min-h-screen place-items-center overflow-hidden bg-[#050505] px-4 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,.12),transparent_28%),linear-gradient(180deg,#050505,#09090b)]" />
      <SpotlightCard className="relative z-10 w-full max-w-md p-6 text-center" spotlightColor="rgba(255,255,255,0.14)">
        <Badge tone="accent">GitHub OAuth</Badge>
        <Loader2 className="mx-auto mt-6 h-8 w-8 animate-spin text-white/70" />
        <h1 className="display-text mt-5 text-3xl font-semibold">Connecting your account</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">{message}</p>
      </SpotlightCard>
    </main>
  );
}
