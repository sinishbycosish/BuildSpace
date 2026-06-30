"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: (index % 7) * 0.35,
  scale: 0.45 + (index % 5) * 0.18,
}));

export function AmbientStage() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 80, damping: 22 });
  const smoothY = useSpring(cursorY, { stiffness: 80, damping: 22 });

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [cursorX, cursorY]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="aurora-field absolute inset-x-[-12%] top-[-18%] h-[58rem] opacity-80 blur-3xl" />
      <div className="mesh-glow absolute inset-0 opacity-80" />
      <div className="noise fine-noise absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute left-1/2 top-24 h-[70rem] w-[70rem] -translate-x-1/2 rounded-full border border-white/[0.05]" />
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.span
            animate={{
              y: [0, -24, 0],
              opacity: [0.18, 0.74, 0.18],
            }}
            className="absolute h-1 w-1 rounded-full bg-white/70 shadow-[0_0_18px_rgba(255,255,255,0.5)]"
            initial={false}
            key={particle.id}
            style={{
              left: particle.left,
              top: particle.top,
              scale: particle.scale,
            }}
            transition={{
              duration: 5 + (particle.id % 5),
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <motion.div
        className="absolute h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,51,78,.24),rgba(57,215,255,.08)_42%,transparent_70%)] blur-2xl"
        style={{ x: smoothX, y: smoothY }}
      />
    </div>
  );
}
