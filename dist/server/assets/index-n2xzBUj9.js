import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { Suspense, useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { Environment, ScrollControls, Scroll, Preload, useScroll, Stars, Sparkles, Float, MeshTransmissionMaterial, Line, Trail } from "@react-three/drei";
import * as THREE from "three";
const WORLDS = [{
  chapter: "00 / Enter",
  title: "We engineer\nthe next era\nof digital experiences.",
  body: "Propilo is a technology studio crafting software, brand and automation systems for ambitious companies across the globe.",
  meta: ["Studio est. 2019", "Global engagements", "Premium partnerships"]
}, {
  chapter: "01 / Story",
  title: "A studio born\nfrom a single\nbelief.",
  body: "That serious digital products are built at the intersection of engineering rigour and editorial taste — never one without the other.",
  meta: ["Mission · Build the digital infrastructure of ambitious companies", "Vision · A studio synonymous with category-defining work"]
}, {
  chapter: "02 / Innovation Core",
  title: "Ideas, suspended\nin orbit.",
  body: "Research, prototyping and applied creative technology. Every product begins as gravity — a clear thesis the universe organises itself around.",
  meta: ["R&D Lab", "Rapid prototyping", "Applied AI"]
}, {
  chapter: "03 / Software City",
  title: "A living\nsoftware\necosystem.",
  body: "Distributed systems, micro-services and platform engineering. Data highways move at the speed of decisions; uptime is a quiet promise.",
  meta: ["Node · Go · Rust · Python", "Postgres · Redis · Kafka", "AWS · GCP · Cloudflare"]
}, {
  chapter: "04 / Mobile Atelier",
  title: "Native rituals.\nDaily-driver\napps.",
  body: "iOS, Android and cross-platform builds engineered for the small moments — the ones users return to twenty times a day.",
  meta: ["Swift · Kotlin", "React Native · Flutter", "60fps interaction"]
}, {
  chapter: "05 / Web Cathedral",
  title: "Web experiences\nbuilt like\narchitecture.",
  body: "Marketing surfaces, commerce platforms and product UIs — sculpted with the same care a luxury house gives a flagship store.",
  meta: ["Next · Remix · TanStack", "Headless CMS", "Edge-delivered"]
}, {
  chapter: "06 / Design Lab",
  title: "Interfaces\nthat feel\ninevitable.",
  body: "Motion, typography and interaction design refined to the precision of an industrial instrument. Wireframes assemble themselves; glass materialises.",
  meta: ["Design systems", "Prototyping", "Motion language"]
}, {
  chapter: "07 / Brand Universe",
  title: "Identities\nwith\ngravitational pull.",
  body: "Brand systems, narrative and visual language engineered to magnetise the right attention and compound trust over time.",
  meta: ["Naming · Strategy", "Identity systems", "Editorial direction"]
}, {
  chapter: "08 / Marketing Constellation",
  title: "Audiences,\nmapped\nand awakened.",
  body: "Content engines, paid orchestration and SEO infrastructure that turn visibility into recurring demand.",
  meta: ["Performance · SEO", "Content systems", "Lifecycle automation"]
}, {
  chapter: "09 / Automation Network",
  title: "Automation\nthat compounds\nyour advantage.",
  body: "AI agents, integration fabrics and workflow engines woven into the fabric of how your business actually operates.",
  meta: ["LLM orchestration", "Workflow engines", "Integration fabric"]
}, {
  chapter: "10 / Technology Galaxy",
  title: "Our tools,\nas constellations.",
  body: "React planets and Node ecosystems orbit Cloud infrastructure. Every dependency a deliberate choice; every layer auditable.",
  meta: ["React · Vue · Svelte", "Node · Go · Python", "AWS · GCP · Cloudflare"]
}, {
  chapter: "11 / Industry Districts",
  title: "We've shipped\nacross\nfive districts.",
  body: "Healthcare, Real Estate, Education, Finance and Technology. Each district shaped by its own constraints and rituals.",
  meta: ["Healthcare", "Real Estate", "Education", "Finance", "Technology"]
}, {
  chapter: "12 / Portfolio Dimension",
  title: "Selected\norbits\nwe've engineered.",
  body: "Step inside the projects. Each environment carries the metrics, the craft and the partnership that produced it.",
  meta: ["Lumina Bank · +312% activation", "Apex Estates · ×4 lead velocity", "Helia Health · 98 NPS"]
}, {
  chapter: "13 / Trust Sphere",
  title: "What partners\nsay, in\ntheir own gravity.",
  body: "Testimonials, achievements and the quiet metrics. Trust, as a renewable resource.",
  meta: ["120+ shipped", "32 industries", "98% retention"]
}, {
  chapter: "14 / Careers",
  title: "Build the next\norbit with us.",
  body: "Designers, engineers and strategists. Remote-first, deeply collaborative, allergic to mediocrity.",
  meta: ["Senior Engineers", "Product Designers", "Brand Strategists"]
}, {
  chapter: "15 / Command Center",
  title: "Let's build\nyour next\norbit.",
  body: "Selected partners. Premium engagements. Begin a conversation with the studio.",
  meta: ["hello@propilo.com", "Studios · Remote-first", "Reply within 24h"]
}];
const PAGES = WORLDS.length;
const SPACING = 14;
function PropiloExperience() {
  return /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 bg-[#F4F3EE] text-[#0A0A0F]", children: [
    /* @__PURE__ */ jsxs(Canvas, { dpr: [1, 1.6], gl: {
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    }, camera: {
      position: [0, 0, 6],
      fov: 42
    }, children: [
      /* @__PURE__ */ jsx("color", { attach: "background", args: ["#F4F3EE"] }),
      /* @__PURE__ */ jsx("fog", { attach: "fog", args: ["#F4F3EE", 14, 42] }),
      /* @__PURE__ */ jsxs(Suspense, { fallback: null, children: [
        /* @__PURE__ */ jsx(Environment, { preset: "city", environmentIntensity: 0.55 }),
        /* @__PURE__ */ jsx("ambientLight", { intensity: 0.4 }),
        /* @__PURE__ */ jsx("directionalLight", { position: [6, 8, 4], intensity: 1.1, color: "#FFF6E2" }),
        /* @__PURE__ */ jsx("directionalLight", { position: [-6, -2, -4], intensity: 0.4, color: "#E9DAB8" }),
        /* @__PURE__ */ jsxs(ScrollControls, { pages: PAGES, damping: 0.28, children: [
          /* @__PURE__ */ jsx(CinematicScene, {}),
          /* @__PURE__ */ jsx(Scroll, { html: true, style: {
            width: "100%"
          }, children: /* @__PURE__ */ jsx(Overlay, {}) })
        ] }),
        /* @__PURE__ */ jsx(Preload, { all: true })
      ] })
    ] }),
    /* @__PURE__ */ jsx(ScrollHint, {}),
    /* @__PURE__ */ jsx(ProgressRail, {}),
    /* @__PURE__ */ jsx(DiscoveryToast, {})
  ] });
}
function CinematicScene() {
  const scroll = useScroll();
  const group = useRef(null);
  const {
    camera,
    pointer
  } = useThree();
  const lookTarget = useRef(new THREE.Vector3());
  useFrame((_, dt) => {
    const t = scroll.offset;
    const z = -t * SPACING * (WORLDS.length - 1);
    const arcX = Math.sin(t * Math.PI * 2) * 0.6;
    const arcY = Math.cos(t * Math.PI * 1.6) * 0.3;
    camera.position.x += (pointer.x * 1.4 + arcX - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-pointer.y * 0.7 + arcY - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (z + 6 - camera.position.z) * Math.min(1, dt * 3);
    lookTarget.current.set(0, 0, z - 2);
    camera.lookAt(lookTarget.current);
    if (group.current) group.current.rotation.y = t * 0.35;
  });
  return /* @__PURE__ */ jsxs("group", { ref: group, children: [
    /* @__PURE__ */ jsx(Stars, { radius: 70, depth: 50, count: 1600, factor: 2, saturation: 0, fade: true, speed: 0.5 }),
    /* @__PURE__ */ jsx(Sparkles, { count: 140, scale: [24, 12, 60], size: 2.4, speed: 0.35, color: "#D6B36A" }),
    /* @__PURE__ */ jsx(HeroAssembly, { position: [0, 0, 0] }),
    /* @__PURE__ */ jsx(StoryMonolith, { position: [0, 0, -SPACING * 1] }),
    /* @__PURE__ */ jsx(InnovationOrbits, { position: [0, 0, -SPACING * 2] }),
    /* @__PURE__ */ jsx(SoftwareCity, { position: [0, 0, -SPACING * 3] }),
    /* @__PURE__ */ jsx(MobileAtelier, { position: [0, 0, -SPACING * 4] }),
    /* @__PURE__ */ jsx(WebCathedral, { position: [0, 0, -SPACING * 5] }),
    /* @__PURE__ */ jsx(DesignLaboratory, { position: [0, 0, -SPACING * 6] }),
    /* @__PURE__ */ jsx(BrandTotem, { position: [0, 0, -SPACING * 7] }),
    /* @__PURE__ */ jsx(MarketingConstellation, { position: [0, 0, -SPACING * 8] }),
    /* @__PURE__ */ jsx(TransformationNetwork, { position: [0, 0, -SPACING * 9] }),
    /* @__PURE__ */ jsx(TechnologyGalaxy, { position: [0, 0, -SPACING * 10] }),
    /* @__PURE__ */ jsx(IndustryDistricts, { position: [0, 0, -SPACING * 11] }),
    /* @__PURE__ */ jsx(PortfolioDimension, { position: [0, 0, -SPACING * 12] }),
    /* @__PURE__ */ jsx(TrustSphere, { position: [0, 0, -SPACING * 13] }),
    /* @__PURE__ */ jsx(CareersFlock, { position: [0, 0, -SPACING * 14] }),
    /* @__PURE__ */ jsx(CommandCenter, { position: [0, 0, -SPACING * 15] }),
    /* @__PURE__ */ jsx(LightBeams, {}),
    /* @__PURE__ */ jsx(EnergyTrails, {})
  ] });
}
function HeroAssembly({
  position
}) {
  const grp = useRef(null);
  const pieces = useMemo(() => Array.from({
    length: 48
  }, () => ({
    seed: Math.random(),
    target: new THREE.Vector3((Math.random() - 0.5) * 4.2, (Math.random() - 0.5) * 3.2, (Math.random() - 0.5) * 4.2),
    start: new THREE.Vector3((Math.random() - 0.5) * 28, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 28),
    rot: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, 0)
  })), []);
  useFrame(({
    clock
  }) => {
    const t = Math.min(1, clock.elapsedTime / 3.4);
    const e = 1 - Math.pow(1 - t, 4);
    grp.current.children.forEach((c, idx) => {
      const p = pieces[idx];
      c.position.lerpVectors(p.start, p.target, e);
      c.rotation.x = p.rot.x + clock.elapsedTime * 0.08 * (p.seed - 0.5);
      c.rotation.y = p.rot.y + clock.elapsedTime * 0.1 * (p.seed - 0.5);
    });
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsx("group", { ref: grp, children: pieces.map((p, i) => /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("boxGeometry", { args: [0.32, 0.32, 0.32] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: i % 5 === 0 ? "#C9A85A" : "#FFFFFF", metalness: 0.6, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.1 })
    ] }, i)) }),
    /* @__PURE__ */ jsx(Float, { speed: 1.2, rotationIntensity: 0.4, floatIntensity: 0.6, children: /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("icosahedronGeometry", { args: [1.1, 0] }),
      /* @__PURE__ */ jsx(MeshTransmissionMaterial, { thickness: 0.6, transmission: 1, roughness: 0.05, ior: 1.35, chromaticAberration: 0.04, backside: true, color: "#FFFFFF" })
    ] }) })
  ] });
}
function StoryMonolith({
  position
}) {
  const m = useRef(null);
  const ringGrp = useRef(null);
  useFrame(({
    clock
  }) => {
    m.current.rotation.y = clock.elapsedTime * 0.18;
    ringGrp.current.rotation.z = clock.elapsedTime * 0.06;
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsxs("mesh", { ref: m, children: [
      /* @__PURE__ */ jsx("boxGeometry", { args: [1.4, 3.2, 0.18] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: "#0A0A0F", metalness: 0.6, roughness: 0.25, clearcoat: 1 })
    ] }),
    /* @__PURE__ */ jsx(Float, { speed: 1.2, floatIntensity: 0.4, children: /* @__PURE__ */ jsxs("mesh", { position: [1.6, 0.8, 0], children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [0.32, 48, 48] }),
      /* @__PURE__ */ jsx(MeshTransmissionMaterial, { thickness: 0.6, transmission: 1, roughness: 0.05, ior: 1.4, color: "#FFFFFF" })
    ] }) }),
    /* @__PURE__ */ jsx("group", { ref: ringGrp, children: [2.2, 2.7, 3.3].map((r, i) => /* @__PURE__ */ jsxs("mesh", { rotation: [Math.PI / 2 + i * 0.3, 0, i * 0.4], children: [
      /* @__PURE__ */ jsx("torusGeometry", { args: [r, 6e-3, 6, 200] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", metalness: 1, roughness: 0.2 })
    ] }, i)) })
  ] });
}
function InnovationOrbits({
  position
}) {
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.15;
    grp.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.15;
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsx(Float, { floatIntensity: 0.8, speed: 1, children: /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [1.4, 64, 64] }),
      /* @__PURE__ */ jsx(MeshTransmissionMaterial, { thickness: 1, transmission: 1, roughness: 0.08, ior: 1.4, chromaticAberration: 0.06, color: "#FFFFFF" })
    ] }) }),
    /* @__PURE__ */ jsxs("group", { ref: grp, children: [
      [2.4, 3.1, 3.9, 4.6].map((r, i) => /* @__PURE__ */ jsxs("mesh", { rotation: [Math.PI / 2 + i * 0.4, i * 0.6, 0], children: [
        /* @__PURE__ */ jsx("torusGeometry", { args: [r, 0.012, 8, 160] }),
        /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", metalness: 0.9, roughness: 0.2 })
      ] }, i)),
      Array.from({
        length: 26
      }).map((_, i) => {
        const a = i / 26 * Math.PI * 2;
        const r = 2.4 + i % 4 * 0.6;
        return /* @__PURE__ */ jsxs("mesh", { position: [Math.cos(a) * r, Math.sin(a * 1.3) * 0.6, Math.sin(a) * r], children: [
          /* @__PURE__ */ jsx("sphereGeometry", { args: [0.08, 16, 16] }),
          /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", emissive: "#C9A85A", emissiveIntensity: 0.7 })
        ] }, i);
      })
    ] })
  ] });
}
function SoftwareCity({
  position
}) {
  const buildings = useMemo(() => Array.from({
    length: 42
  }, () => ({
    x: (Math.random() - 0.5) * 8,
    z: (Math.random() - 0.5) * 8,
    h: 0.6 + Math.random() * 2.6,
    w: 0.35 + Math.random() * 0.25,
    seed: Math.random()
  })), []);
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      const b = buildings[i];
      if (!b) return;
      c.scale.y = 1 + Math.sin(clock.elapsedTime * 0.8 + b.seed * 6) * 0.04;
    });
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsx("group", { ref: grp, children: buildings.map((b, i) => /* @__PURE__ */ jsxs("mesh", { position: [b.x, b.h / 2 - 1.2, b.z], children: [
      /* @__PURE__ */ jsx("boxGeometry", { args: [b.w, b.h, b.w] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: i % 7 === 0 ? "#C9A85A" : "#FFFFFF", metalness: 0.5, roughness: 0.25, clearcoat: 1 })
    ] }, i)) }),
    [0.4, -0.2, -0.8].map((y, i) => /* @__PURE__ */ jsx(DataHighway, { y, offset: i * 0.7 }, i)),
    /* @__PURE__ */ jsx(Float, { speed: 1.5, floatIntensity: 0.6, children: /* @__PURE__ */ jsxs("mesh", { position: [0, 1.6, 0], children: [
      /* @__PURE__ */ jsx("torusKnotGeometry", { args: [0.45, 0.13, 160, 18] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", metalness: 1, roughness: 0.18 })
    ] }) })
  ] });
}
function DataHighway({
  y,
  offset
}) {
  const ref = useRef(null);
  useFrame(({
    clock
  }) => {
    if (ref.current) {
      ref.current.position.x = (clock.elapsedTime * 2 + offset) % 12 - 6;
    }
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("mesh", { position: [0, y, 0], rotation: [0, 0, Math.PI / 2], children: [
      /* @__PURE__ */ jsx("cylinderGeometry", { args: [4e-3, 4e-3, 16, 6] }),
      /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#C9A85A", transparent: true, opacity: 0.18 })
    ] }),
    /* @__PURE__ */ jsxs("mesh", { ref, position: [0, y, 0], children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [0.04, 12, 12] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", emissive: "#C9A85A", emissiveIntensity: 1.2 })
    ] })
  ] });
}
function MobileAtelier({
  position
}) {
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      c.rotation.y = Math.sin(clock.elapsedTime * 0.4 + i) * 0.4;
      c.position.y = Math.sin(clock.elapsedTime * 0.6 + i * 1.4) * 0.2 + (i - 2) * 0.6;
    });
  });
  return /* @__PURE__ */ jsx("group", { position, children: /* @__PURE__ */ jsx("group", { ref: grp, children: Array.from({
    length: 5
  }).map((_, i) => /* @__PURE__ */ jsxs("group", { position: [(i - 2) * 1.1, 0, i % 2 ? 0.4 : -0.4], children: [
    /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("boxGeometry", { args: [0.7, 1.4, 0.06] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: "#0A0A0F", metalness: 0.7, roughness: 0.2, clearcoat: 1 })
    ] }),
    /* @__PURE__ */ jsxs("mesh", { position: [0, 0, 0.032], children: [
      /* @__PURE__ */ jsx("planeGeometry", { args: [0.6, 1.28] }),
      /* @__PURE__ */ jsx("meshBasicMaterial", { color: i % 2 ? "#C9A85A" : "#F4F3EE", transparent: true, opacity: 0.85 })
    ] })
  ] }, i)) }) });
}
function WebCathedral({
  position
}) {
  return /* @__PURE__ */ jsx("group", { position, children: Array.from({
    length: 8
  }).map((_, i) => /* @__PURE__ */ jsxs("group", { position: [(i - 3.5) * 1.1, 0, -i * 0.4], children: [
    /* @__PURE__ */ jsxs("mesh", { position: [0, 0, 0], children: [
      /* @__PURE__ */ jsx("torusGeometry", { args: [0.9, 0.03, 16, 64, Math.PI] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: "#FFFFFF", metalness: 0.4, roughness: 0.15, transmission: 0.7, thickness: 0.3, ior: 1.3 })
    ] }),
    /* @__PURE__ */ jsxs("mesh", { position: [-0.9, -0.4, 0], children: [
      /* @__PURE__ */ jsx("cylinderGeometry", { args: [0.04, 0.04, 0.8, 12] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", metalness: 1, roughness: 0.2 })
    ] }),
    /* @__PURE__ */ jsxs("mesh", { position: [0.9, -0.4, 0], children: [
      /* @__PURE__ */ jsx("cylinderGeometry", { args: [0.04, 0.04, 0.8, 12] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", metalness: 1, roughness: 0.2 })
    ] })
  ] }, i)) });
}
function DesignLaboratory({
  position
}) {
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      c.position.x = Math.sin(clock.elapsedTime * 0.4 + i) * 0.3;
      c.rotation.z = Math.sin(clock.elapsedTime * 0.2 + i * 0.5) * 0.05;
    });
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsx("group", { ref: grp, children: Array.from({
      length: 9
    }).map((_, i) => /* @__PURE__ */ jsxs("mesh", { position: [0, 0, -i * 0.32], rotation: [0, 0, (i - 4) * 0.05], children: [
      /* @__PURE__ */ jsx("planeGeometry", { args: [3.2 - i * 0.16, 2 - i * 0.08, 1, 1] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: "#FFFFFF", transmission: 0.92, roughness: 0.08, thickness: 0.2, ior: 1.4, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    ] }, i)) }),
    /* @__PURE__ */ jsxs("mesh", { position: [0, 0, 0.6], children: [
      /* @__PURE__ */ jsx("ringGeometry", { args: [1.1, 1.13, 96] }),
      /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#C9A85A" })
    ] })
  ] });
}
function BrandTotem({
  position
}) {
  const m = useRef(null);
  useFrame(({
    clock
  }) => {
    m.current.rotation.y = clock.elapsedTime * 0.5;
    m.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.2;
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsxs("mesh", { ref: m, children: [
      /* @__PURE__ */ jsx("torusKnotGeometry", { args: [1, 0.32, 220, 28] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: "#C9A85A", metalness: 1, roughness: 0.12, clearcoat: 1 })
    ] }),
    [1.6, 1.95, 2.3].map((r, i) => /* @__PURE__ */ jsxs("mesh", { rotation: [Math.PI / 2, 0, i * 0.7], children: [
      /* @__PURE__ */ jsx("torusGeometry", { args: [r, 8e-3, 6, 160] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#0A0A0F", metalness: 0.4, roughness: 0.5 })
    ] }, i))
  ] });
}
function MarketingConstellation({
  position
}) {
  const grp = useRef(null);
  const points = useMemo(() => {
    return Array.from({
      length: 36
    }, (_, i) => {
      const a = i / 36 * Math.PI * 2;
      const r = 2.4 + Math.sin(i * 0.7) * 0.6;
      return new THREE.Vector3(Math.cos(a) * r, Math.sin(i * 0.5) * 0.8, Math.sin(a) * r);
    });
  }, []);
  useFrame(({
    clock
  }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.1;
  });
  return /* @__PURE__ */ jsxs("group", { position, ref: grp, children: [
    points.map((p, i) => /* @__PURE__ */ jsxs("mesh", { position: p, children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [0.06 + (i % 4 === 0 ? 0.06 : 0), 12, 12] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", emissive: "#C9A85A", emissiveIntensity: 0.9 })
    ] }, i)),
    /* @__PURE__ */ jsx(Line, { points: [...points, points[0]], color: "#0A0A0F", opacity: 0.18, transparent: true, lineWidth: 1 }),
    /* @__PURE__ */ jsx(Float, { speed: 1.2, floatIntensity: 0.6, children: /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("icosahedronGeometry", { args: [0.7, 1] }),
      /* @__PURE__ */ jsx(MeshTransmissionMaterial, { thickness: 0.5, transmission: 1, roughness: 0.05, ior: 1.35, color: "#FFFFFF" })
    ] }) })
  ] });
}
function TransformationNetwork({
  position
}) {
  const grp = useRef(null);
  const nodes = useMemo(() => {
    return Array.from({
      length: 36
    }, () => {
      const r = 1.8 + Math.random() * 1.8;
      const t = Math.random() * Math.PI * 2;
      const p = (Math.random() - 0.5) * Math.PI;
      return new THREE.Vector3(Math.cos(t) * Math.cos(p) * r, Math.sin(p) * r, Math.sin(t) * Math.cos(p) * r);
    });
  }, []);
  const lines = useMemo(() => {
    const pts = [];
    nodes.forEach((n, i) => {
      nodes.slice(i + 1).forEach((m) => {
        if (n.distanceTo(m) < 1.6) pts.push(n, m);
      });
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);
  useFrame(({
    clock
  }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.12;
  });
  return /* @__PURE__ */ jsxs("group", { position, ref: grp, children: [
    nodes.map((n, i) => /* @__PURE__ */ jsxs("mesh", { position: n, children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [0.07, 16, 16] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", emissive: "#C9A85A", emissiveIntensity: 0.8 })
    ] }, i)),
    /* @__PURE__ */ jsx("lineSegments", { geometry: lines, children: /* @__PURE__ */ jsx("lineBasicMaterial", { color: "#0A0A0F", transparent: true, opacity: 0.25 }) })
  ] });
}
function TechnologyGalaxy({
  position
}) {
  const grp = useRef(null);
  const planets = useMemo(() => [{
    name: "React",
    color: "#C9A85A",
    r: 0.55,
    dist: 2.4,
    speed: 0.6
  }, {
    name: "Node",
    color: "#FFFFFF",
    r: 0.45,
    dist: 3.2,
    speed: 0.45
  }, {
    name: "Vue",
    color: "#0A0A0F",
    r: 0.35,
    dist: 4,
    speed: 0.36
  }, {
    name: "Cloud",
    color: "#C9A85A",
    r: 0.5,
    dist: 4.8,
    speed: 0.28
  }, {
    name: "AI",
    color: "#FFFFFF",
    r: 0.3,
    dist: 1.6,
    speed: 0.9
  }], []);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      const p = planets[i];
      const a = clock.elapsedTime * p.speed;
      c.position.set(Math.cos(a) * p.dist, Math.sin(a * 0.7) * 0.4, Math.sin(a) * p.dist);
    });
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [0.9, 48, 48] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", emissive: "#C9A85A", emissiveIntensity: 0.9 })
    ] }),
    /* @__PURE__ */ jsx("group", { ref: grp, children: planets.map((p, i) => /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [p.r, 32, 32] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: p.color, metalness: 0.6, roughness: 0.25, clearcoat: 1 })
    ] }, i)) }),
    planets.map((p, i) => /* @__PURE__ */ jsxs("mesh", { rotation: [Math.PI / 2, 0, 0], children: [
      /* @__PURE__ */ jsx("torusGeometry", { args: [p.dist, 4e-3, 6, 160] }),
      /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#C9A85A", transparent: true, opacity: 0.2 })
    ] }, i))
  ] });
}
function IndustryDistricts({
  position
}) {
  const districts = useMemo(() => [{
    c: "#C9A85A",
    x: -3
  }, {
    c: "#FFFFFF",
    x: -1.5
  }, {
    c: "#0A0A0F",
    x: 0
  }, {
    c: "#C9A85A",
    x: 1.5
  }, {
    c: "#FFFFFF",
    x: 3
  }], []);
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      c.rotation.y = clock.elapsedTime * 0.3 + i;
    });
  });
  return /* @__PURE__ */ jsx("group", { position, children: /* @__PURE__ */ jsx("group", { ref: grp, children: districts.map((d, i) => /* @__PURE__ */ jsxs("group", { position: [d.x, 0, 0], children: [
    /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("octahedronGeometry", { args: [0.55, 0] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: d.c, metalness: 0.7, roughness: 0.2, clearcoat: 1 })
    ] }),
    /* @__PURE__ */ jsxs("mesh", { rotation: [Math.PI / 2, 0, 0], children: [
      /* @__PURE__ */ jsx("torusGeometry", { args: [0.85, 5e-3, 6, 96] }),
      /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#C9A85A" })
    ] })
  ] }, i)) }) });
}
function PortfolioDimension({
  position
}) {
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      c.position.z = Math.sin(clock.elapsedTime * 0.4 + i * 1.2) * 0.3;
      c.rotation.y = Math.sin(clock.elapsedTime * 0.3 + i) * 0.15;
    });
  });
  return /* @__PURE__ */ jsx("group", { position, children: /* @__PURE__ */ jsx("group", { ref: grp, children: Array.from({
    length: 6
  }).map((_, i) => {
    const angle = i / 6 * Math.PI * 2;
    const r = 2.4;
    return /* @__PURE__ */ jsxs("group", { position: [Math.cos(angle) * r, Math.sin(angle * 0.6) * 0.4, Math.sin(angle) * r], children: [
      /* @__PURE__ */ jsxs("mesh", { rotation: [0, -angle + Math.PI / 2, 0], children: [
        /* @__PURE__ */ jsx("planeGeometry", { args: [1.5, 1] }),
        /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: i % 2 ? "#C9A85A" : "#0A0A0F", metalness: 0.5, roughness: 0.25, side: THREE.DoubleSide })
      ] }),
      /* @__PURE__ */ jsxs("mesh", { rotation: [0, -angle + Math.PI / 2, 0], position: [0, 0, 0.01], children: [
        /* @__PURE__ */ jsx("planeGeometry", { args: [1.42, 0.92] }),
        /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#FFFFFF", transparent: true, opacity: 0.08 })
      ] })
    ] }, i);
  }) }) });
}
function TrustSphere({
  position
}) {
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.15;
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsx(Float, { floatIntensity: 0.6, speed: 1, children: /* @__PURE__ */ jsxs("mesh", { children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [1.6, 64, 64] }),
      /* @__PURE__ */ jsx(MeshTransmissionMaterial, { thickness: 1.2, transmission: 1, roughness: 0.05, ior: 1.45, chromaticAberration: 0.07, color: "#FFFFFF" })
    ] }) }),
    /* @__PURE__ */ jsx("group", { ref: grp, children: Array.from({
      length: 18
    }).map((_, i) => {
      const a = i / 18 * Math.PI * 2;
      return /* @__PURE__ */ jsxs("mesh", { position: [Math.cos(a) * 2.6, Math.sin(a * 2) * 0.6, Math.sin(a) * 2.6], children: [
        /* @__PURE__ */ jsx("boxGeometry", { args: [0.04, 0.4 + i % 5 * 0.1, 0.04] }),
        /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", emissive: "#C9A85A", emissiveIntensity: 0.7 })
      ] }, i);
    }) })
  ] });
}
function CareersFlock({
  position
}) {
  const grp = useRef(null);
  const flock = useMemo(() => Array.from({
    length: 28
  }, () => ({
    o: new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 4),
    s: 0.5 + Math.random()
  })), []);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      const f = flock[i];
      c.position.x = f.o.x + Math.sin(clock.elapsedTime * f.s + i) * 0.6;
      c.position.y = f.o.y + Math.cos(clock.elapsedTime * f.s * 0.7 + i) * 0.4;
      c.rotation.z = clock.elapsedTime * f.s * 0.4;
    });
  });
  return /* @__PURE__ */ jsx("group", { position, children: /* @__PURE__ */ jsx("group", { ref: grp, children: flock.map((_, i) => /* @__PURE__ */ jsxs("mesh", { children: [
    /* @__PURE__ */ jsx("tetrahedronGeometry", { args: [0.18, 0] }),
    /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: i % 4 === 0 ? "#C9A85A" : "#FFFFFF", metalness: 0.6, roughness: 0.2, clearcoat: 1 })
  ] }, i)) }) });
}
function CommandCenter({
  position
}) {
  const ring = useRef(null);
  const orb = useRef(null);
  useFrame(({
    clock
  }) => {
    const s = 1 + Math.sin(clock.elapsedTime * 1.4) * 0.05;
    orb.current.scale.setScalar(s);
    ring.current.rotation.z = clock.elapsedTime * 0.4;
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsx(Float, { floatIntensity: 0.6, speed: 1.4, children: /* @__PURE__ */ jsxs("mesh", { ref: orb, children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [0.9, 64, 64] }),
      /* @__PURE__ */ jsx(MeshTransmissionMaterial, { thickness: 0.8, transmission: 1, roughness: 0.05, ior: 1.4, chromaticAberration: 0.05, color: "#FFFFFF" })
    ] }) }),
    /* @__PURE__ */ jsxs("mesh", { ref: ring, rotation: [Math.PI / 2.4, 0, 0], children: [
      /* @__PURE__ */ jsx("torusGeometry", { args: [1.6, 0.012, 8, 200] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", metalness: 1, roughness: 0.2 })
    ] }),
    Array.from({
      length: 5
    }).map((_, i) => {
      const a = i / 5 * Math.PI * 2;
      return /* @__PURE__ */ jsxs("mesh", { position: [Math.cos(a) * 2.4, Math.sin(a) * 2.4, 0], children: [
        /* @__PURE__ */ jsx("sphereGeometry", { args: [0.06, 12, 12] }),
        /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", emissive: "#C9A85A", emissiveIntensity: 1 })
      ] }, i);
    })
  ] });
}
function LightBeams() {
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      const t = (clock.elapsedTime * 0.4 + i * 0.7) % 8;
      c.position.z = -t * 12;
      c.material && (c.material.opacity = 0.05 + Math.sin(t) * 0.05);
    });
  });
  return /* @__PURE__ */ jsx("group", { ref: grp, children: Array.from({
    length: 6
  }).map((_, i) => /* @__PURE__ */ jsxs("mesh", { position: [(i - 3) * 1.2, (i % 2 ? 1 : -1) * 0.6, 0], rotation: [0, 0, Math.PI / 2], children: [
    /* @__PURE__ */ jsx("cylinderGeometry", { args: [0.02, 0.02, 60, 8] }),
    /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#C9A85A", transparent: true, opacity: 0.08 })
  ] }, i)) });
}
function EnergyTrails() {
  const grp = useRef(null);
  const trails = useMemo(() => Array.from({
    length: 4
  }, () => ({
    offset: Math.random() * Math.PI * 2,
    r: 8 + Math.random() * 4,
    y: (Math.random() - 0.5) * 3
  })), []);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      const t = trails[i];
      const a = clock.elapsedTime * 0.6 + t.offset;
      c.position.set(Math.cos(a) * t.r, t.y + Math.sin(a * 0.5) * 0.6, -(clock.elapsedTime * 4 % (SPACING * (WORLDS.length - 1))));
    });
  });
  return /* @__PURE__ */ jsx("group", { ref: grp, children: trails.map((_, i) => /* @__PURE__ */ jsx(Trail, { width: 0.5, length: 6, color: "#C9A85A", attenuation: (t) => t * t, children: /* @__PURE__ */ jsxs("mesh", { children: [
    /* @__PURE__ */ jsx("sphereGeometry", { args: [0.05, 12, 12] }),
    /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#C9A85A" })
  ] }) }, i)) });
}
function Overlay() {
  return /* @__PURE__ */ jsx("div", { className: "relative pointer-events-none", style: {
    height: `${PAGES * 100}vh`
  }, children: WORLDS.map((w, i) => /* @__PURE__ */ jsx("section", { className: "absolute left-0 right-0 h-screen flex items-center", style: {
    top: `${i * 100}vh`
  }, children: /* @__PURE__ */ jsx("div", { className: `w-full max-w-[1400px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 ${i % 2 ? "md:justify-items-end" : ""}`, children: /* @__PURE__ */ jsxs("div", { className: `md:col-span-6 ${i % 2 ? "md:col-start-7 text-right" : "md:col-start-1"}`, children: [
    /* @__PURE__ */ jsxs("div", { className: `inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-[#C9A85A] ${i % 2 ? "flex-row-reverse" : ""}`, children: [
      /* @__PURE__ */ jsx("span", { className: "h-px w-8 bg-[#C9A85A]" }),
      w.chapter
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "mt-6 font-display font-medium text-balance", style: {
      fontSize: "clamp(2.4rem, 6vw, 5.4rem)",
      lineHeight: 0.98,
      letterSpacing: "-0.03em",
      whiteSpace: "pre-line"
    }, children: w.title }),
    /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-md text-[15px] leading-relaxed text-[#5A5A66] text-pretty", style: i % 2 ? {
      marginLeft: "auto"
    } : void 0, children: w.body }),
    w.meta && /* @__PURE__ */ jsx("ul", { className: `mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-[#0A0A0F]/70 ${i % 2 ? "justify-end" : ""}`, style: i % 2 ? {
      marginLeft: "auto"
    } : void 0, children: w.meta.map((m) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("span", { className: "h-1 w-1 rounded-full bg-[#C9A85A]" }),
      m
    ] }, m)) }),
    i === WORLDS.length - 1 && /* @__PURE__ */ jsxs("div", { className: `mt-10 flex gap-3 ${i % 2 ? "justify-end" : ""}`, children: [
      /* @__PURE__ */ jsxs("a", { href: "mailto:hello@propilo.com", className: "pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0F] text-[#F4F3EE] text-sm tracking-wide hover:bg-[#C9A85A] hover:text-[#0A0A0F] transition-colors", children: [
        "Begin a conversation",
        /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: "→" })
      ] }),
      /* @__PURE__ */ jsx("a", { href: "#", className: "pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0A0A0F]/15 text-sm tracking-wide hover:border-[#C9A85A] hover:text-[#C9A85A] transition-colors", children: "Open careers" })
    ] })
  ] }) }) }, i)) });
}
function ScrollHint() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY < 50);
    window.addEventListener("scroll", fn, {
      passive: true
    });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!visible) return null;
  return /* @__PURE__ */ jsxs("div", { className: "fixed bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 pointer-events-none", children: [
    /* @__PURE__ */ jsx("div", { className: "text-[10px] uppercase tracking-[0.36em] text-[#5A5A66]", children: "Scroll to travel" }),
    /* @__PURE__ */ jsx("div", { className: "h-10 w-px bg-gradient-to-b from-[#C9A85A] to-transparent" })
  ] });
}
function ProgressRail() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const fn = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const t = max > 0 ? window.scrollY / max : 0;
      setActive(Math.min(WORLDS.length - 1, Math.round(t * (WORLDS.length - 1))));
    };
    window.addEventListener("scroll", fn, {
      passive: true
    });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return /* @__PURE__ */ jsx("div", { className: "hidden lg:flex fixed top-1/2 -translate-y-1/2 right-6 z-40 flex-col gap-2 pointer-events-none", children: WORLDS.map((w, i) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 justify-end", children: [
    /* @__PURE__ */ jsx("span", { className: `text-[10px] uppercase tracking-[0.28em] transition-opacity ${i === active ? "opacity-100 text-[#0A0A0F]" : "opacity-0"}`, children: w.chapter.split(" / ")[1] }),
    /* @__PURE__ */ jsx("span", { className: `h-px transition-all duration-500 ${i === active ? "w-8 bg-[#C9A85A]" : "w-3 bg-[#0A0A0F]/30"}` })
  ] }, i)) });
}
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
  return /* @__PURE__ */ jsx("div", { className: `fixed top-24 left-6 z-40 max-w-xs pointer-events-none transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`, children: /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 rounded-2xl bg-white/70 backdrop-blur border border-[#0A0A0F]/10 shadow-[0_8px_30px_rgba(10,10,15,0.06)]", children: [
    /* @__PURE__ */ jsx("div", { className: "text-[10px] uppercase tracking-[0.28em] text-[#C9A85A]", children: "Welcome traveller" }),
    /* @__PURE__ */ jsx("div", { className: "mt-1 text-[12px] text-[#0A0A0F]/80 leading-relaxed", children: "Scroll slowly. Move your mouse to drift the camera. 16 worlds await." })
  ] }) });
}
export {
  PropiloExperience as component
};
