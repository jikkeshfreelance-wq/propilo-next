import { createFileRoute } from "@tanstack/react-router";
import { useFrame, useThree } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useMemo } from "react";
import { SharedCanvas, ProgressRail, ScrollHint } from "../components/3d/Shared";

export const Route = createFileRoute("/careers")({
  component: CareersPage,
});

const CAREERS = [
  {
    chapter: "C/01",
    title: "Build the next orbit with us.",
    body: "Designers, engineers and strategists. Remote-first, deeply collaborative, allergic to mediocrity.",
    meta: ["Remote-first", "Collaborative", "High standards"],
  },
  {
    chapter: "C/02",
    title: "Senior AI Engineer",
    body: "Build the next generation of autonomous agents. Heavy focus on LLM orchestration, RAG, and Python/Rust backend systems.",
    meta: ["Python", "Rust", "LLMs"],
  },
  {
    chapter: "C/03",
    title: "Product Designer",
    body: "Design interfaces that feel inevitable. Crafting 0-1 products with an emphasis on motion, typography, and dark mode aesthetics.",
    meta: ["Figma", "Framer", "Motion"],
  },
];

const SPACING = 14;

function CareersPage() {
  return (
    <>
      <SharedCanvas cameraPosition={[0, 0, 6]} fogColor="#0A0A0F">
        <color attach="background" args={["#0A0A0F"]} />
        <fog attach="fog" args={["#0A0A0F", 14, 42]} />
        <ScrollControls pages={CAREERS.length} damping={0.25}>
          <AscensionScene />
          <Scroll html style={{ width: "100%" }}>
            <Overlay />
          </Scroll>
        </ScrollControls>
      </SharedCanvas>
      <ScrollHint />
      <ProgressRail total={CAREERS.length} active={0} />
    </>
  );
}

function AscensionScene() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const { camera, pointer } = useThree();
  const lookTarget = useRef(new THREE.Vector3());

  useFrame((_, dt) => {
    const t = scroll.offset;
    const z = -t * SPACING * (CAREERS.length - 1);
    
    const arcX = Math.sin(t * Math.PI * 2) * 0.4;
    const arcY = Math.cos(t * Math.PI * 1.6) * 0.2;
    
    camera.position.x += (pointer.x * 1.5 + arcX - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-pointer.y * 0.8 + arcY - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (z + 6 - camera.position.z) * Math.min(1, dt * 3);
    
    lookTarget.current.set(0, 0, z - 2);
    camera.lookAt(lookTarget.current);
  });

  return (
    <group ref={group}>
      <LightBeams />
      {CAREERS.map((_, i) => (
        <Rings key={i} position={[0, 0, -SPACING * i]} seed={i} />
      ))}
    </group>
  );
}

function LightBeams() {
  const grp = useRef<THREE.Group>(null!);
  
  const beams = useMemo(() => {
    return Array.from({ length: 40 }, () => ({
      x: (Math.random() - 0.5) * 15,
      z: (Math.random() - 0.5) * 50,
      h: 5 + Math.random() * 20,
      s: 0.5 + Math.random() * 1.5,
      o: Math.random() * Math.PI * 2
    }));
  }, []);

  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      const b = beams[i];
      c.position.y = ((clock.elapsedTime * b.s + b.o) % 20) - 10;
      (c as THREE.Mesh).material && ((c as any).material.opacity = 0.1 + Math.sin(clock.elapsedTime * b.s) * 0.2);
    });
  });

  return (
    <group ref={grp}>
      {beams.map((b, i) => (
        <mesh key={i} position={[b.x, 0, b.z]}>
          <cylinderGeometry args={[0.02, 0.02, b.h, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#C9A85A" : "#FFFFFF"} transparent opacity={0.15} />
        </mesh>
      ))}
    </group>
  );
}

function Rings({ position, seed }: { position: [number, number, number]; seed: number }) {
  const grp = useRef<THREE.Group>(null!);
  
  useFrame(({ clock }) => {
    grp.current.rotation.x = Math.PI / 2;
    grp.current.position.y = Math.sin(clock.elapsedTime * 0.5 + seed) * 0.5;
  });

  return (
    <group position={position} ref={grp}>
      {Array.from({ length: 3 }).map((_, i) => (
        <mesh key={i} position={[0, 0, (i - 1) * 0.4]}>
          <torusGeometry args={[2.5 + i * 0.5, 0.005, 8, 128]} />
          <meshBasicMaterial color="#C9A85A" transparent opacity={0.3 - i * 0.05} />
        </mesh>
      ))}
    </group>
  );
}

function Overlay() {
  return (
    <div className="relative pointer-events-none text-[#F4F3EE]" style={{ height: `${CAREERS.length * 100}vh` }}>
      {CAREERS.map((w, i) => (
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
              <h2 className="mt-6 font-display font-medium text-balance text-[#F4F3EE]" style={{ fontSize: "clamp(2.4rem, 6vw, 5.4rem)", lineHeight: 0.98, letterSpacing: "-0.03em" }}>
                {w.title}
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#A0A0AB] text-pretty" style={i % 2 ? { marginLeft: "auto" } : undefined}>
                {w.body}
              </p>
              {w.meta && (
                <div className={`mt-8 flex flex-wrap gap-2 ${i % 2 ? "justify-end" : ""}`} style={i % 2 ? { marginLeft: "auto" } : undefined}>
                  {w.meta.map((m, idx) => (
                    <span key={m} className="font-mono text-[10px] uppercase tracking-widest border border-[#F4F3EE]/20 px-3 py-1.5 bg-[#0A0A0F]/50 backdrop-blur text-[#F4F3EE]">
                      {m}
                    </span>
                  ))}
                </div>
              )}
              {i !== 0 && (
                <div className={`mt-10 flex gap-3 ${i % 2 ? "justify-end" : ""}`}>
                  <a href="mailto:careers@propilo.com" className="pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C9A85A] text-[#0A0A0F] text-sm tracking-wide hover:bg-[#F4F3EE] transition-colors">
                    Apply Now
                    <span aria-hidden>→</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
