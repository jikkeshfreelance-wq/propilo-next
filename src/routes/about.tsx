import { createFileRoute } from "@tanstack/react-router";
import { useFrame, useThree } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useRef } from "react";
import { SharedCanvas, ProgressRail, ScrollHint } from "../components/3d/Shared";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

const ABOUT = [
  {
    chapter: "A/01",
    title: "A studio born from a single belief.",
    body: "That serious digital products are built at the intersection of engineering rigour and editorial taste — never one without the other.",
    meta: ["Mission", "Vision", "Est. 2019"],
  },
  {
    chapter: "A/02",
    title: "Ideas, suspended in orbit.",
    body: "Research, prototyping and applied creative technology. Every product begins as gravity — a clear thesis the universe organises itself around.",
    meta: ["R&D Lab", "Prototyping", "Applied AI"],
  },
  {
    chapter: "A/03",
    title: "The Team.",
    body: "Designers, engineers and strategists. Remote-first, deeply collaborative, allergic to mediocrity.",
    meta: ["Global", "Remote-first", "Collaborative"],
  },
];

const SPACING = 14;

function AboutPage() {
  return (
    <>
      <SharedCanvas cameraPosition={[0, 0, 6]}>
        <ScrollControls pages={ABOUT.length} damping={0.25}>
          <MonolithScene />
          <Scroll html style={{ width: "100%" }}>
            <Overlay />
          </Scroll>
        </ScrollControls>
      </SharedCanvas>
      <ScrollHint />
      <ProgressRail total={ABOUT.length} active={0} />
    </>
  );
}

function MonolithScene() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const { camera, pointer } = useThree();
  const lookTarget = useRef(new THREE.Vector3());

  useFrame((_, dt) => {
    const t = scroll.offset;
    const z = -t * SPACING * (ABOUT.length - 1);
    
    const arcX = Math.sin(t * Math.PI * 2) * 0.4;
    const arcY = Math.cos(t * Math.PI * 1.6) * 0.2;
    
    camera.position.x += (pointer.x * 1.2 + arcX - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-pointer.y * 0.6 + arcY - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (z + 6 - camera.position.z) * Math.min(1, dt * 3);
    
    lookTarget.current.set(0, 0, z - 2);
    camera.lookAt(lookTarget.current);
    
    if (group.current) {
      group.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group ref={group}>
      <Sparkles count={100} scale={[20, 10, 40]} size={2} speed={0.2} color="#C9A85A" />
      {ABOUT.map((_, i) => (
        <Monolith key={i} position={[0, 0, -SPACING * i]} seed={i} />
      ))}
    </group>
  );
}

function Monolith({ position, seed }: { position: [number, number, number]; seed: number }) {
  const grp = useRef<THREE.Group>(null!);
  const m = useRef<THREE.Mesh>(null!);
  
  useFrame(({ clock }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.1 + seed;
    m.current.rotation.y = clock.elapsedTime * 0.15;
    m.current.rotation.z = Math.sin(clock.elapsedTime * 0.2 + seed) * 0.05;
  });

  return (
    <group position={position} ref={grp}>
      <Float floatIntensity={0.5} rotationIntensity={0.2} speed={1}>
        <mesh ref={m}>
          <boxGeometry args={[1.6, 3.8, 0.25]} />
          <meshPhysicalMaterial 
            color="#0A0A0F" 
            metalness={0.8} 
            roughness={0.15} 
            clearcoat={1} 
            clearcoatRoughness={0.1}
          />
        </mesh>
        
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh key={i} rotation={[Math.PI / 2 + i * 0.5, 0, i * 0.8]}>
            <torusGeometry args={[2.2 + i * 0.6, 0.008, 8, 128]} />
            <meshStandardMaterial color="#C9A85A" metalness={1} roughness={0.2} />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

function Overlay() {
  return (
    <div className="relative pointer-events-none" style={{ height: `${ABOUT.length * 100}vh` }}>
      {ABOUT.map((w, i) => (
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
