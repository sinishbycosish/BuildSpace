"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";

type ModelViewerProps = {
  url: string;
  className?: string;
  exposure?: number;
};

function Model({ url }: { url: string }) {
  const model = useGLTF(url);

  return (
    <Float floatIntensity={0.45} rotationIntensity={0.22} speed={1.15}>
      <primitive object={model.scene} scale={1.25} />
    </Float>
  );
}

export function ModelViewer({ url, className, exposure = 0.72 }: ModelViewerProps) {
  return (
    <div className={className}>
      <Canvas dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight intensity={2.4} position={[3, 3, 4]} />
        <Suspense fallback={null}>
          <Model url={url} />
          <Environment preset="city" environmentIntensity={exposure} />
        </Suspense>
        <OrbitControls
          autoRotate
          autoRotateSpeed={0.7}
          enableDamping
          enablePan={false}
          maxDistance={6}
          minDistance={2.2}
        />
      </Canvas>
    </div>
  );
}
