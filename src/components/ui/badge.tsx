import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "accent" | "success" | "info" | "warning" | "muted";
};

const tones = {
  default: "border-white/12 bg-white/[0.06] text-zinc-200",
  accent: "border-red-300/25 bg-red-500/15 text-red-100",
  success: "border-emerald-300/25 bg-emerald-400/15 text-emerald-100",
  info: "border-sky-300/25 bg-sky-400/15 text-sky-100",
  warning: "border-amber-300/25 bg-amber-300/14 text-amber-100",
  muted: "border-white/10 bg-white/[0.04] text-zinc-400",
};

export function Badge({
  className,
  tone = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
