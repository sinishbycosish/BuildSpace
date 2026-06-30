"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { setScrollPhysics } from "@/lib/scroll-physics";

/**
 * Wraps the app in Lenis for real momentum/inertia scrolling (the wheel
 * doesn't move the page directly — it applies a force, and the page eases
 * toward the target with its own deceleration curve) and publishes live
 * velocity/direction into the scroll-physics store for any component that
 * wants to react to it (see `ScrollPhysicsLayer` and `useScrollPhysics`).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.35,
    });

    lenis.on("scroll", (instance) => {
      const velocity = instance.velocity;
      const direction = velocity > 0.05 ? 1 : velocity < -0.05 ? -1 : 0;

      setScrollPhysics({
        velocity,
        direction,
        progress: instance.progress,
        isScrolling: Math.abs(velocity) > 0.05,
      });
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setScrollPhysics({ velocity: 0, direction: 0, isScrolling: false });
    };
  }, []);

  return children;
}
