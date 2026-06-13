import { createFileRoute } from "@tanstack/react-router";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useRef } from "react";
import { SharedCanvas, FooterChrome } from "../components/3d/Shared";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <SharedCanvas cameraPosition={[0, 0, 8]} fogColor="#0A0A0F">
        <color attach="background" args={["#0A0A0F"]} />
        <fog attach="fog" args={["#0A0A0F", 14, 42]} />
        <RadarScene />
      </SharedCanvas>
      <Overlay />
    </>
  );
}

function RadarScene() {
  const group = useRef<THREE.Group>(null!);
  const { camera, pointer } = useThree();
  const lookTarget = useRef(new THREE.Vector3());

  useFrame((_, dt) => {
    const arcX = pointer.x * 2;
    const arcY = pointer.y * 1;
    
    camera.position.x += (arcX - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-arcY - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (8 - camera.position.z) * Math.min(1, dt * 3);
    
    lookTarget.current.set(0, 0, 0);
    camera.lookAt(lookTarget.current);
    
    if (group.current) {
      group.current.rotation.y += dt * 0.1;
    }
  });

  return (
    <group ref={group}>
      <CommandCenter position={[0, -1, 0]} />
    </group>
  );
}

function CommandCenter({ position }: { position: [number, number, number] }) {
  const ring = useRef<THREE.Mesh>(null!);
  const orb = useRef<THREE.Mesh>(null!);
  
  useFrame(({ clock }) => {
    const s = 1 + Math.sin(clock.elapsedTime * 1.5) * 0.05;
    if (orb.current) orb.current.scale.setScalar(s);
    if (ring.current) ring.current.rotation.z = clock.elapsedTime * 0.3;
  });

  return (
    <group position={position}>
      <Float floatIntensity={0.8} speed={1.5}>
        <mesh ref={orb} position={[0, 1, 0]}>
          <sphereGeometry args={[1.5, 64, 64]} />
          <MeshTransmissionMaterial thickness={1.2} transmission={1} roughness={0.05} ior={1.4} chromaticAberration={0.08} color="#FFFFFF" />
        </mesh>
      </Float>
      
      <mesh ref={ring} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[3.2, 0.015, 8, 200]} />
        <meshStandardMaterial color="#C9A85A" metalness={1} roughness={0.2} />
      </mesh>
      
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 3.2, Math.sin(a) * 3.2, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={1.2} />
          </mesh>
        );
      })}

      {/* Grid Floor */}
      <gridHelper args={[20, 20, "#C9A85A", "#C9A85A"]} position={[0, -1, 0]} material-opacity={0.1} material-transparent />
    </group>
  );
}

function Overlay() {
  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-end px-6 md:px-12 max-w-[1400px] mx-auto z-10">
      <div className="w-full max-w-md pointer-events-auto bg-[#0A0A0F]/80 backdrop-blur-xl border border-[#F4F3EE]/10 p-8 rounded-2xl shadow-2xl">
        <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-[#C9A85A]">
          <span className="h-px w-8 bg-[#C9A85A]" />
          Command Center
        </div>
        <h2 className="mt-4 font-display text-4xl text-[#F4F3EE] font-medium tracking-tight">
          Let's build your next orbit.
        </h2>
        <p className="mt-4 text-sm text-[#A0A0AB] leading-relaxed">
          Selected partners. Premium engagements. Begin a conversation with the studio.
        </p>

        <form className="mt-8 flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="sr-only">Name</label>
            <input 
              type="text" 
              id="name" 
              placeholder="Your Name" 
              className="w-full bg-[#F4F3EE]/5 border border-[#F4F3EE]/10 rounded-lg px-4 py-3 text-sm text-[#F4F3EE] placeholder:text-[#A0A0AB] focus:outline-none focus:border-[#C9A85A] transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="sr-only">Email</label>
            <input 
              type="email" 
              id="email" 
              placeholder="Work Email" 
              className="w-full bg-[#F4F3EE]/5 border border-[#F4F3EE]/10 rounded-lg px-4 py-3 text-sm text-[#F4F3EE] placeholder:text-[#A0A0AB] focus:outline-none focus:border-[#C9A85A] transition-colors"
            />
          </div>
          <div>
            <label htmlFor="message" className="sr-only">Message</label>
            <textarea 
              id="message" 
              rows={4} 
              placeholder="How can we help?" 
              className="w-full bg-[#F4F3EE]/5 border border-[#F4F3EE]/10 rounded-lg px-4 py-3 text-sm text-[#F4F3EE] placeholder:text-[#A0A0AB] focus:outline-none focus:border-[#C9A85A] transition-colors resize-none"
            ></textarea>
          </div>
          <button 
            type="submit"
            className="mt-2 w-full bg-[#C9A85A] hover:bg-[#F4F3EE] text-[#0A0A0F] font-medium py-3 rounded-lg text-sm tracking-wide transition-colors"
            onClick={(e) => e.preventDefault()}
          >
            Send Transmission
          </button>
        </form>
      </div>
    </div>
  );
}
