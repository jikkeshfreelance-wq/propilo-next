import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { useThree, useFrame } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useMemo } from "react";
import { S as SharedCanvas, a as ScrollHint, P as ProgressRail } from "./Shared-BVQ_q79d.js";
const CAREERS = [{
  chapter: "C/01",
  title: "Build the next orbit with us.",
  body: "Designers, engineers and strategists. Remote-first, deeply collaborative, allergic to mediocrity.",
  meta: ["Remote-first", "Collaborative", "High standards"]
}, {
  chapter: "C/02",
  title: "Senior AI Engineer",
  body: "Build the next generation of autonomous agents. Heavy focus on LLM orchestration, RAG, and Python/Rust backend systems.",
  meta: ["Python", "Rust", "LLMs"]
}, {
  chapter: "C/03",
  title: "Product Designer",
  body: "Design interfaces that feel inevitable. Crafting 0-1 products with an emphasis on motion, typography, and dark mode aesthetics.",
  meta: ["Figma", "Framer", "Motion"]
}];
const SPACING = 14;
function CareersPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(SharedCanvas, { cameraPosition: [0, 0, 6], fogColor: "#0A0A0F", children: [
      /* @__PURE__ */ jsx("color", { attach: "background", args: ["#0A0A0F"] }),
      /* @__PURE__ */ jsx("fog", { attach: "fog", args: ["#0A0A0F", 14, 42] }),
      /* @__PURE__ */ jsxs(ScrollControls, { pages: CAREERS.length, damping: 0.25, children: [
        /* @__PURE__ */ jsx(AscensionScene, {}),
        /* @__PURE__ */ jsx(Scroll, { html: true, style: {
          width: "100%"
        }, children: /* @__PURE__ */ jsx(Overlay, {}) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(ScrollHint, {}),
    /* @__PURE__ */ jsx(ProgressRail, { total: CAREERS.length, active: 0 })
  ] });
}
function AscensionScene() {
  const scroll = useScroll();
  const group = useRef(null);
  const {
    camera,
    pointer
  } = useThree();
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
  return /* @__PURE__ */ jsxs("group", { ref: group, children: [
    /* @__PURE__ */ jsx(LightBeams, {}),
    CAREERS.map((_, i) => /* @__PURE__ */ jsx(Rings, { position: [0, 0, -SPACING * i], seed: i }, i))
  ] });
}
function LightBeams() {
  const grp = useRef(null);
  const beams = useMemo(() => {
    return Array.from({
      length: 40
    }, () => ({
      x: (Math.random() - 0.5) * 15,
      z: (Math.random() - 0.5) * 50,
      h: 5 + Math.random() * 20,
      s: 0.5 + Math.random() * 1.5,
      o: Math.random() * Math.PI * 2
    }));
  }, []);
  useFrame(({
    clock
  }) => {
    grp.current.children.forEach((c, i) => {
      const b = beams[i];
      c.position.y = (clock.elapsedTime * b.s + b.o) % 20 - 10;
      c.material && (c.material.opacity = 0.1 + Math.sin(clock.elapsedTime * b.s) * 0.2);
    });
  });
  return /* @__PURE__ */ jsx("group", { ref: grp, children: beams.map((b, i) => /* @__PURE__ */ jsxs("mesh", { position: [b.x, 0, b.z], children: [
    /* @__PURE__ */ jsx("cylinderGeometry", { args: [0.02, 0.02, b.h, 8] }),
    /* @__PURE__ */ jsx("meshBasicMaterial", { color: i % 3 === 0 ? "#C9A85A" : "#FFFFFF", transparent: true, opacity: 0.15 })
  ] }, i)) });
}
function Rings({
  position,
  seed
}) {
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.rotation.x = Math.PI / 2;
    grp.current.position.y = Math.sin(clock.elapsedTime * 0.5 + seed) * 0.5;
  });
  return /* @__PURE__ */ jsx("group", { position, ref: grp, children: Array.from({
    length: 3
  }).map((_, i) => /* @__PURE__ */ jsxs("mesh", { position: [0, 0, (i - 1) * 0.4], children: [
    /* @__PURE__ */ jsx("torusGeometry", { args: [2.5 + i * 0.5, 5e-3, 8, 128] }),
    /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#C9A85A", transparent: true, opacity: 0.3 - i * 0.05 })
  ] }, i)) });
}
function Overlay() {
  return /* @__PURE__ */ jsx("div", { className: "relative pointer-events-none text-[#F4F3EE]", style: {
    height: `${CAREERS.length * 100}vh`
  }, children: CAREERS.map((w, i) => /* @__PURE__ */ jsx("section", { className: "absolute left-0 right-0 h-screen flex items-center", style: {
    top: `${i * 100}vh`
  }, children: /* @__PURE__ */ jsx("div", { className: `w-full max-w-[1400px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 ${i % 2 ? "md:justify-items-end" : ""}`, children: /* @__PURE__ */ jsxs("div", { className: `md:col-span-6 ${i % 2 ? "md:col-start-7 text-right" : "md:col-start-1"}`, children: [
    /* @__PURE__ */ jsxs("div", { className: `inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-[#C9A85A] ${i % 2 ? "flex-row-reverse" : ""}`, children: [
      /* @__PURE__ */ jsx("span", { className: "h-px w-8 bg-[#C9A85A]" }),
      w.chapter
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "mt-6 font-display font-medium text-balance text-[#F4F3EE]", style: {
      fontSize: "clamp(2.4rem, 6vw, 5.4rem)",
      lineHeight: 0.98,
      letterSpacing: "-0.03em"
    }, children: w.title }),
    /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-md text-[15px] leading-relaxed text-[#A0A0AB] text-pretty", style: i % 2 ? {
      marginLeft: "auto"
    } : void 0, children: w.body }),
    w.meta && /* @__PURE__ */ jsx("div", { className: `mt-8 flex flex-wrap gap-2 ${i % 2 ? "justify-end" : ""}`, style: i % 2 ? {
      marginLeft: "auto"
    } : void 0, children: w.meta.map((m, idx) => /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest border border-[#F4F3EE]/20 px-3 py-1.5 bg-[#0A0A0F]/50 backdrop-blur text-[#F4F3EE]", children: m }, m)) }),
    i !== 0 && /* @__PURE__ */ jsx("div", { className: `mt-10 flex gap-3 ${i % 2 ? "justify-end" : ""}`, children: /* @__PURE__ */ jsxs("a", { href: "mailto:careers@propilo.com", className: "pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C9A85A] text-[#0A0A0F] text-sm tracking-wide hover:bg-[#F4F3EE] transition-colors", children: [
      "Apply Now",
      /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: "→" })
    ] }) })
  ] }) }) }, i)) });
}
export {
  CareersPage as component
};
