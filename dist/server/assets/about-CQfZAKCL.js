import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { useThree, useFrame } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll, Sparkles, Float } from "@react-three/drei";
import * as THREE from "three";
import { useRef } from "react";
import { S as SharedCanvas, a as ScrollHint, P as ProgressRail } from "./Shared-BVQ_q79d.js";
const ABOUT = [{
  chapter: "A/01",
  title: "A studio born from a single belief.",
  body: "That serious digital products are built at the intersection of engineering rigour and editorial taste — never one without the other.",
  meta: ["Mission", "Vision", "Est. 2019"]
}, {
  chapter: "A/02",
  title: "Ideas, suspended in orbit.",
  body: "Research, prototyping and applied creative technology. Every product begins as gravity — a clear thesis the universe organises itself around.",
  meta: ["R&D Lab", "Prototyping", "Applied AI"]
}, {
  chapter: "A/03",
  title: "The Team.",
  body: "Designers, engineers and strategists. Remote-first, deeply collaborative, allergic to mediocrity.",
  meta: ["Global", "Remote-first", "Collaborative"]
}];
const SPACING = 14;
function AboutPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(SharedCanvas, { cameraPosition: [0, 0, 6], children: /* @__PURE__ */ jsxs(ScrollControls, { pages: ABOUT.length, damping: 0.25, children: [
      /* @__PURE__ */ jsx(MonolithScene, {}),
      /* @__PURE__ */ jsx(Scroll, { html: true, style: {
        width: "100%"
      }, children: /* @__PURE__ */ jsx(Overlay, {}) })
    ] }) }),
    /* @__PURE__ */ jsx(ScrollHint, {}),
    /* @__PURE__ */ jsx(ProgressRail, { total: ABOUT.length, active: 0 })
  ] });
}
function MonolithScene() {
  const scroll = useScroll();
  const group = useRef(null);
  const {
    camera,
    pointer
  } = useThree();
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
  return /* @__PURE__ */ jsxs("group", { ref: group, children: [
    /* @__PURE__ */ jsx(Sparkles, { count: 100, scale: [20, 10, 40], size: 2, speed: 0.2, color: "#C9A85A" }),
    ABOUT.map((_, i) => /* @__PURE__ */ jsx(Monolith, { position: [0, 0, -SPACING * i], seed: i }, i))
  ] });
}
function Monolith({
  position,
  seed
}) {
  const grp = useRef(null);
  const m = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.rotation.y = clock.elapsedTime * 0.1 + seed;
    m.current.rotation.y = clock.elapsedTime * 0.15;
    m.current.rotation.z = Math.sin(clock.elapsedTime * 0.2 + seed) * 0.05;
  });
  return /* @__PURE__ */ jsx("group", { position, ref: grp, children: /* @__PURE__ */ jsxs(Float, { floatIntensity: 0.5, rotationIntensity: 0.2, speed: 1, children: [
    /* @__PURE__ */ jsxs("mesh", { ref: m, children: [
      /* @__PURE__ */ jsx("boxGeometry", { args: [1.6, 3.8, 0.25] }),
      /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: "#0A0A0F", metalness: 0.8, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.1 })
    ] }),
    Array.from({
      length: 3
    }).map((_, i) => /* @__PURE__ */ jsxs("mesh", { rotation: [Math.PI / 2 + i * 0.5, 0, i * 0.8], children: [
      /* @__PURE__ */ jsx("torusGeometry", { args: [2.2 + i * 0.6, 8e-3, 8, 128] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", metalness: 1, roughness: 0.2 })
    ] }, i))
  ] }) });
}
function Overlay() {
  return /* @__PURE__ */ jsx("div", { className: "relative pointer-events-none", style: {
    height: `${ABOUT.length * 100}vh`
  }, children: ABOUT.map((w, i) => /* @__PURE__ */ jsx("section", { className: "absolute left-0 right-0 h-screen flex items-center", style: {
    top: `${i * 100}vh`
  }, children: /* @__PURE__ */ jsx("div", { className: `w-full max-w-[1400px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 ${i % 2 ? "md:justify-items-end" : ""}`, children: /* @__PURE__ */ jsxs("div", { className: `md:col-span-6 ${i % 2 ? "md:col-start-7 text-right" : "md:col-start-1"}`, children: [
    /* @__PURE__ */ jsxs("div", { className: `inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-[#C9A85A] ${i % 2 ? "flex-row-reverse" : ""}`, children: [
      /* @__PURE__ */ jsx("span", { className: "h-px w-8 bg-[#C9A85A]" }),
      w.chapter
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "mt-6 font-display font-medium text-balance", style: {
      fontSize: "clamp(2.4rem, 6vw, 5.4rem)",
      lineHeight: 0.98,
      letterSpacing: "-0.03em"
    }, children: w.title }),
    /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-md text-[15px] leading-relaxed text-[#5A5A66] text-pretty", style: i % 2 ? {
      marginLeft: "auto"
    } : void 0, children: w.body }),
    w.meta && /* @__PURE__ */ jsx("div", { className: `mt-8 flex flex-wrap gap-2 ${i % 2 ? "justify-end" : ""}`, style: i % 2 ? {
      marginLeft: "auto"
    } : void 0, children: w.meta.map((m, idx) => /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest border border-[#0A0A0F]/20 px-3 py-1.5 bg-[#F4F3EE]/50 backdrop-blur", children: m }, m)) })
  ] }) }) }, i)) });
}
export {
  AboutPage as component
};
