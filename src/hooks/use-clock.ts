"use client";

import { useSyncExternalStore } from "react";

const subscribe = (callback: () => void) => {
  const firstTick = window.setTimeout(callback, 0);
  const timer = window.setInterval(callback, 30_000);

  return () => {
    window.clearTimeout(firstTick);
    window.clearInterval(timer);
  };
};

const getSnapshot = () => Math.floor(Date.now() / 30_000);
const getServerSnapshot = () => 0;

export function useClock() {
  const tick = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (tick === 0) {
    return {
      time: "--:--",
      day: "Today",
    };
  }

  const date = new Date(tick * 30_000);

  return {
    time: date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }),
    day: date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    }),
  };
}
