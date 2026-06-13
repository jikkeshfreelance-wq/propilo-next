import { createFileRoute } from "@tanstack/react-router";
import { Suspense, useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ScrollControls,
  Scroll,
  useScroll,
  Environment,
  Float,
  MeshTransmissionMaterial,
  Sparkles,
  Stars,
  Preload,
  Trail,
  Line,
} from "@react-three/drei";
import * as THREE from "three";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Propilo — A cinematic journey through digital innovation" },
      {
        name: "description",
        content:
          "Step inside Propilo's immersive universe of software, design, branding, automation and digital transformation. A premium technology exhibition.",
      },
      { property: "og:title", content: "Propilo — Enter the innovation universe" },
      {
        property: "og:description",
        content:
          "An interactive 3D experience travelling through worlds of digital craft, engineering and brand strategy.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PropiloExperience,
});

/* ---------------------------- Content Universe ---------------------------- */

const WORLDS = [
  {
    chapter: "00 / Enter",
    title: "We engineer\nthe next era\nof digital experiences.",
    body:
      "Propilo is a technology studio crafting software, brand and automation systems for ambitious companies across the globe.",
    meta: ["Studio est. 2019", "Global engagements", "Premium partnerships"],
  },
  {
    chapter: "01 / Story",
    title: "A studio born\nfrom a single\nbelief.",
    body:
      "That serious digital products are built at the intersection of engineering rigour and editorial taste — never one without the other.",
    meta: ["Mission · Build the digital infrastructure of ambitious companies", "Vision · A studio synonymous with category-defining work"],
  },
  {
    chapter: "02 / Innovation Core",
    title: "Ideas, suspended\nin orbit.",
    body:
      "Research, prototyping and applied creative technology. Every product begins as gravity — a clear thesis the universe organises itself around.",
    meta: ["R&D Lab", "Rapid prototyping", "Applied AI"],
  },
  {
    chapter: "03 / Software City",
    title: "A living\nsoftware\necosystem.",
    body:
      "Distributed systems, micro-services and platform engineering. Data highways move at the speed of decisions; uptime is a quiet promise.",
    meta: ["Node · Go · Rust · Python", "Postgres · Redis · Kafka", "AWS · GCP · Cloudflare"],
  },
  {
    chapter: "04 / Mobile Atelier",
    title: "Native rituals.\nDaily-driver\napps.",
    body:
      "iOS, Android and cross-platform builds engineered for the small moments — the ones users return to twenty times a day.",
    meta: ["Swift · Kotlin", "React Native · Flutter", "60fps interaction"],
  },
  {
    chapter: "05 / Web Cathedral",
    title: "Web experiences\nbuilt like\narchitecture.",
    body:
      "Marketing surfaces, commerce platforms and product UIs — sculpted with the same care a luxury house gives a flagship store.",
    meta: ["Next · Remix · TanStack", "Headless CMS", "Edge-delivered"],
  },
  {
    chapter: "06 / Design Lab",
    title: "Interfaces\nthat feel\ninevitable.",
    body:
      "Motion, typography and interaction design refined to the precision of an industrial instrument. Wireframes assemble themselves; glass materialises.",
    meta: ["Design systems", "Prototyping", "Motion language"],
  },
  {
    chapter: "07 / Brand Universe",
    title: "Identities\nwith\ngravitational pull.",
    body:
      "Brand systems, narrative and visual language engineered to magnetise the right attention and compound trust over time.",
    meta: ["Naming · Strategy", "Identity systems", "Editorial direction"],
  },
  {
    chapter: "08 / Marketing Constellation",
    title: "Audiences,\nmapped\nand awakened.",
    body:
      "Content engines, paid orchestration and SEO infrastructure that turn visibility into recurring demand.",
    meta: ["Performance · SEO", "Content systems", "Lifecycle automation"],
  },
  {
    chapter: "09 / Automation Network",
    title: "Automation\nthat compounds\nyour advantage.",
    body:
      "AI agents, integration fabrics and workflow engines woven into the fabric of how your business actually operates.",
    meta: ["LLM orchestration", "Workflow engines", "Integration fabric"],
  },
  {
    chapter: "10 / Technology Galaxy",
    title: "Our tools,\nas constellations.",
    body:
      "React planets and Node ecosystems orbit Cloud infrastructure. Every dependency a deliberate choice; every layer auditable.",
    meta: ["React · Vue · Svelte", "Node · Go · Python", "AWS · GCP · Cloudflare"],
  },
  {
    chapter: "11 / Industry Districts",
    title: "We've shipped\nacross\nfive districts.",
    body:
      "Healthcare, Real Estate, Education, Finance and Technology. Each district shaped by its own constraints and rituals.",
    meta: ["Healthcare", "Real Estate", "Education", "Finance", "Technology"],
  },
  {
    chapter: "12 / Portfolio Dimension",
    title: "Selected\norbits\nwe've engineered.",
    body:
      "Step inside the projects. Each environment carries the metrics, the craft and the partnership that produced it.",
    meta: ["Lumina Bank · +312% activation", "Apex Estates · ×4 lead velocity", "Helia Health · 98 NPS"],
  },
  {
    chapter: "13 / Trust Sphere",
    title: "What partners\nsay, in\ntheir own gravity.",
    body:
      "Testimonials, achievements and the quiet metrics. Trust, as a renewable resource.",
    meta: ["120+ shipped", "32 industries", "98% retention"],
  },
  {
    chapter: "14 / Careers",
    title: "Build the next\norbit with us.",
    body:
      "Designers, engineers and strategists. Remote-first, deeply collaborative, allergic to mediocrity.",
    meta: ["Senior Engineers", "Product Designers", "Brand Strategists"],
  },
  {
    chapter: "15 / Command Center",
    title: "Let's build\nyour next\norbit.",
    body:
      "Selected partners. Premium engagements. Begin a conversation with the studio.",
    meta: ["hello@propilo.com", "Studios · Remote-first", "Reply within 24h"],
  },
];

const PAGES = WORLDS.length;
const SPACING = 14;

/* ---------------------------- Root ---------------------------- */

function PropiloExperience() {
  return (
    <div className="fixed inset-0 bg-[#F4F3EE] text-[#0A0A0F]">
      <Canvas
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 6], fov: 42 }}
      >
        <color attach="background" args={["#F4F3EE"]} />
        <fog attach="fog" args={["#F4F3EE", 14, 42]} />
        <Suspense fallback={null}>
          <Environment preset="city" environmentIntensity={0.55} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[6, 8, 4]} intensity={1.1} color="#FFF6E2" />
          <directionalLight position={[-6, -2, -4]} intensity={0.4} color="#E9DAB8" />

          <ScrollControls pages={PAGES} damping={0.28}>
            <CinematicScene />
            <Scroll html style={{ width: "100%" }}>
              <Overlay />
            </Scroll>
          </ScrollControls>
          <Preload all />
        </Suspense>
      </Canvas>

      {/* <FixedChrome /> - Moved to __root.tsx */}
      <ScrollHint />
      <ProgressRail />
      <DiscoveryToast />
    </div>
  );
}

/* ---------------------------- Cinematic Scene ---------------------------- */

function CinematicScene() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const { camera, pointer } = useThree();
  const lookTarget = useRef(new THREE.Vector3());

  useFrame((_, dt) => {
    const t = scroll.offset;
    const z = -t * SPACING * (WORLDS.length - 1);
    // pointer parallax + subtle scroll-bound camera arc
    const arcX = Math.sin(t * Math.PI * 2) * 0.6;
    const arcY = Math.cos(t * Math.PI * 1.6) * 0.3;
    camera.position.x += (pointer.x * 1.4 + arcX - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-pointer.y * 0.7 + arcY - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (z + 6 - camera.position.z) * Math.min(1, dt * 3);
    lookTarget.current.set(0, 0, z - 2);
    camera.lookAt(lookTarget.current);
    if (group.current) group.current.rotation.y = t * 0.35;
  });

  return (
    <group ref={group}>
      <Stars radius={70} depth={50} count={1600} factor={2} saturation={0} fade speed={0.5} />
      <Sparkles count={140} scale={[24, 12, 60]} size={2.4} speed={0.35} color="#D6B36A" />

      <HeroAssembly position={[0, 0, 0]} />
      <StoryMonolith position={[0, 0, -SPACING * 1]} />
      <InnovationOrbits position={[0, 0, -SPACING * 2]} />
      <SoftwareCity position={[0, 0, -SPACING * 3]} />
      <MobileAtelier position={[0, 0, -SPACING * 4]} />
      <WebCathedral position={[0, 0, -SPACING * 5]} />
      <DesignLaboratory position={[0, 0, -SPACING * 6]} />
      <BrandTotem position={[0, 0, -SPACING * 7]} />
      <MarketingConstellation position={[0, 0, -SPACING * 8]} />
      <TransformationNetwork position={[0, 0, -SPACING * 9]} />
      <TechnologyGalaxy position={[0, 0, -SPACING * 10]} />
      <IndustryDistricts position={[0, 0, -SPACING * 11]} />
      <PortfolioDimension position={[0, 0, -SPACING * 12]} />
      <TrustSphere position={[0, 0, -SPACING * 13]} />
      <CareersFlock position={[0, 0, -SPACING * 14]} />
      <CommandCenter position={[0, 0, -SPACING * 15]} />

      <LightBeams />
      <EnergyTrails />
    </group>
  );
}

/* ============================ Worlds ============================ */

/* ---------- 00 Hero — assembling ecosystem ---------- */
function HeroAssembly({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  const pieces = useMemo(
    () =>
      Array.from({ length: 48 }, () => ({
        seed: Math.random(),
        target: new THREE.Vector3(
          (Math.random() - 0.5) * 4.2,
          (Math.random() - 0.5) * 3.2,
          (Math.random() - 0.5) * 4.2
        ),
        start: new THREE.Vector3(
          (Math.random() - 0.5) * 28,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 28
        ),
        rot: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, 0),
      })),
    []
  );
  useFrame(({ clock }) => {
    const t = Math.min(1, clock.elapsedTime / 3.4);
    const e = 1 - Math.pow(1 - t, 4);
    grp.current.children.forEach((c, idx) => {
      const p = pieces[idx];
      c.position.lerpVectors(p.start, p.target, e);
      c.rotation.x = p.rot.x + clock.elapsedTime * 0.08 * (p.seed - 0.5);
      c.rotation.y = p.rot.y + clock.elapsedTime * 0.1 * (p.seed - 0.5);
    });
  });
  return (
    <group position={position}>
      <group ref={grp}>
        {pieces.map((p, i) => (
          <mesh key={i}>
            <boxGeometry args={[0.32, 0.32, 0.32]} />
            <meshPhysicalMaterial
              color={i % 5 === 0 ? "#C9A85A" : "#FFFFFF"}
              metalness={0.6}
              roughness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </mesh>
        ))}
      </group>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.1, 0]} />
          <MeshTransmissionMaterial
            thickness={0.6}
            transmission={1}
            roughness={0.05}
            ior={1.35}
            chromaticAberration={0.04}
            backside
            color="#FFFFFF"
          />
        </mesh>
      </Float>
    </group>
  );
}

/* ---------- 01 Story — monolith with engraved orbits ---------- */
function StoryMonolith({ position }: { position: [number, number, number] }) {
  const m = useRef<THREE.Mesh>(null!);
  const ringGrp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    m.current.rotation.y = clock.elapsedTime * 0.18;
    ringGrp.current.rotation.z = clock.elapsedTime * 0.06;
  });
  return (
    <group position={position}>
      <mesh ref={m}>
        <boxGeometry args={[1.4, 3.2, 0.18]} />
        <meshPhysicalMaterial color="#0A0A0F" metalness={0.6} roughness={0.25} clearcoat={1} />
      </mesh>
      <Float speed={1.2} floatIntensity={0.4}>
        <mesh position={[1.6, 0.8, 0]}>
          <sphereGeometry args={[0.32, 48, 48]} />
          <MeshTransmissionMaterial thickness={0.6} transmission={1} roughness={0.05} ior={1.4} color="#FFFFFF" />
        </mesh>
      </Float>
      <group ref={ringGrp}>
        {[2.2, 2.7, 3.3].map((r, i) => (
          <mesh key={i} rotation={[Math.PI / 2 + i * 0.3, 0, i * 0.4]}>
            <torusGeometry args={[r, 0.006, 6, 200]} />
            <meshStandardMaterial color="#C9A85A" metalness={1} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------- 02 Innovation Orbits ---------- */
function InnovationOrbits({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.15;
    grp.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.15;
  });
  return (
    <group position={position}>
      <Float floatIntensity={0.8} speed={1}>
        <mesh>
          <sphereGeometry args={[1.4, 64, 64]} />
          <MeshTransmissionMaterial
            thickness={1}
            transmission={1}
            roughness={0.08}
            ior={1.4}
            chromaticAberration={0.06}
            color="#FFFFFF"
          />
        </mesh>
      </Float>
      <group ref={grp}>
        {[2.4, 3.1, 3.9, 4.6].map((r, i) => (
          <mesh key={i} rotation={[Math.PI / 2 + i * 0.4, i * 0.6, 0]}>
            <torusGeometry args={[r, 0.012, 8, 160]} />
            <meshStandardMaterial color="#C9A85A" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
        {Array.from({ length: 26 }).map((_, i) => {
          const a = (i / 26) * Math.PI * 2;
          const r = 2.4 + (i % 4) * 0.6;
          return (
            <mesh key={i} position={[Math.cos(a) * r, Math.sin(a * 1.3) * 0.6, Math.sin(a) * r]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={0.7} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* ---------- 03 Software City — buildings + data highways ---------- */
function SoftwareCity({ position }: { position: [number, number, number] }) {
  const buildings = useMemo(
    () =>
      Array.from({ length: 42 }, () => ({
        x: (Math.random() - 0.5) * 8,
        z: (Math.random() - 0.5) * 8,
        h: 0.6 + Math.random() * 2.6,
        w: 0.35 + Math.random() * 0.25,
        seed: Math.random(),
      })),
    []
  );
  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      const b = buildings[i];
      if (!b) return;
      c.scale.y = 1 + Math.sin(clock.elapsedTime * 0.8 + b.seed * 6) * 0.04;
    });
  });
  return (
    <group position={position}>
      <group ref={grp}>
        {buildings.map((b, i) => (
          <mesh key={i} position={[b.x, b.h / 2 - 1.2, b.z]}>
            <boxGeometry args={[b.w, b.h, b.w]} />
            <meshPhysicalMaterial
              color={i % 7 === 0 ? "#C9A85A" : "#FFFFFF"}
              metalness={0.5}
              roughness={0.25}
              clearcoat={1}
            />
          </mesh>
        ))}
      </group>
      {/* Data highways */}
      {[0.4, -0.2, -0.8].map((y, i) => (
        <DataHighway key={i} y={y} offset={i * 0.7} />
      ))}
      <Float speed={1.5} floatIntensity={0.6}>
        <mesh position={[0, 1.6, 0]}>
          <torusKnotGeometry args={[0.45, 0.13, 160, 18]} />
          <meshStandardMaterial color="#C9A85A" metalness={1} roughness={0.18} />
        </mesh>
      </Float>
    </group>
  );
}

function DataHighway({ y, offset }: { y: number; offset: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.x = ((clock.elapsedTime * 2 + offset) % 12) - 6;
    }
  });
  return (
    <>
      <mesh position={[0, y, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.004, 0.004, 16, 6]} />
        <meshBasicMaterial color="#C9A85A" transparent opacity={0.18} />
      </mesh>
      <mesh ref={ref} position={[0, y, 0]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={1.2} />
      </mesh>
    </>
  );
}

/* ---------- 04 Mobile Atelier — floating devices ---------- */
function MobileAtelier({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      c.rotation.y = Math.sin(clock.elapsedTime * 0.4 + i) * 0.4;
      c.position.y = Math.sin(clock.elapsedTime * 0.6 + i * 1.4) * 0.2 + (i - 2) * 0.6;
    });
  });
  return (
    <group position={position}>
      <group ref={grp}>
        {Array.from({ length: 5 }).map((_, i) => (
          <group key={i} position={[(i - 2) * 1.1, 0, (i % 2 ? 0.4 : -0.4)]}>
            <mesh>
              <boxGeometry args={[0.7, 1.4, 0.06]} />
              <meshPhysicalMaterial color="#0A0A0F" metalness={0.7} roughness={0.2} clearcoat={1} />
            </mesh>
            <mesh position={[0, 0, 0.032]}>
              <planeGeometry args={[0.6, 1.28]} />
              <meshBasicMaterial color={i % 2 ? "#C9A85A" : "#F4F3EE"} transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ---------- 05 Web Cathedral — colonnade of glass arches ---------- */
function WebCathedral({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {Array.from({ length: 8 }).map((_, i) => (
        <group key={i} position={[(i - 3.5) * 1.1, 0, -i * 0.4]}>
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[0.9, 0.03, 16, 64, Math.PI]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              metalness={0.4}
              roughness={0.15}
              transmission={0.7}
              thickness={0.3}
              ior={1.3}
            />
          </mesh>
          <mesh position={[-0.9, -0.4, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.8, 12]} />
            <meshStandardMaterial color="#C9A85A" metalness={1} roughness={0.2} />
          </mesh>
          <mesh position={[0.9, -0.4, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.8, 12]} />
            <meshStandardMaterial color="#C9A85A" metalness={1} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------- 06 Design Laboratory ---------- */
function DesignLaboratory({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      c.position.x = Math.sin(clock.elapsedTime * 0.4 + i) * 0.3;
      c.rotation.z = Math.sin(clock.elapsedTime * 0.2 + i * 0.5) * 0.05;
    });
  });
  return (
    <group position={position}>
      <group ref={grp}>
        {Array.from({ length: 9 }).map((_, i) => (
          <mesh key={i} position={[0, 0, -i * 0.32]} rotation={[0, 0, (i - 4) * 0.05]}>
            <planeGeometry args={[3.2 - i * 0.16, 2 - i * 0.08, 1, 1]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transmission={0.92}
              roughness={0.08}
              thickness={0.2}
              ior={1.4}
              transparent
              opacity={0.55}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0, 0.6]}>
        <ringGeometry args={[1.1, 1.13, 96]} />
        <meshBasicMaterial color="#C9A85A" />
      </mesh>
    </group>
  );
}

/* ---------- 07 Brand Totem ---------- */
function BrandTotem({ position }: { position: [number, number, number] }) {
  const m = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    m.current.rotation.y = clock.elapsedTime * 0.5;
    m.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.2;
  });
  return (
    <group position={position}>
      <mesh ref={m}>
        <torusKnotGeometry args={[1, 0.32, 220, 28]} />
        <meshPhysicalMaterial color="#C9A85A" metalness={1} roughness={0.12} clearcoat={1} />
      </mesh>
      {[1.6, 1.95, 2.3].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, i * 0.7]}>
          <torusGeometry args={[r, 0.008, 6, 160]} />
          <meshStandardMaterial color="#0A0A0F" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- 08 Marketing Constellation ---------- */
function MarketingConstellation({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  const points = useMemo(() => {
    return Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      const r = 2.4 + Math.sin(i * 0.7) * 0.6;
      return new THREE.Vector3(Math.cos(a) * r, Math.sin(i * 0.5) * 0.8, Math.sin(a) * r);
    });
  }, []);
  useFrame(({ clock }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.1;
  });
  return (
    <group position={position} ref={grp}>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.06 + (i % 4 === 0 ? 0.06 : 0), 12, 12]} />
          <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={0.9} />
        </mesh>
      ))}
      <Line points={[...points, points[0]]} color="#0A0A0F" opacity={0.18} transparent lineWidth={1} />
      <Float speed={1.2} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[0.7, 1]} />
          <MeshTransmissionMaterial thickness={0.5} transmission={1} roughness={0.05} ior={1.35} color="#FFFFFF" />
        </mesh>
      </Float>
    </group>
  );
}

/* ---------- 09 Transformation Network ---------- */
function TransformationNetwork({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  const nodes = useMemo(() => {
    return Array.from({ length: 36 }, () => {
      const r = 1.8 + Math.random() * 1.8;
      const t = Math.random() * Math.PI * 2;
      const p = (Math.random() - 0.5) * Math.PI;
      return new THREE.Vector3(
        Math.cos(t) * Math.cos(p) * r,
        Math.sin(p) * r,
        Math.sin(t) * Math.cos(p) * r
      );
    });
  }, []);
  const lines = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    nodes.forEach((n, i) => {
      nodes.slice(i + 1).forEach((m) => {
        if (n.distanceTo(m) < 1.6) pts.push(n, m);
      });
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);
  useFrame(({ clock }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.12;
  });
  return (
    <group position={position} ref={grp}>
      {nodes.map((n, i) => (
        <mesh key={i} position={n}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={0.8} />
        </mesh>
      ))}
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#0A0A0F" transparent opacity={0.25} />
      </lineSegments>
    </group>
  );
}

/* ---------- 10 Technology Galaxy — planets ---------- */
function TechnologyGalaxy({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  const planets = useMemo(
    () => [
      { name: "React", color: "#C9A85A", r: 0.55, dist: 2.4, speed: 0.6 },
      { name: "Node", color: "#FFFFFF", r: 0.45, dist: 3.2, speed: 0.45 },
      { name: "Vue", color: "#0A0A0F", r: 0.35, dist: 4.0, speed: 0.36 },
      { name: "Cloud", color: "#C9A85A", r: 0.5, dist: 4.8, speed: 0.28 },
      { name: "AI", color: "#FFFFFF", r: 0.3, dist: 1.6, speed: 0.9 },
    ],
    []
  );
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      const p = planets[i];
      const a = clock.elapsedTime * p.speed;
      c.position.set(Math.cos(a) * p.dist, Math.sin(a * 0.7) * 0.4, Math.sin(a) * p.dist);
    });
  });
  return (
    <group position={position}>
      {/* Sun */}
      <mesh>
        <sphereGeometry args={[0.9, 48, 48]} />
        <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={0.9} />
      </mesh>
      <group ref={grp}>
        {planets.map((p, i) => (
          <mesh key={i}>
            <sphereGeometry args={[p.r, 32, 32]} />
            <meshPhysicalMaterial color={p.color} metalness={0.6} roughness={0.25} clearcoat={1} />
          </mesh>
        ))}
      </group>
      {planets.map((p, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[p.dist, 0.004, 6, 160]} />
          <meshBasicMaterial color="#C9A85A" transparent opacity={0.2} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- 11 Industry Districts ---------- */
function IndustryDistricts({ position }: { position: [number, number, number] }) {
  const districts = useMemo(
    () => [
      { c: "#C9A85A", x: -3 },
      { c: "#FFFFFF", x: -1.5 },
      { c: "#0A0A0F", x: 0 },
      { c: "#C9A85A", x: 1.5 },
      { c: "#FFFFFF", x: 3 },
    ],
    []
  );
  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      c.rotation.y = clock.elapsedTime * 0.3 + i;
    });
  });
  return (
    <group position={position}>
      <group ref={grp}>
        {districts.map((d, i) => (
          <group key={i} position={[d.x, 0, 0]}>
            <mesh>
              <octahedronGeometry args={[0.55, 0]} />
              <meshPhysicalMaterial color={d.c} metalness={0.7} roughness={0.2} clearcoat={1} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.85, 0.005, 6, 96]} />
              <meshBasicMaterial color="#C9A85A" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ---------- 12 Portfolio Dimension — explorable frames ---------- */
function PortfolioDimension({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      c.position.z = Math.sin(clock.elapsedTime * 0.4 + i * 1.2) * 0.3;
      c.rotation.y = Math.sin(clock.elapsedTime * 0.3 + i) * 0.15;
    });
  });
  return (
    <group position={position}>
      <group ref={grp}>
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const r = 2.4;
          return (
            <group key={i} position={[Math.cos(angle) * r, Math.sin(angle * 0.6) * 0.4, Math.sin(angle) * r]}>
              <mesh rotation={[0, -angle + Math.PI / 2, 0]}>
                <planeGeometry args={[1.5, 1]} />
                <meshPhysicalMaterial
                  color={i % 2 ? "#C9A85A" : "#0A0A0F"}
                  metalness={0.5}
                  roughness={0.25}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <mesh rotation={[0, -angle + Math.PI / 2, 0]} position={[0, 0, 0.01]}>
                <planeGeometry args={[1.42, 0.92]} />
                <meshBasicMaterial color="#FFFFFF" transparent opacity={0.08} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

/* ---------- 13 Trust Sphere ---------- */
function TrustSphere({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.15;
  });
  return (
    <group position={position}>
      <Float floatIntensity={0.6} speed={1}>
        <mesh>
          <sphereGeometry args={[1.6, 64, 64]} />
          <MeshTransmissionMaterial thickness={1.2} transmission={1} roughness={0.05} ior={1.45} chromaticAberration={0.07} color="#FFFFFF" />
        </mesh>
      </Float>
      <group ref={grp}>
        {Array.from({ length: 18 }).map((_, i) => {
          const a = (i / 18) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.6, Math.sin(a * 2) * 0.6, Math.sin(a) * 2.6]}>
              <boxGeometry args={[0.04, 0.4 + (i % 5) * 0.1, 0.04]} />
              <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={0.7} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* ---------- 14 Careers Flock — flying triangles ---------- */
function CareersFlock({ position }: { position: [number, number, number] }) {
  const grp = useRef<THREE.Group>(null!);
  const flock = useMemo(
    () =>
      Array.from({ length: 28 }, () => ({
        o: new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 4),
        s: 0.5 + Math.random(),
      })),
    []
  );
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      const f = flock[i];
      c.position.x = f.o.x + Math.sin(clock.elapsedTime * f.s + i) * 0.6;
      c.position.y = f.o.y + Math.cos(clock.elapsedTime * f.s * 0.7 + i) * 0.4;
      c.rotation.z = clock.elapsedTime * f.s * 0.4;
    });
  });
  return (
    <group position={position}>
      <group ref={grp}>
        {flock.map((_, i) => (
          <mesh key={i}>
            <tetrahedronGeometry args={[0.18, 0]} />
            <meshPhysicalMaterial color={i % 4 === 0 ? "#C9A85A" : "#FFFFFF"} metalness={0.6} roughness={0.2} clearcoat={1} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------- 15 Command Center — pulse ---------- */
function CommandCenter({ position }: { position: [number, number, number] }) {
  const ring = useRef<THREE.Mesh>(null!);
  const orb = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const s = 1 + Math.sin(clock.elapsedTime * 1.4) * 0.05;
    orb.current.scale.setScalar(s);
    ring.current.rotation.z = clock.elapsedTime * 0.4;
  });
  return (
    <group position={position}>
      <Float floatIntensity={0.6} speed={1.4}>
        <mesh ref={orb}>
          <sphereGeometry args={[0.9, 64, 64]} />
          <MeshTransmissionMaterial thickness={0.8} transmission={1} roughness={0.05} ior={1.4} chromaticAberration={0.05} color="#FFFFFF" />
        </mesh>
      </Float>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.6, 0.012, 8, 200]} />
        <meshStandardMaterial color="#C9A85A" metalness={1} roughness={0.2} />
      </mesh>
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 2.4, Math.sin(a) * 2.4, 0]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial color="#C9A85A" emissive="#C9A85A" emissiveIntensity={1} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ---------- Ambient ---------- */
function LightBeams() {
  const grp = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      const t = (clock.elapsedTime * 0.4 + i * 0.7) % 8;
      c.position.z = -t * 12;
      (c as THREE.Mesh).material && ((c as any).material.opacity = 0.05 + Math.sin(t) * 0.05);
    });
  });
  return (
    <group ref={grp}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[(i - 3) * 1.2, (i % 2 ? 1 : -1) * 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 60, 8]} />
          <meshBasicMaterial color="#C9A85A" transparent opacity={0.08} />
        </mesh>
      ))}
    </group>
  );
}

function EnergyTrails() {
  const grp = useRef<THREE.Group>(null!);
  const trails = useMemo(
    () =>
      Array.from({ length: 4 }, () => ({
        offset: Math.random() * Math.PI * 2,
        r: 8 + Math.random() * 4,
        y: (Math.random() - 0.5) * 3,
      })),
    []
  );
  useFrame(({ clock }) => {
    grp.current.children.forEach((c, i) => {
      const t = trails[i];
      const a = clock.elapsedTime * 0.6 + t.offset;
      c.position.set(Math.cos(a) * t.r, t.y + Math.sin(a * 0.5) * 0.6, -((clock.elapsedTime * 4) % (SPACING * (WORLDS.length - 1))));
    });
  });
  return (
    <group ref={grp}>
      {trails.map((_, i) => (
        <Trail key={i} width={0.5} length={6} color={"#C9A85A"} attenuation={(t) => t * t}>
          <mesh>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color="#C9A85A" />
          </mesh>
        </Trail>
      ))}
    </group>
  );
}

/* ---------------------------- Overlay HTML ---------------------------- */

function Overlay() {
  return (
    <div className="relative pointer-events-none" style={{ height: `${PAGES * 100}vh` }}>
      {WORLDS.map((w, i) => (
        <section
          key={i}
          className="absolute left-0 right-0 h-screen flex items-center"
          style={{ top: `${i * 100}vh` }}
        >
          <div
            className={`w-full max-w-[1400px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 ${
              i % 2 ? "md:justify-items-end" : ""
            }`}
          >
            <div
              className={`md:col-span-6 ${
                i % 2 ? "md:col-start-7 text-right" : "md:col-start-1"
              }`}
            >
              <div className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-[#C9A85A] ${i % 2 ? "flex-row-reverse" : ""}`}>
                <span className="h-px w-8 bg-[#C9A85A]" />
                {w.chapter}
              </div>
              <h2
                className="mt-6 font-display font-medium text-balance"
                style={{
                  fontSize: "clamp(2.4rem, 6vw, 5.4rem)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.03em",
                  whiteSpace: "pre-line",
                }}
              >
                {w.title}
              </h2>
              <p
                className="mt-6 max-w-md text-[15px] leading-relaxed text-[#5A5A66] text-pretty"
                style={i % 2 ? { marginLeft: "auto" } : undefined}
              >
                {w.body}
              </p>
              {w.meta && (
                <ul
                  className={`mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-[#0A0A0F]/70 ${
                    i % 2 ? "justify-end" : ""
                  }`}
                  style={i % 2 ? { marginLeft: "auto" } : undefined}
                >
                  {w.meta.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#C9A85A]" />
                      {m}
                    </li>
                  ))}
                </ul>
              )}
              {i === WORLDS.length - 1 && (
                <div className={`mt-10 flex gap-3 ${i % 2 ? "justify-end" : ""}`}>
                  <a
                    href="mailto:hello@propilo.com"
                    className="pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0F] text-[#F4F3EE] text-sm tracking-wide hover:bg-[#C9A85A] hover:text-[#0A0A0F] transition-colors"
                  >
                    Begin a conversation
                    <span aria-hidden>→</span>
                  </a>
                  <a
                    href="#"
                    className="pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0A0A0F]/15 text-sm tracking-wide hover:border-[#C9A85A] hover:text-[#C9A85A] transition-colors"
                  >
                    Open careers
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

/* ---------------------------- Fixed UI Chrome ---------------------------- */

function FixedChrome() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span className="h-2 w-2 rounded-full bg-[#C9A85A] animate-pulse" />
            <span className="font-display text-[17px] tracking-tight font-medium">Propilo</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-[12px] uppercase tracking-[0.24em] text-[#5A5A66] pointer-events-auto">
            <span>Studio</span>
            <span>Work</span>
            <span>Capabilities</span>
            <span>Careers</span>
            <a href="mailto:hello@propilo.com" className="text-[#0A0A0F] hover:text-[#C9A85A] transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <div className="fixed bottom-6 left-6 z-50 text-[10px] uppercase tracking-[0.3em] text-[#5A5A66] pointer-events-none">
        Propilo Studio — MMXXVI
      </div>
      <div className="fixed bottom-6 right-6 z-50 text-[10px] uppercase tracking-[0.3em] text-[#5A5A66] pointer-events-none text-right">
        Cinematic v2.0
        <br />
        <span className="text-[#C9A85A]">Drag · Scroll · Explore</span>
      </div>
    </>
  );
}

function ScrollHint() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY < 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!visible) return null;
  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 pointer-events-none">
      <div className="text-[10px] uppercase tracking-[0.36em] text-[#5A5A66]">Scroll to travel</div>
      <div className="h-10 w-px bg-gradient-to-b from-[#C9A85A] to-transparent" />
    </div>
  );
}

/* Side rail showing chapter progress through the universe */
function ProgressRail() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const fn = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const t = max > 0 ? window.scrollY / max : 0;
      setActive(Math.min(WORLDS.length - 1, Math.round(t * (WORLDS.length - 1))));
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <div className="hidden lg:flex fixed top-1/2 -translate-y-1/2 right-6 z-40 flex-col gap-2 pointer-events-none">
      {WORLDS.map((w, i) => (
        <div key={i} className="flex items-center gap-3 justify-end">
          <span
            className={`text-[10px] uppercase tracking-[0.28em] transition-opacity ${
              i === active ? "opacity-100 text-[#0A0A0F]" : "opacity-0"
            }`}
          >
            {w.chapter.split(" / ")[1]}
          </span>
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

/* One-time discovery toast for first-time visitors */
function DiscoveryToast() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1600);
    const t2 = setTimeout(() => setShow(false), 7600);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);
  return (
    <div
      className={`fixed top-24 left-6 z-40 max-w-xs pointer-events-none transition-all duration-700 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      }`}
    >
      <div className="px-4 py-3 rounded-2xl bg-white/70 backdrop-blur border border-[#0A0A0F]/10 shadow-[0_8px_30px_rgba(10,10,15,0.06)]">
        <div className="text-[10px] uppercase tracking-[0.28em] text-[#C9A85A]">Welcome traveller</div>
        <div className="mt-1 text-[12px] text-[#0A0A0F]/80 leading-relaxed">
          Scroll slowly. Move your mouse to drift the camera. 16 worlds await.
        </div>
      </div>
    </div>
  );
}
