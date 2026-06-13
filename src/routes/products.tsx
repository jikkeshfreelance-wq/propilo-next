import { createFileRoute } from "@tanstack/react-router";
import { useFrame, useThree } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll, Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useMemo } from "react";
import { SharedCanvas, ProgressRail, ScrollHint } from "../components/3d/Shared";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
});

const PRODUCTS = [
  {
    chapter: "P/01",
    title: "Pulse",
    body: "Turns raw business data into clear decisions, live dashboards, and priority alerts. Built for teams that want speed, visibility, and control across operations.",
    meta: ["AI-powered business intelligence", "Live dashboards", "Priority alerts"],
  },
  {
    chapter: "P/02",
    title: "Flow",
    body: "Handles repetitive work across sales, support, HR, and operations. Reduces manual effort, improves response times, and keeps your business running smoothly.",
    meta: ["Intelligent automation engine", "Sales & Support automation", "HR workflows"],
  },
  {
    chapter: "P/03",
    title: "Nexus",
    body: "Connects your existing tools, workflows, and customer touchpoints into one unified system. Makes your stack faster, smarter, and easier to manage.",
    meta: ["AI integration platform", "Unified system", "Stack optimization"],
  },
];

const SPACING = 14;

function ProductsPage() {
  return (
    <>
      <SharedCanvas cameraPosition={[0, 0, 6]}>
        <ScrollControls pages={PRODUCTS.length} damping={0.25}>
          <StrataScene />
          <Scroll html style={{ width: "100%" }}>
            <Overlay />
          </Scroll>
        </ScrollControls>
      </SharedCanvas>
      <ScrollHint />
      <ProgressRail total={PRODUCTS.length} active={0} />
    </>
  );
}

function StrataScene() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const { camera, pointer } = useThree();
  const lookTarget = useRef(new THREE.Vector3());

  useFrame((_, dt) => {
    const t = scroll.offset;
    const z = -t * SPACING * (PRODUCTS.length - 1);
    
    const arcX = Math.sin(t * Math.PI * 2) * 0.4;
    const arcY = Math.cos(t * Math.PI * 1.6) * 0.2;
    
    camera.position.x += (pointer.x * 1.5 + arcX - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-pointer.y * 0.8 + arcY - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (z + 6 - camera.position.z) * Math.min(1, dt * 3);
    
    lookTarget.current.set(0, 0, z - 2);
    camera.lookAt(lookTarget.current);
    
    if (group.current) {
      group.current.rotation.y = t * 0.3;
    }
  });

  return (
    <group ref={group}>
      {PRODUCTS.map((_, i) => (
        <StrataCluster key={i} position={[0, 0, -SPACING * i]} seed={i} />
      ))}
    </group>
  );
}

function StrataCluster({ position, seed }: { position: [number, number, number]; seed: number }) {
  const grp = useRef<THREE.Group>(null!);
  
  useFrame(({ clock }) => {
    grp.current.rotation.y = Math.sin(clock.elapsedTime * 0.2 + seed) * 0.3;
    grp.current.rotation.x = Math.sin(clock.elapsedTime * 0.15 + seed) * 0.1;
    
    grp.current.children.forEach((c, i) => {
      c.position.y = Math.sin(clock.elapsedTime * 0.5 + i + seed) * 0.15 + (i - 1.5) * 0.5;
    });
  });

  return (
    <group position={position} ref={grp}>
      {Array.from({ length: 4 }).map((_, i) => (
        <mesh key={i} position={[0, (i - 1.5) * 0.5, 0]} rotation={[-Math.PI / 2 + 0.2, 0, 0]}>
          <planeGeometry args={[3, 3]} />
          <MeshTransmissionMaterial 
            color={i % 2 === 0 ? "#FFFFFF" : "#C9A85A"}
            transmission={0.9} 
            thickness={0.1} 
            roughness={0.1} 
            ior={1.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={`h-${i}`} position={[(Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 1]}>
          <boxGeometry args={[0.05, 0.05, 0.05]} />
          <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={1} />
        </mesh>
      ))}
    </group>
  );
}

function Overlay() {
  return (
    <div className="relative pointer-events-none" style={{ height: `${PRODUCTS.length * 100}vh` }}>
      {PRODUCTS.map((w, i) => (
        <section
          key={i}
          className="absolute left-0 right-0 h-screen flex items-center"
          style={{ top: `${i * 100}vh` }}
        >
          <div className={`w-full max-w-[1400px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 ${i % 2 ? "md:justify-items-end" : ""}`}>
            <div className={`md:col-span-6 ${i % 2 ? "md:col-start-7 text-right" : "md:col-start-1"}`}>
              <div className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-[#C9A85A] ${i % 2 ? "flex-row-reverse" : ""}`}>
                <span className="h-px w-8 bg-[#C9A85A]" />
                {w.chapter}
              </div>
              <h2 className="mt-6 font-display font-medium text-balance" style={{ fontSize: "clamp(2.4rem, 6vw, 5.4rem)", lineHeight: 0.98, letterSpacing: "-0.03em" }}>
                {w.title}
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#5A5A66] text-pretty" style={i % 2 ? { marginLeft: "auto" } : undefined}>
                {w.body}
              </p>
              {w.meta && (
                <div className={`mt-8 flex flex-wrap gap-2 ${i % 2 ? "justify-end" : ""}`} style={i % 2 ? { marginLeft: "auto" } : undefined}>
                  {w.meta.map((m, idx) => (
                    <span key={m} className="font-mono text-[10px] uppercase tracking-widest border border-[#0A0A0F]/20 px-3 py-1.5 bg-[#F4F3EE]/50 backdrop-blur">
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
