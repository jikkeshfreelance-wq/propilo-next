import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Preload } from "@react-three/drei";
import * as THREE from "three";

export function SharedCanvas({
  children,
  cameraPosition = [0, 0, 6],
  cameraFov = 42,
  fogColor = "#F4F3EE",
}: {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  cameraFov?: number;
  fogColor?: string;
}) {
  return (
    <div className="fixed inset-0 bg-[#F4F3EE] text-[#0A0A0F]">
      <Canvas
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: cameraPosition, fov: cameraFov }}
      >
        <color attach="background" args={[fogColor]} />
        <fog attach="fog" args={[fogColor, 14, 42]} />
        <Suspense fallback={null}>
          <Environment preset="city" environmentIntensity={0.55} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[6, 8, 4]} intensity={1.1} color="#FFF6E2" />
          <directionalLight position={[-6, -2, -4]} intensity={0.4} color="#E9DAB8" />

          {children}
          
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}

export function ScrollHint() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY < 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!visible) return null;
  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 pointer-events-none mix-blend-difference text-white">
      <div className="text-[10px] uppercase tracking-[0.36em] opacity-60">Scroll to travel</div>
      <div className="h-10 w-px bg-gradient-to-b from-[#C9A85A] to-transparent" />
    </div>
  );
}

export function ProgressRail({ total, active }: { total: number; active: number }) {
  return (
    <div className="hidden lg:flex fixed top-1/2 -translate-y-1/2 right-6 z-40 flex-col gap-2 pointer-events-none">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 justify-end">
          <span
            className={`h-px transition-all duration-500 ${
              i === active ? "w-8 bg-[#C9A85A]" : "w-3 bg-[#0A0A0F]/30"
            }`}
          />
        </div>
      ))}
    </div>
  );
}
