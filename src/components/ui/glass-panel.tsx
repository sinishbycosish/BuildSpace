import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  strong?: boolean;
};

export function GlassPanel({
  className,
  strong = false,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        strong ? "glass-strong" : "glass",
        "relative overflow-hidden rounded-[8px]",
        className,
      )}
      {...props}
    />
  );
}
