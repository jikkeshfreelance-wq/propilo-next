import { createFileRoute } from "@tanstack/react-router";
import { useFrame, useThree } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll, Float, Line } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useMemo } from "react";
import { SharedCanvas, ProgressRail, ScrollHint } from "../components/3d/Shared";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

const SERVICES = [
  {
    chapter: "S/01",
    title: "AI Agents that do the work",
    body: "Sales replies, support tickets, follow-ups, data entry — handled 24/7 by an AI workforce that reports to your team.",
    meta: ["Lead in", "Agent replies", "Qualifies", "Books meeting", "Revenue"],
  },
  {
    chapter: "S/02",
    title: "Products that ship in weeks",
    body: "Your SaaS, mobile app or internal tool — designed, built and live in 6 weeks, not 6 months.",
    meta: ["Idea", "Design", "Build", "Launch", "Grow"],
  },
  {
    chapter: "S/03",
    title: "Growth on autopilot",
    body: "SEO, content and ads that bring buyers in — wired to an AI agent that turns them into customers.",
    meta: ["Get found", "Get clicked", "Get replied", "Get closed", "Get paid"],
  },
  {
    chapter: "S/04",
    title: "Hardware & Embedded AI",
    body: "Edge AI, custom firmware, IoT fleets, robotics. We talk to anything with a sensor.",
    meta: ["Sense", "Process", "Decide", "Act", "Report"],
  },
  {
    chapter: "S/05",
    title: "Cloud, Data & Integration",
    body: "Data platforms, integrations, and cloud infra engineered for the AI era.",
    meta: ["Ingest", "Transform", "Store", "Serve", "Monitor"],
  },
];

const SPACING = 14;

function ServicesPage() {
  return (
    <>
      <SharedCanvas cameraPosition={[0, 0, 6]}>
        <ScrollControls pages={SERVICES.length} damping={0.25}>
          <NeuralScene />
          <Scroll html style={{ width: "100%" }}>
            <Overlay />
          </Scroll>
        </ScrollControls>
      </SharedCanvas>
      <ScrollHint />
      <ProgressRail total={SERVICES.length} active={0} />
    </>
  );
}

function NeuralScene() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const { camera, pointer } = useThree();
  const lookTarget = useRef(new THREE.Vector3());

  useFrame((_, dt) => {
    const t = scroll.offset;
    const z = -t * SPACING * (SERVICES.length - 1);
    
    const arcX = Math.sin(t * Math.PI * 2) * 0.4;
    const arcY = Math.cos(t * Math.PI * 1.6) * 0.2;
    
    camera.position.x += (pointer.x * 1.2 + arcX - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-pointer.y * 0.6 + arcY - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (z + 6 - camera.position.z) * Math.min(1, dt * 3);
    
    lookTarget.current.set(0, 0, z - 2);
    camera.lookAt(lookTarget.current);
    
    if (group.current) {
      group.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={group}>
      {SERVICES.map((_, i) => (
        <NeuralCluster key={i} position={[0, 0, -SPACING * i]} seed={i} />
      ))}
    </group>
  );
}

function NeuralCluster({ position, seed }: { position: [number, number, number]; seed: number }) {
  const nodes = useMemo(() => {
    return Array.from({ length: 45 }, (_, i) => {
      const r = 1.5 + Math.random() * 2.5;
      const t = Math.random() * Math.PI * 2;
      const p = (Math.random() - 0.5) * Math.PI;
      return new THREE.Vector3(
        Math.cos(t) * Math.cos(p) * r,
        Math.sin(p) * r,
        Math.sin(t) * Math.cos(p) * r
      );
    });
  }, [seed]);

  const lines = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    nodes.forEach((n, i) => {
      nodes.slice(i + 1).forEach((m) => {
        if (n.distanceTo(m) < 1.8) pts.push(n, m);
      });
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);

  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.1 + seed;
    grp.current.rotation.x = Math.sin(clock.elapsedTime * 0.05 + seed) * 0.2;
  });

  return (
    <group position={position} ref={grp}>
      <Float floatIntensity={0.8} rotationIntensity={0.5} speed={1.2}>
        {nodes.map((n, i) => (
          <mesh key={i} position={n}>
            <sphereGeometry args={[i % 5 === 0 ? 0.08 : 0.03, 16, 16]} />
            <meshStandardMaterial 
              color={i % 4 === 0 ? "#C9A85A" : "#FFFFFF"} 
              emissive={i % 4 === 0 ? "#C9A85A" : "#FFFFFF"} 
              emissiveIntensity={0.8} 
            />
          </mesh>
        ))}
        <lineSegments geometry={lines}>
          <lineBasicMaterial color="#0A0A0F" transparent opacity={0.15} />
        </lineSegments>
      </Float>
    </group>
  );
}

function Overlay() {
  return (
    <div className="relative pointer-events-none" style={{ height: `${SERVICES.length * 100}vh` }}>
      {SERVICES.map((w, i) => (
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
