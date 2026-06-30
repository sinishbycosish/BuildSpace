"use client";

import { useSyncExternalStore } from "react";
import {
  getScrollPhysics,
  subscribeScrollPhysics,
  type ScrollPhysicsState,
} from "@/lib/scroll-physics";

/**
 * Reactive access to live scroll velocity/direction/progress.
 * Use sparingly — every emitted update re-renders the subscriber.
 * For most "make it feel physical" effects, prefer driving a ref/DOM
 * style directly off `getScrollPhysics()` inside a rAF loop instead.
 */
export function useScrollPhysics(): ScrollPhysicsState {
  return useSyncExternalStore(subscribeScrollPhysics, getScrollPhysics, getScrollPhysics);
}
