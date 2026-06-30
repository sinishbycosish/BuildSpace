/**
 * A tiny, render-safe store for live scroll physics data.
 *
 * Scroll velocity changes every animation frame. Pushing that straight into
 * React state (useState/zustand) would re-render every subscribed component
 * 60 times a second. Instead this is a plain pub-sub: components that need
 * to *react* to it (rare — e.g. a velocity-driven glow) subscribe via
 * `useScrollPhysics`, and components that just need to *read* the latest
 * value inside a rAF/DOM loop (the common case) call `getScrollPhysics()`
 * directly with no re-render at all.
 */

export type ScrollPhysicsState = {
  /** Signed scroll velocity in px/frame, as reported by Lenis. */
  velocity: number;
  /** -1 scrolling up, 1 scrolling down, 0 idle. */
  direction: -1 | 0 | 1;
  /** Overall scroll progress of the page, 0–1. */
  progress: number;
  /** Whether the user is actively scrolling right now. */
  isScrolling: boolean;
};

const state: ScrollPhysicsState = {
  velocity: 0,
  direction: 0,
  progress: 0,
  isScrolling: false,
};

const listeners = new Set<() => void>();

export function getScrollPhysics(): ScrollPhysicsState {
  return state;
}

export function setScrollPhysics(next: Partial<ScrollPhysicsState>) {
  Object.assign(state, next);
  for (const listener of listeners) listener();
}

export function subscribeScrollPhysics(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
