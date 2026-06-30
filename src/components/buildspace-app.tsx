"use client";

import { useEffect, useRef } from "react";
import { AppProviders } from "@/components/providers/app-providers";
import { HeroSection } from "@/components/landing/hero-section";
import { LandingSections } from "@/components/landing/landing-sections";
import { OSExperience } from "@/components/os/os-experience";
import { ScrollProgress } from "@/components/react-bits/scroll-progress";
import { ScrollFlywheel } from "@/components/react-bits/scroll-flywheel";
import { SmoothScroll } from "@/components/react-bits/smooth-scroll";
import { useBuildSpaceStore } from "@/store/use-buildspace-store";

function ThemeBridge() {
  const theme = useBuildSpaceStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", theme.accent);
    const hex = theme.accent.replace("#", "");
    const rgb = hex.match(/.{1,2}/g)?.map((value) => parseInt(value, 16));

    if (rgb?.length === 3) {
      root.style.setProperty("--accent-rgb", rgb.join(" "));
    }

    root.style.setProperty("--glass-blur", `${theme.blur}px`);
    root.style.setProperty("--glass-alpha", `${theme.glass / 100}`);
  }, [theme]);

  return null;
}

function UsageTracker() {
  const tickUsage = useBuildSpaceStore((state) => state.tickUsage);
  const recordInteraction = useBuildSpaceStore((state) => state.recordInteraction);
  const lastActivityRef = useRef(0);

  useEffect(() => {
    lastActivityRef.current = Date.now();

    const markInteraction = () => {
      lastActivityRef.current = Date.now();
      recordInteraction();
    };

    window.addEventListener("pointerdown", markInteraction, { passive: true });
    window.addEventListener("keydown", markInteraction);

    const interval = window.setInterval(() => {
      tickUsage(Date.now() - lastActivityRef.current < 90_000);
    }, 1000);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("pointerdown", markInteraction);
      window.removeEventListener("keydown", markInteraction);
    };
  }, [recordInteraction, tickUsage]);

  return null;
}

export function BuildSpaceApp() {
  return (
    <AppProviders>
      <ThemeBridge />
      <UsageTracker />
      <ScrollProgress />
      <SmoothScroll>
        <main className="relative isolate min-h-screen">
          <HeroSection />
          <section className="flex min-h-[70vh] items-center justify-center px-4">
            <div className="flex flex-col items-center gap-5 text-center">
              <ScrollFlywheel />
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                Scroll to spin it up
              </p>
            </div>
          </section>
          <LandingSections />
          <OSExperience />
        </main>
      </SmoothScroll>
    </AppProviders>
  );
}
