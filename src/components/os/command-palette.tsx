"use client";

import { useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Search, X } from "lucide-react";
import { appWindows } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { appIcons } from "@/components/os/app-icons";
import { useBuildSpaceStore } from "@/store/use-buildspace-store";

const quickActions = [
  "Create launch task",
  "Summarize active note",
  "Upload file",
  "Export portfolio PDF",
  "Review revenue",
];

export function CommandPalette() {
  const open = useBuildSpaceStore((state) => state.commandOpen);
  const setOpen = useBuildSpaceStore((state) => state.setCommandOpen);
  const query = useBuildSpaceStore((state) => state.searchQuery);
  const setQuery = useBuildSpaceStore((state) => state.setSearchQuery);
  const openWindow = useBuildSpaceStore((state) => state.openWindow);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!open);
      }

      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  const filteredApps = useMemo(() => {
    const normalized = query.toLowerCase();
    return appWindows.filter((app) =>
      [app.title, app.description, app.shortcut]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="command-backdrop fixed inset-0 z-[200] grid place-items-start px-4 pt-[12vh] backdrop-blur-sm"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onMouseDown={() => setOpen(false)}
        >
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="glass-strong mx-auto w-full max-w-2xl rounded-[8px] p-3"
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-2 pb-3">
              <Search className="h-5 w-5 text-zinc-500" />
              <Input
                autoFocus
                className="border-0 bg-transparent px-0 ring-0 focus:bg-transparent focus:ring-0"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search apps, actions, files, tasks..."
                value={query}
              />
              <Button
                aria-label="Close command palette"
                onClick={() => setOpen(false)}
                size="icon"
                variant="ghost"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="max-h-[58vh] overflow-auto p-2">
              <p className="mb-2 px-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
                Apps
              </p>
              <div className="space-y-1">
                {filteredApps.map((app) => {
                  const Icon = appIcons[app.id];
                  return (
                    <button
                      className="flex w-full items-center gap-3 rounded-[8px] px-3 py-3 text-left transition hover:bg-white/[0.08]"
                      key={app.id}
                      onClick={() => openWindow(app.id)}
                      type="button"
                    >
                      <span
                        className="grid h-10 w-10 place-items-center rounded-[8px]"
                        style={{ background: `${app.accent}22`, color: app.accent }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-white">{app.title}</span>
                        <span className="block truncate text-sm text-zinc-500">
                          {app.description}
                        </span>
                      </span>
                      <Badge tone="muted">
                        <Command className="mr-1 h-3 w-3" />
                        {app.shortcut}
                      </Badge>
                    </button>
                  );
                })}
              </div>

              <p className="mb-2 mt-5 px-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
                Quick actions
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {quickActions.map((action) => (
                  <button
                    className="rounded-[8px] border border-white/10 bg-white/[0.04] px-3 py-3 text-left text-sm text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"
                    key={action}
                    onClick={() => setOpen(false)}
                    type="button"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
