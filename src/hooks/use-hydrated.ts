"use client";

import { useSyncExternalStore } from "react";

const subscribe = (callback: () => void) => {
  const id = window.setTimeout(callback, 0);
  return () => window.clearTimeout(id);
};

const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function useHydrated() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
