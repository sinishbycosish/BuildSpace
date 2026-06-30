"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
};

type SpotlightStyle = CSSProperties & {
  "--mouse-x"?: string;
  "--mouse-y"?: string;
  "--spotlight-color"?: string;
};

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(255, 255, 255, 0.25)",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      className={cn("card-spotlight", className)}
      onMouseMove={(event) => {
        const card = ref.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
        card.style.setProperty("--spotlight-color", spotlightColor);
      }}
      ref={ref}
      style={
        {
          "--spotlight-color": spotlightColor,
        } as SpotlightStyle
      }
    >
      {children}
    </div>
  );
}
