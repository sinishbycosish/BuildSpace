"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ScrollStackProps = {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  blurAmount?: number;
};

type ScrollStackItemProps = {
  children: ReactNode;
  className?: string;
};

export function ScrollStack({
  children,
  className,
  itemDistance = 84,
  itemScale = 0.045,
  blurAmount = 1.8,
}: ScrollStackProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-scroll-stack-card]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportCenter = window.innerHeight * 0.52;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height * 0.5;
        const distance = Math.max(-1.4, Math.min(1.4, (cardCenter - viewportCenter) / window.innerHeight));
        const progress = 1 - Math.min(1, Math.abs(distance));
        const pinnedLift = Math.max(0, -distance) * itemDistance;
        const scale = 1 - Math.max(0, -distance) * itemScale;

        card.style.setProperty("--stack-y", `${pinnedLift + index * 6}px`);
        card.style.setProperty("--stack-scale", `${scale}`);
        card.style.setProperty("--stack-opacity", `${0.56 + progress * 0.44}`);
        card.style.setProperty("--stack-blur", `${Math.max(0, 1 - progress) * blurAmount}px`);
      });
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [blurAmount, itemDistance, itemScale]);

  return <div className={cn("scroll-stack", className)} ref={ref}>{children}</div>;
}

export function ScrollStackItem({ children, className }: ScrollStackItemProps) {
  return (
    <div className={cn("scroll-stack-card", className)} data-scroll-stack-card>
      {children}
    </div>
  );
}
