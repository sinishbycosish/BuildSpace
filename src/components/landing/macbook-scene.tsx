"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, PerspectiveCamera } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import { MathUtils, type Group, type Mesh } from "three";

type MacbookSceneProps = {
  openAmount: number;
};

function LaptopModel({ openAmount }: MacbookSceneProps) {
  const screenRef = useRef<Group>(null);
  const glowRef = useRef<Mesh>(null);
  const bootLines = useMemo(() => [0.22, 0.4, 0.58, 0.76], []);

  useFrame(({ clock }) => {
    if (screenRef.current) {
      const target = MathUtils.lerp(1.55, 0.22, openAmount);
      screenRef.current.rotation.x = MathUtils.lerp(
        screenRef.current.rotation.x,
        target,
        0.08,
      );
    }

    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.7) * 0.04);
    }
  });

  return (
    <Float floatIntensity={0.7} rotationIntensity={0.18} speed={1.5}>
      <group rotation={[-0.18, -0.44, 0.06]} position={[0.15, -0.18, 0]}>
        <mesh position={[0, -0.08, 0]} receiveShadow>
          <boxGeometry args={[4.25, 0.16, 2.72]} />
          <meshStandardMaterial color="#18181b" metalness={0.78} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0.03, -0.02]}>
          <boxGeometry args={[3.74, 0.025, 2.18]} />
          <meshStandardMaterial color="#0d0d10" metalness={0.32} roughness={0.48} />
        </mesh>
        <mesh position={[0, 0.055, 0.48]}>
          <boxGeometry args={[1.05, 0.028, 0.56]} />
          <meshStandardMaterial color="#222226" metalness={0.6} roughness={0.25} />
        </mesh>
        {Array.from({ length: 42 }, (_, index) => (
          <mesh
            key={index}
            position={[
              -1.66 + (index % 14) * 0.255,
              0.07,
              -0.76 + Math.floor(index / 14) * 0.23,
            ]}
          >
            <boxGeometry args={[0.18, 0.018, 0.12]} />
            <meshStandardMaterial
              color={index % 5 === 0 ? "#2f3035" : "#202025"}
              roughness={0.36}
            />
          </mesh>
        ))}
        <group ref={screenRef} position={[0, 0.03, -1.42]} rotation={[1.55, 0, 0]}>
          <mesh position={[0, 1.24, -0.06]} castShadow>
            <boxGeometry args={[4.05, 2.54, 0.14]} />
            <meshStandardMaterial color="#151519" metalness={0.72} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.24, -0.142]}>
            <boxGeometry args={[3.72, 2.16, 0.018]} />
            <meshBasicMaterial color="#09090b" />
          </mesh>
          <mesh ref={glowRef} position={[0, 1.24, -0.156]}>
            <planeGeometry args={[3.62, 2.06]} />
            <meshBasicMaterial color="#ff334e" transparent opacity={0.12 + openAmount * 0.16} />
          </mesh>
          <Html
            center
            distanceFactor={1.22}
            position={[0, 1.24, -0.18]}
            transform
            zIndexRange={[2, 0]}
          >
            <div className="h-[210px] w-[360px] overflow-hidden rounded-[8px] border border-white/10 bg-[#070709] p-3 text-[8px] text-white shadow-2xl">
              <div className="mb-2 flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[7px] text-white/70">
                  BuildSpace OS
                </span>
              </div>
              <div className="grid h-[180px] grid-cols-[64px_1fr] gap-2">
                <div className="rounded-[6px] bg-white/[0.06] p-2">
                  {["Tasks", "AI", "Files", "Cash"].map((item) => (
                    <div
                      className="mb-1.5 rounded bg-white/[0.08] px-1.5 py-1 text-white/70"
                      key={item}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-[6px] bg-red-500/20 p-2">
                    <div className="mb-1 h-2 w-16 rounded bg-white/50" />
                    <div className="h-10 rounded bg-white/10" />
                  </div>
                  <div className="rounded-[6px] bg-sky-400/16 p-2">
                    <div className="mb-1 h-2 w-12 rounded bg-white/50" />
                    {bootLines.map((line, index) => (
                      <div
                        className="mb-1 h-1.5 rounded bg-white/20"
                        key={line}
                        style={{ width: `${line * 100}%`, opacity: 0.42 + index * 0.1 }}
                      />
                    ))}
                  </div>
                  <div className="col-span-2 rounded-[6px] bg-white/[0.07] p-2">
                    <div className="mb-2 flex gap-1">
                      {["#ff334e", "#39d7ff", "#56f0a3", "#ffca5c"].map((color) => (
                        <span
                          className="h-5 flex-1 rounded"
                          key={color}
                          style={{ background: color }}
                        />
                      ))}
                    </div>
                    <div className="h-8 rounded bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </Html>
        </group>
      </group>
    </Float>
  );
}

export function MacbookScene({ openAmount }: MacbookSceneProps) {
  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      shadows
    >
      <PerspectiveCamera makeDefault fov={35} position={[0, 1.7, 6.2]} />
      <ambientLight intensity={0.84} />
      <directionalLight
        castShadow
        intensity={1.7}
        position={[3, 4, 5]}
        shadow-mapSize-height={1024}
        shadow-mapSize-width={1024}
      />
      <pointLight color="#ff334e" intensity={4} position={[-2.4, 1.4, 2.4]} />
      <pointLight color="#39d7ff" intensity={2.2} position={[2.8, 2, 1.4]} />
      <Suspense fallback={null}>
        <LaptopModel openAmount={openAmount} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
