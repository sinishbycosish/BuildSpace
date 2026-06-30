"use client";

import { useMemo } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { motion } from "framer-motion";
import {
  Bell,
  Bot,
  CheckCircle2,
  Command,
  Focus,
  Gauge,
  GitPullRequest,
  Grip,
  Headphones,
  Search,
  Settings2,
  Sparkles,
  SunMedium,
  Timer,
} from "lucide-react";
import { appWindows } from "@/lib/data";
import type { AppId } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { DesktopWindow } from "@/components/os/desktop-window";
import { AppModule } from "@/components/os/app-modules";
import { CommandPalette } from "@/components/os/command-palette";
import { NotificationCenter } from "@/components/os/notification-center";
import { appIcons } from "@/components/os/app-icons";
import { useClock } from "@/hooks/use-clock";
import { cn } from "@/lib/utils";
import { useBuildSpaceStore } from "@/store/use-buildspace-store";

function wallpaperClass(wallpaper: string) {
  if (wallpaper === "midnight") {
    return "bg-[radial-gradient(circle_at_50%_0%,rgba(57,215,255,.18),transparent_34%),linear-gradient(135deg,#030305,#101014_42%,#020203)]";
  }

  if (wallpaper === "studio") {
    return "bg-[radial-gradient(circle_at_18%_22%,rgba(250,204,21,.13),transparent_30%),radial-gradient(circle_at_82%_16%,rgba(255,51,78,.17),transparent_32%),linear-gradient(135deg,#050505,#15110f_46%,#030303)]";
  }

  return "bg-[radial-gradient(circle_at_16%_18%,rgba(255,51,78,.22),transparent_28%),radial-gradient(circle_at_78%_12%,rgba(57,215,255,.16),transparent_32%),radial-gradient(circle_at_64%_88%,rgba(86,240,163,.12),transparent_34%),linear-gradient(135deg,#050505,#121216_48%,#020202)]";
}

function TopBar() {
  const { time, day } = useClock();
  const setCommandOpen = useBuildSpaceStore((state) => state.setCommandOpen);
  const setNotificationsOpen = useBuildSpaceStore((state) => state.setNotificationsOpen);
  const notifications = useBuildSpaceStore((state) => state.notifications);
  const openWindow = useBuildSpaceStore((state) => state.openWindow);

  return (
    <div className="relative z-50 flex items-center gap-3 rounded-full border border-white/10 bg-black/28 px-3 py-2 backdrop-blur-2xl">
      <button
        className="display-text flex shrink-0 items-center gap-2 rounded-full px-2 py-1.5 text-sm font-semibold transition hover:bg-white/[0.07]"
        onClick={() => openWindow("dashboard")}
        type="button"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--accent)]">B</span>
        <span className="hidden sm:inline">BuildSpace OS</span>
      </button>
      <div className="relative hidden min-w-0 flex-1 md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <button
          className="h-9 w-full rounded-full border border-white/10 bg-white/[0.04] pl-9 pr-3 text-left text-sm text-zinc-500 transition hover:bg-white/[0.08]"
          onClick={() => setCommandOpen(true)}
          type="button"
        >
          Search apps, files, tasks...
        </button>
      </div>
      <div className="ml-auto hidden text-right text-xs text-zinc-400 sm:block">
        <p>{time}</p>
        <p>{day}</p>
      </div>
      <Button aria-label="Open command palette" onClick={() => setCommandOpen(true)} size="icon" variant="ghost">
        <Command className="h-4 w-4" />
      </Button>
      <Button
        aria-label="Open notifications"
        className="relative"
        onClick={() => setNotificationsOpen(true)}
        size="icon"
        variant="ghost"
      >
        <Bell className="h-4 w-4" />
        {notifications.length ? (
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--accent)]" />
        ) : null}
      </Button>
    </div>
  );
}

function WorkspaceSidebar() {
  const openWindow = useBuildSpaceStore((state) => state.openWindow);
  const activeWindow = useBuildSpaceStore((state) => state.activeWindow);
  const tasks = useBuildSpaceStore((state) => state.tasks);

  return (
    <aside className="glass relative z-30 hidden w-64 shrink-0 rounded-[8px] p-3 xl:block">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-medium">Creator HQ</p>
          <p className="text-xs text-zinc-500">Studio workspace</p>
        </div>
        <Grip className="h-4 w-4 text-zinc-500" />
      </div>
      <div className="space-y-1">
        {appWindows.slice(0, 7).map((app) => {
          const Icon = appIcons[app.id];
          return (
            <button
              className={cn(
                "flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left text-sm transition hover:bg-white/[0.07]",
                activeWindow === app.id && "bg-white/[0.09] text-white",
              )}
              key={app.id}
              onClick={() => openWindow(app.id)}
              type="button"
            >
              <Icon className="h-4 w-4" style={{ color: app.accent }} />
              <span className="min-w-0 flex-1 truncate">{app.title}</span>
              <span className="text-xs text-zinc-600">{app.shortcut}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-3">
        <GlassPanel className="p-3">
          <div className="mb-3 flex items-center gap-2">
            <Focus className="h-4 w-4 text-[var(--accent)]" />
            <p className="text-sm font-medium">Focus mode</p>
          </div>
          <div className="h-2 rounded-full bg-white/[0.08]">
            <div className="h-2 w-[74%] rounded-full bg-[var(--accent)]" />
          </div>
          <p className="mt-2 text-xs text-zinc-500">74% of today protected</p>
        </GlassPanel>
        <GlassPanel className="p-3">
          <p className="mb-3 text-sm font-medium">Goals</p>
          {["Publish trailer", "Close sponsor", "Ship portfolio"].map((goal, index) => (
            <div className="mb-2 flex items-center gap-2 text-xs text-zinc-400" key={goal}>
              {index === 0 ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
              ) : (
                <Timer className="h-3.5 w-3.5 text-zinc-500" />
              )}
              {goal}
            </div>
          ))}
        </GlassPanel>
        <GlassPanel className="p-3">
          <p className="mb-2 text-sm font-medium">Task pulse</p>
          <p className="display-text text-3xl font-semibold">{tasks.length}</p>
          <p className="text-xs text-zinc-500">active tasks tracked</p>
        </GlassPanel>
      </div>
    </aside>
  );
}

function DesktopWidgets() {
  return (
    <div className="absolute right-4 top-20 z-20 hidden w-60 space-y-3 2xl:block">
      <GlassPanel className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-500">Weather</p>
            <p className="display-text mt-1 text-3xl font-semibold">24C</p>
          </div>
          <SunMedium className="h-8 w-8 text-amber-200" />
        </div>
      </GlassPanel>
      <GlassPanel className="p-4">
        <div className="mb-3 flex items-center gap-2">
          <Headphones className="h-4 w-4 text-emerald-300" />
          <p className="text-sm font-medium">Spotify</p>
        </div>
        <p className="text-sm text-zinc-400">Deep Focus Radio</p>
        <div className="mt-3 h-1.5 rounded-full bg-white/[0.08]">
          <div className="h-1.5 w-[48%] rounded-full bg-emerald-300" />
        </div>
      </GlassPanel>
      <GlassPanel className="p-4">
        <div className="mb-3 flex items-center gap-2">
          <GitPullRequest className="h-4 w-4 text-zinc-400" />
          <p className="text-sm font-medium">GitHub</p>
        </div>
        <p className="text-sm text-zinc-400">3 PRs awaiting review</p>
      </GlassPanel>
      <GlassPanel className="p-4">
        <div className="mb-3 flex items-center gap-2">
          <Bot className="h-4 w-4 text-amber-200" />
          <p className="text-sm font-medium">AI</p>
        </div>
        <p className="text-sm text-zinc-400">Launch memory updated 31m ago</p>
      </GlassPanel>
    </div>
  );
}

function Dock() {
  const windows = useBuildSpaceStore((state) => state.windows);
  const openWindow = useBuildSpaceStore((state) => state.openWindow);
  const setCommandOpen = useBuildSpaceStore((state) => state.setCommandOpen);

  return (
    <div className="absolute bottom-4 left-1/2 z-[120] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/12 bg-black/40 px-3 py-2 shadow-2xl backdrop-blur-2xl">
      {appWindows.map((app) => {
        const Icon = appIcons[app.id];
        const active = windows[app.id].open && !windows[app.id].minimized;
        return (
          <Tooltip.Root key={app.id}>
            <Tooltip.Trigger asChild>
              <button
                aria-label={`Open ${app.title}`}
                className={cn(
                  "relative grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.055] text-zinc-300 transition hover:-translate-y-1 hover:bg-white/[0.1]",
                  active && "bg-white/[0.13] text-white",
                )}
                onClick={() => openWindow(app.id)}
                type="button"
              >
                <Icon className="h-5 w-5" style={{ color: active ? app.accent : undefined }} />
                {active ? (
                  <span
                    className="absolute -bottom-1 h-1 w-4 rounded-full"
                    style={{ background: app.accent }}
                  />
                ) : null}
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                className="rounded-[6px] border border-white/10 bg-black/90 px-2 py-1 text-xs text-white"
                sideOffset={8}
              >
                {app.title}
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        );
      })}
      <span className="mx-1 h-8 w-px bg-white/10" />
      <Button aria-label="Open settings" onClick={() => openWindow("settings")} size="icon" variant="ghost">
        <Settings2 className="h-5 w-5" />
      </Button>
      <Button aria-label="Open command palette" onClick={() => setCommandOpen(true)} size="icon" variant="primary">
        <Command className="h-5 w-5" />
      </Button>
    </div>
  );
}

function MobileLauncher() {
  const openWindow = useBuildSpaceStore((state) => state.openWindow);

  return (
    <div className="mb-4 grid grid-cols-2 gap-2 xl:hidden">
      {appWindows.map((app) => {
        const Icon = appIcons[app.id];
        return (
          <button
            className="glass flex items-center gap-3 rounded-[8px] p-3 text-left"
            key={app.id}
            onClick={() => openWindow(app.id)}
            type="button"
          >
            <Icon className="h-4 w-4" style={{ color: app.accent }} />
            <span className="text-sm">{app.title}</span>
          </button>
        );
      })}
    </div>
  );
}

export function OSExperience() {
  const windows = useBuildSpaceStore((state) => state.windows);
  const theme = useBuildSpaceStore((state) => state.theme);
  const openWindow = useBuildSpaceStore((state) => state.openWindow);
  const visibleWindows = useMemo(
    () =>
      appWindows
        .map((app) => windows[app.id])
        .filter((windowState) => windowState.open)
        .sort((a, b) => a.z - b.z),
    [windows],
  );

  return (
    <section className="relative border-t border-white/10 px-3 py-16 sm:px-5" id="workspace">
      <div className="mx-auto mb-8 max-w-7xl text-center">
        <Badge tone="accent">Live Workspace</Badge>
        <h2 className="display-text mx-auto mt-5 max-w-4xl text-balance text-4xl font-semibold leading-tight text-white sm:text-6xl">
          The OS is running below.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-lg leading-8 text-zinc-400">
          Open apps from the dock, move windows, snap layouts, edit notes, stream AI responses, drag tasks, upload files, and tune the desktop theme.
        </p>
      </div>

      <div
        className={cn(
          "desktop-stage fine-noise relative mx-auto flex h-[820px] max-w-[1480px] gap-3 overflow-hidden rounded-[8px] border border-white/12 p-3 shadow-[0_40px_120px_rgba(0,0,0,.55)]",
          wallpaperClass(theme.wallpaper),
          theme.focusMode && "ring-1 ring-[var(--accent)]/60",
        )}
      >
        <WorkspaceSidebar />
        <div className="relative min-w-0 flex-1">
          <TopBar />
          <MobileLauncher />
          <DesktopWidgets />
          <div className="pointer-events-none absolute inset-0 z-0">
            <motion.div
              animate={{ opacity: [0.22, 0.44, 0.22], scale: [1, 1.06, 1] }}
              className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]"
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-x-12 top-28 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />
          </div>

          {visibleWindows.map((windowState) => (
            <DesktopWindow key={windowState.id} windowState={windowState}>
              <AppModule id={windowState.id as AppId} />
            </DesktopWindow>
          ))}

          {!visibleWindows.length ? (
            <div className="grid h-[calc(100%-4rem)] place-items-center">
              <GlassPanel className="max-w-md p-6 text-center">
                <Gauge className="mx-auto mb-4 h-8 w-8 text-[var(--accent)]" />
                <p className="display-text text-2xl font-semibold">No windows open</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Use the dock or command palette to bring a workspace back.
                </p>
                <Button className="mt-5" onClick={() => openWindow("dashboard")} variant="primary">
                  <Sparkles className="h-4 w-4" />
                  Open dashboard
                </Button>
              </GlassPanel>
            </div>
          ) : null}
        </div>
        <Dock />
      </div>

      <CommandPalette />
      <NotificationCenter />
    </section>
  );
}
