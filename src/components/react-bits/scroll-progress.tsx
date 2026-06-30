"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { getScrollPhysics } from "@/lib/scroll-physics";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  // Read live velocity straight from the store in a rAF loop (no React
  // re-renders) so the bar visibly surges and glows with scroll speed,
  // then relaxes — a small, cheap way to make momentum legible.
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let current = 0;
    let rafId = 0;

    const tick = () => {
      const { velocity } = getScrollPhysics();
      const target = Math.min(1, Math.abs(velocity) / 18);
      current += (target - current) * 0.12;

      const node = fillRef.current;
      if (node) {
        node.style.setProperty("--scroll-heat", current.toFixed(3));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="scroll-glass-progress">
      <motion.div className="scroll-glass-fill" ref={fillRef} style={{ scaleX }}>
        <span className="scroll-glass-sheen" />
        <span className="scroll-glass-heat" />
      </motion.div>
    </div>
  );
}
