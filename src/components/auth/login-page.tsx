"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Lock, Mail, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/react-bits/spotlight-card";
import {
  resetPassword,
  signInWithGitHub,
  signInWithPassword,
  signUpWithPassword,
} from "@/lib/supabase";

type AuthMode = "login" | "signup" | "reset";

export function LoginPage() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const result =
      mode === "reset"
        ? await resetPassword(email)
        : mode === "login"
          ? await signInWithPassword(email, password)
          : await signUpWithPassword(email, password);

    setLoading(false);
    setMessage(
      result.error ??
        (mode === "reset"
          ? "Password reset email requested."
          : mode === "login"
            ? "Signed in with Supabase."
            : "Account created. Check your email if confirmations are enabled."),
    );
  };

  const continueWithGitHub = async () => {
    setGithubLoading(true);
    setMessage("Redirecting to GitHub...");

    const result = await signInWithGitHub("/");

    if (result.error) {
      setGithubLoading(false);
      setMessage(result.error);
    }
  };

  return (
    <main className="fine-noise relative grid min-h-screen overflow-hidden bg-[#050505] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#111114_48%,#050505_100%)]" />
      <div className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_28%_22%,rgba(255,51,78,.2),transparent_28%),radial-gradient(circle_at_78%_18%,rgba(57,215,255,.16),transparent_30%),radial-gradient(circle_at_54%_80%,rgba(86,240,163,.12),transparent_32%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col">
        <div className="mb-10 flex items-center justify-between">
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/28 px-4 py-2 text-sm text-zinc-300 backdrop-blur-xl transition hover:bg-white/[0.07] hover:text-white"
            href="/"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <Badge tone="accent">Supabase Auth</Badge>
        </div>

        <div className="grid flex-1 items-center gap-8 lg:grid-cols-[1.02fr_0.78fr]">
          <div>
            <Badge tone="muted">BuildSpace OS</Badge>
            <h1 className="display-text mt-5 max-w-3xl text-balance text-5xl font-semibold leading-[0.95] sm:text-7xl">
              Sign into the creator workspace.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              Auth is wired to Supabase. Email login is available, and GitHub OAuth lets every user authorize their own account instead of sharing one server token.
            </p>
            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
              {["Session", "Dashboard", "IDE"].map((item) => (
                <SpotlightCard className="p-4" key={item} spotlightColor="rgba(57, 215, 255, 0.14)">
                  <Sparkles className="mb-4 h-5 w-5 text-[var(--accent)]" />
                  <p className="font-medium">{item}</p>
                  <p className="mt-1 text-xs leading-5 text-zinc-500">Supabase-ready</p>
                </SpotlightCard>
              ))}
            </div>
          </div>

          <SpotlightCard className="p-5 sm:p-6" spotlightColor="rgba(255, 51, 78, 0.18)">
            <div className="mb-5 flex gap-2">
              {(["login", "signup", "reset"] as const).map((nextMode) => (
                <Button
                  key={nextMode}
                  onClick={() => {
                    setMode(nextMode);
                    setMessage("");
                  }}
                  size="sm"
                  type="button"
                  variant={mode === nextMode ? "primary" : "secondary"}
                >
                  {nextMode}
                </Button>
              ))}
            </div>

            <Button
              className="mb-4 w-full"
              disabled={githubLoading || loading}
              onClick={() => void continueWithGitHub()}
              type="button"
              variant="secondary"
            >
              <GithubIcon className="h-4 w-4" />
              {githubLoading ? "Opening GitHub..." : "Continue with GitHub"}
            </Button>

            <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-zinc-600">
              <span className="h-px flex-1 bg-white/10" />
              or use email
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <form className="space-y-4" onSubmit={submit}>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm text-zinc-400">
                  <Mail className="h-4 w-4" />
                  Email
                </span>
                <Input
                  autoComplete="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@studio.com"
                  required
                  type="email"
                  value={email}
                />
              </label>

              {mode !== "reset" ? (
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm text-zinc-400">
                    <Lock className="h-4 w-4" />
                    Password
                  </span>
                  <Input
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    minLength={6}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="6+ characters"
                    required
                    type="password"
                    value={password}
                  />
                </label>
              ) : null}

              <Button className="w-full" disabled={loading} type="submit" variant="primary">
                {loading ? "Working..." : mode === "reset" ? "Send reset email" : mode === "login" ? "Log in" : "Create account"}
              </Button>
            </form>

            {message ? (
              <p className="mt-4 rounded-[8px] border border-white/10 bg-white/[0.045] p-3 text-sm leading-6 text-zinc-300">
                {message}
              </p>
            ) : null}
          </SpotlightCard>
        </div>
      </div>
    </main>
  );
}
