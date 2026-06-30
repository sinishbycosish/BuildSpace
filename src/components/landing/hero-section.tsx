"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Command, MousePointer2 } from "lucide-react";

function ScreenContent() {
  return (
    <div className="screen-content">
      <div className="screen-topbar">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-300" />
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
        </div>
        <span>buildspace://workspace</span>
        <Command className="h-3.5 w-3.5 text-white/45" />
      </div>

      <div className="screen-grid">
        <div className="screen-card screen-focus">
          <span>Focus</span>
          <strong>24:12</strong>
          <i />
        </div>
        <div className="screen-card">
          <span>IDE</span>
          <p>run dev</p>
        </div>
        <div className="screen-card">
          <span>Runway</span>
          <p>$14,204</p>
        </div>
        <div className="screen-card screen-wide">
          <span>Contributions</span>
          <div className="screen-heatmap">
            {Array.from({ length: 56 }, (_, index) => (
              <b key={index} />
            ))}
          </div>
        </div>
        <div className="screen-card">
          <span>AI</span>
          <p>ready</p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const sp = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.62 });

  const lidRotate = useTransform(sp, [0, 0.5], [-105, 0]);
  const lidGlow = useTransform(sp, [0.18, 0.38], [0, 1]);
  const screenOpacity = useTransform(sp, [0.24, 0.44], [0, 1]);
  const bootOpacity = useTransform(sp, [0.18, 0.28, 0.42, 0.52], [0, 1, 1, 0]);
  const contentOpacity = useTransform(sp, [0.42, 0.58], [0, 1]);
  const contentScale = useTransform(sp, [0.42, 0.58], [0.96, 1]);

  const sceneScale = useTransform(sp, [0, 0.48, 0.78, 1], [0.92, 1, 1.22, 13]);
  const sceneOpacity = useTransform(sp, [0.88, 1], [1, 0]);
  const baseOpacity = useTransform(sp, [0.58, 0.82], [1, 0]);

  const camX = useTransform(sp, [0, 0.72, 1], [0, 0, -92]);
  const camY = useTransform(sp, [0, 0.5, 1], [42, 0, 34]);
  const camRotY = useTransform(sp, [0, 0.72, 1], [0, 0, 4]);
  const camRotX = useTransform(sp, [0, 0.5, 1], [8, 0, -3]);

  const farY = useTransform(sp, [0, 1], [0, -180]);
  const midY = useTransform(sp, [0, 1], [0, -360]);
  const nearY = useTransform(sp, [0, 1], [0, -620]);
  const sceneY = useTransform(sp, [0, 0.42, 0.82, 1], [-86, 0, -8, -22]);

  const promptOpacity = useTransform(sp, [0, 0.13, 0.32], [1, 1, 0]);
  const enterOpacity = useTransform(sp, [0.52, 0.62, 0.78, 0.9], [0, 1, 1, 0]);
  const sideOpacity = useTransform(sp, [0, 0.12, 0.75, 0.92], [0.45, 1, 0.8, 0]);
  const cursorY = useTransform(sp, [0, 1], [0, 44]);
  const packetOpacity = useTransform(sp, [0.34, 0.44, 0.68, 0.78], [0, 1, 1, 0]);
  const packetScale = useTransform(sp, [0.34, 0.58, 0.78], [0.72, 1, 0.34]);
  const packetOneX = useTransform(sp, [0.34, 0.58, 0.78], [-280, -160, -8]);
  const packetOneY = useTransform(sp, [0.34, 0.58, 0.78], [-84, -22, 2]);
  const packetOneRotate = useTransform(sp, [0.34, 0.58, 0.78], [-14, 7, 0]);
  const packetTwoX = useTransform(sp, [0.34, 0.58, 0.78], [270, 160, 10]);
  const packetTwoY = useTransform(sp, [0.34, 0.58, 0.78], [58, 16, 4]);
  const packetTwoRotate = useTransform(sp, [0.34, 0.58, 0.78], [13, -6, 0]);
  const packetThreeX = useTransform(sp, [0.34, 0.58, 0.78], [24, 46, 0]);
  const packetThreeY = useTransform(sp, [0.34, 0.58, 0.78], [-190, -124, 0]);
  const packetThreeRotate = useTransform(sp, [0.34, 0.58, 0.78], [2, 15, 0]);

  return (
    <section className="computer-intro" id="top" ref={ref}>
      <div className="computer-sticky">
        <motion.div className="computer-far-field" style={{ y: farY }} />
        <motion.div className="computer-grid-field" style={{ y: midY }} />
        <motion.div className="computer-floor" style={{ y: nearY }} />

        <motion.div className="computer-side computer-side-left" style={{ opacity: sideOpacity }}>
          <span>01</span>
          <p>open</p>
          <span>02</span>
          <p>power</p>
        </motion.div>
        <motion.div className="computer-side computer-side-right" style={{ opacity: sideOpacity }}>
          <span>03</span>
          <p>load site</p>
          <span>04</span>
          <p>enter</p>
        </motion.div>

        <motion.div
          className="computer-camera"
          style={{
            x: camX,
            y: camY,
            rotateX: camRotX,
            rotateY: camRotY,
          }}
        >
          <motion.div
            className="computer-scene"
            style={{
              scale: sceneScale,
              opacity: sceneOpacity,
              y: sceneY,
            }}
          >
            <motion.div
              className="computer-lid"
              style={{
                rotateX: lidRotate,
              }}
            >
              <div className="computer-lid-shell" />
              <div className="computer-screen-frame">
                <motion.div className="computer-screen-glow" style={{ opacity: lidGlow }} />
                <motion.div className="computer-boot" style={{ opacity: bootOpacity }}>
                  <span />
                  <p>POWER</p>
                </motion.div>
                <motion.div
                  className="computer-screen-content"
                  style={{ opacity: contentOpacity, scale: contentScale }}
                >
                  <ScreenContent />
                </motion.div>
                <motion.div
                  className="computer-screen-glare"
                  style={{ opacity: screenOpacity }}
                />
              </div>
            </motion.div>

            <motion.div className="computer-base-wrap" style={{ opacity: baseOpacity }}>
              <div className="computer-base">
                <div className="computer-keys">
                  {Array.from({ length: 56 }, (_, index) => (
                    <i className={index % 13 === 0 ? "wide" : ""} key={index} />
                  ))}
                </div>
                <div className="computer-trackpad" />
              </div>
              <div className="computer-shadow" />
            </motion.div>

            <motion.div className="computer-packets" style={{ opacity: packetOpacity }}>
              <motion.span
                className="computer-packet"
                style={{
                  x: packetOneX,
                  y: packetOneY,
                  rotate: packetOneRotate,
                  scale: packetScale,
                }}
              >
                AI
              </motion.span>
              <motion.span
                className="computer-packet"
                style={{
                  x: packetTwoX,
                  y: packetTwoY,
                  rotate: packetTwoRotate,
                  scale: packetScale,
                }}
              >
                IDE
              </motion.span>
              <motion.span
                className="computer-packet"
                style={{
                  x: packetThreeX,
                  y: packetThreeY,
                  rotate: packetThreeRotate,
                  scale: packetScale,
                }}
              >
                TIME
              </motion.span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className="computer-prompt" style={{ opacity: promptOpacity }}>
          <span>Scroll to boot</span>
          <motion.i style={{ y: cursorY }}>
            <MousePointer2 className="h-4 w-4" />
            <ArrowDown className="h-4 w-4" />
          </motion.i>
        </motion.div>

        <motion.div className="computer-enter-prompt" style={{ opacity: enterOpacity }}>
          keep scrolling to enter
        </motion.div>
      </div>
    </section>
  );
}
