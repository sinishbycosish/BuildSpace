"use client";

import { useCallback, useRef, type ReactNode } from "react";
import {
  ChevronsLeftRight,
  Maximize2,
  Minus,
  PanelLeftClose,
  PanelRightClose,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import type { WindowState } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { appIcons } from "@/components/os/app-icons";
import { useBuildSpaceStore } from "@/store/use-buildspace-store";

type DesktopWindowProps = {
  windowState: WindowState;
  children: ReactNode;
};

export function DesktopWindow({ windowState, children }: DesktopWindowProps) {
  const startRef = useRef({
    pointerX: 0,
    pointerY: 0,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const moveWindow = useBuildSpaceStore((state) => state.moveWindow);
  const resizeWindow = useBuildSpaceStore((state) => state.resizeWindow);
  const focusWindow = useBuildSpaceStore((state) => state.focusWindow);
  const closeWindow = useBuildSpaceStore((state) => state.closeWindow);
  const minimizeWindow = useBuildSpaceStore((state) => state.minimizeWindow);
  const snapWindow = useBuildSpaceStore((state) => state.snapWindow);
  const Icon = appIcons[windowState.id];

  const beginMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if ((event.target as HTMLElement).closest("button")) return;

      focusWindow(windowState.id);
      startRef.current = {
        pointerX: event.clientX,
        pointerY: event.clientY,
        x: windowState.x,
        y: windowState.y,
        width: windowState.width,
        height: windowState.height,
      };

      const handleMove = (moveEvent: PointerEvent) => {
        moveWindow(
          windowState.id,
          startRef.current.x + moveEvent.clientX - startRef.current.pointerX,
          startRef.current.y + moveEvent.clientY - startRef.current.pointerY,
        );
      };

      const handleUp = () => {
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
      };

      window.addEventListener("pointermove", handleMove);
      window.addEventListener("pointerup", handleUp);
    },
    [focusWindow, moveWindow, windowState],
  );

  const beginResize = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      focusWindow(windowState.id);
      startRef.current = {
        pointerX: event.clientX,
        pointerY: event.clientY,
        x: windowState.x,
        y: windowState.y,
        width: windowState.width,
        height: windowState.height,
      };

      const handleMove = (moveEvent: PointerEvent) => {
        resizeWindow(
          windowState.id,
          startRef.current.width + moveEvent.clientX - startRef.current.pointerX,
          startRef.current.height + moveEvent.clientY - startRef.current.pointerY,
        );
      };

      const handleUp = () => {
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
      };

      window.addEventListener("pointermove", handleMove);
      window.addEventListener("pointerup", handleUp);
    },
    [focusWindow, resizeWindow, windowState],
  );

  if (!windowState.open) {
    return null;
  }

  return (
    <motion.section
      animate={{ opacity: windowState.minimized ? 0 : 1, scale: windowState.minimized ? 0.94 : 1 }}
      className={cn(
        "desktop-window glass-strong absolute flex flex-col overflow-hidden rounded-[8px]",
        windowState.minimized && "is-minimized pointer-events-none",
      )}
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      onPointerDown={() => focusWindow(windowState.id)}
      style={{
        left: windowState.x,
        top: windowState.y,
        width: windowState.width,
        height: windowState.height,
        zIndex: windowState.z,
        borderColor: `${windowState.accent}44`,
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 bg-black/20 px-3"
        onPointerDown={beginMove}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px]"
            style={{ background: `${windowState.accent}22`, color: windowState.accent }}
          >
            <Icon className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-medium text-white">{windowState.title}</h3>
            <p className="truncate text-xs text-zinc-500">{windowState.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            aria-label={`Snap ${windowState.title} left`}
            onClick={() => snapWindow(windowState.id, "left")}
            size="icon"
            title="Snap left"
            variant="ghost"
          >
            <PanelLeftClose className="h-4 w-4" />
          </Button>
          <Button
            aria-label={`Snap ${windowState.title} right`}
            onClick={() => snapWindow(windowState.id, "right")}
            size="icon"
            title="Snap right"
            variant="ghost"
          >
            <PanelRightClose className="h-4 w-4" />
          </Button>
          <Button
            aria-label={`Maximize ${windowState.title}`}
            onClick={() => snapWindow(windowState.id, "full")}
            size="icon"
            title="Maximize"
            variant="ghost"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
          <Button
            aria-label={`Minimize ${windowState.title}`}
            onClick={() => minimizeWindow(windowState.id)}
            size="icon"
            title="Minimize"
            variant="ghost"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button
            aria-label={`Close ${windowState.title}`}
            onClick={() => closeWindow(windowState.id)}
            size="icon"
            title="Close"
            variant="ghost"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="window-scroll min-h-0 flex-1 overflow-auto p-4">{children}</div>
      <button
        aria-label={`Resize ${windowState.title}`}
        className="absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-[6px] text-zinc-500 transition hover:bg-white/10 hover:text-white"
        onPointerDown={beginResize}
        type="button"
      >
        <ChevronsLeftRight className="h-4 w-4 rotate-45" />
      </button>
    </motion.section>
  );
}
