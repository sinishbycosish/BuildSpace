"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bell, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useBuildSpaceStore } from "@/store/use-buildspace-store";

export function NotificationCenter() {
  const open = useBuildSpaceStore((state) => state.notificationsOpen);
  const setOpen = useBuildSpaceStore((state) => state.setNotificationsOpen);
  const notifications = useBuildSpaceStore((state) => state.notifications);
  const dismiss = useBuildSpaceStore((state) => state.dismissNotification);

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          animate={{ opacity: 1, x: 0 }}
          className="glass-strong fixed right-4 top-20 z-[160] w-[min(24rem,calc(100vw-2rem))] rounded-[8px] p-4"
          exit={{ opacity: 0, x: 24 }}
          initial={{ opacity: 0, x: 32 }}
          transition={{ duration: 0.22 }}
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-[8px] bg-white/[0.07]">
                <Bell className="h-4 w-4 text-[var(--accent)]" />
              </div>
              <div>
                <p className="font-medium">Notifications</p>
                <p className="text-xs text-zinc-500">{notifications.length} updates</p>
              </div>
            </div>
            <Button aria-label="Close notifications" onClick={() => setOpen(false)} size="icon" variant="ghost">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-3">
            {notifications.length ? (
              notifications.map((notification) => (
                <div
                  className="rounded-[8px] border border-white/10 bg-white/[0.05] p-3"
                  key={notification.id}
                >
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <Badge tone={notification.tone}>{notification.time}</Badge>
                    <Button
                      aria-label={`Dismiss ${notification.title}`}
                      onClick={() => dismiss(notification.id)}
                      size="icon"
                      variant="quiet"
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="font-medium">{notification.title}</p>
                  <p className="mt-1 text-sm leading-5 text-zinc-400">{notification.body}</p>
                </div>
              ))
            ) : (
              <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-6 text-center text-sm text-zinc-500">
                You are clear.
              </div>
            )}
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
