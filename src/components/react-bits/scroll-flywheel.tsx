"use client";

import { useEffect, useRef } from "react";
import { Zap } from "lucide-react";
import { getScrollPhysics } from "@/lib/scroll-physics";

const IDLE_SPIN = 0.05; // deg/frame baseline, so it's always quietly alive
const SPIN_GAIN = 0.6; // how much scroll velocity adds to angular velocity
const FRICTION = 0.945; // how quickly momentum bleeds off (closer to 1 = coasts longer)
const MAX_SPIN = 9; // deg/frame hard cap so a huge flick can't send it haywire

/**
 * One centerpiece, not the whole page: a flywheel that actually behaves
 * like one. Scrolling adds angular momentum to it; it keeps spinning after
 * you stop, gradually losing speed to "friction," exactly like a real
 * wheel would. It never resets to a fixed pose — the only inputs are
 * momentum in, friction out.
 */
export function ScrollFlywheel({ className }: { className?: string }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let angleOuter = 0;
    let angleInner = 0;
    let angularVelocity = 0;
    let glow = 0;
    let rafId = 0;

    const tick = () => {
      if (!prefersReducedMotion) {
        const { velocity } = getScrollPhysics();

        angularVelocity += velocity * SPIN_GAIN;
        angularVelocity = Math.max(-MAX_SPIN, Math.min(MAX_SPIN, angularVelocity));
        angularVelocity *= FRICTION;

        const effectiveSpin =
          angularVelocity + (angularVelocity >= 0 ? IDLE_SPIN : -IDLE_SPIN);

        angleOuter += effectiveSpin;
        angleInner -= effectiveSpin * 0.62;

        const targetGlow = Math.min(1, Math.abs(angularVelocity) / 4);
        glow += (targetGlow - glow) * 0.08;

        if (outerRef.current) {
          outerRef.current.style.transform = `rotate(${angleOuter}deg)`;
        }
        if (innerRef.current) {
          innerRef.current.style.transform = `rotate(${angleInner}deg)`;
        }
        if (coreRef.current) {
          const scale = 1 + glow * 0.14;
          coreRef.current.style.transform = `scale(${scale})`;
          coreRef.current.style.setProperty("--flywheel-glow", glow.toFixed(3));
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className={className ? `flywheel ${className}` : "flywheel"}>
      <div className="flywheel-ring flywheel-ring-outer" ref={outerRef}>
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="flywheel-ring flywheel-ring-inner" ref={innerRef} />
      <div className="flywheel-core" ref={coreRef}>
        <Zap className="h-7 w-7" strokeWidth={1.6} />
      </div>
    </div>
  );
}
