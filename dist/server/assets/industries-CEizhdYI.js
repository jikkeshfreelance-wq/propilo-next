import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { useThree, useFrame } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll, Float } from "@react-three/drei";
import * as THREE from "three";
import { useRef } from "react";
import { S as SharedCanvas, a as ScrollHint, P as ProgressRail } from "./Shared-BVQ_q79d.js";
const INDUSTRIES = [{
  chapter: "I/01",
  title: "Logistics & Mobility",
  body: "Routing intelligence, dispatch agents, exception handling at scale.",
  meta: ["Routing", "Dispatch", "Exception handling"]
}, {
  chapter: "I/02",
  title: "Financial Services",
  body: "Underwriting copilots, KYC pipelines, anomaly graphs.",
  meta: ["Underwriting", "KYC", "Anomaly detection"]
}, {
  chapter: "I/03",
  title: "Healthcare & Life Sciences",
  body: "Clinical summarization, trial matching, regulatory-aware retrieval.",
  meta: ["Clinical AI", "Trial matching", "Regulatory"]
}, {
  chapter: "I/04",
  title: "Manufacturing",
  body: "Vision QC, predictive maintenance, MES integrations.",
  meta: ["Vision QC", "Maintenance", "MES"]
}, {
  chapter: "I/05",
  title: "Retail & Commerce",
  body: "Catalog enrichment, conversational merchandising, demand sensing.",
  meta: ["Catalog", "Conversational", "Demand sensing"]
}, {
  chapter: "I/06",
  title: "Media & Education",
  body: "Generative production lines, adaptive learning systems.",
  meta: ["Generative media", "Adaptive learning"]
}];
const SPACING = 14;
function IndustriesPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(SharedCanvas, { cameraPosition: [0, 0, 6], children: /* @__PURE__ */ jsxs(ScrollControls, { pages: INDUSTRIES.length, damping: 0.25, children: [
      /* @__PURE__ */ jsx(DistrictsScene, {}),
      /* @__PURE__ */ jsx(Scroll, { html: true, style: {
        width: "100%"
      }, children: /* @__PURE__ */ jsx(Overlay, {}) })
    ] }) }),
    /* @__PURE__ */ jsx(ScrollHint, {}),
    /* @__PURE__ */ jsx(ProgressRail, { total: INDUSTRIES.length, active: 0 })
  ] });
}
function DistrictsScene() {
  const scroll = useScroll();
  const group = useRef(null);
  const {
    camera,
    pointer
  } = useThree();
  const lookTarget = useRef(new THREE.Vector3());
  useFrame((_, dt) => {
    const t = scroll.offset;
    const z = -t * SPACING * (INDUSTRIES.length - 1);
    const arcX = Math.sin(t * Math.PI * 2) * 0.5;
    const arcY = Math.cos(t * Math.PI * 1.6) * 0.3;
    camera.position.x += (pointer.x * 1.5 + arcX - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-pointer.y * 0.8 + arcY - camera.position.y) * Math.min(1, dt * 2);
    camera.position.z += (z + 6 - camera.position.z) * Math.min(1, dt * 3);
    lookTarget.current.set(0, 0, z - 2);
    camera.lookAt(lookTarget.current);
    if (group.current) {
      group.current.rotation.z = t * 0.15;
    }
  });
  return /* @__PURE__ */ jsx("group", { ref: group, children: INDUSTRIES.map((_, i) => /* @__PURE__ */ jsx(DistrictCluster, { position: [0, 0, -SPACING * i], seed: i }, i)) });
}
function DistrictCluster({
  position,
  seed
}) {
  const grp = useRef(null);
  useFrame(({
    clock
  }) => {
    grp.current.rotation.y = Math.sin(clock.elapsedTime * 0.1 + seed) * 0.2;
    grp.current.rotation.x = Math.sin(clock.elapsedTime * 0.15 + seed) * 0.15;
  });
  return /* @__PURE__ */ jsx("group", { position, ref: grp, children: /* @__PURE__ */ jsx(Float, { floatIntensity: 0.6, rotationIntensity: 0.4, speed: 1.5, children: Array.from({
    length: 6
  }).map((_, i) => {
    const angle = i / 6 * Math.PI * 2 + seed;
    const radius = 1.8 + i % 2 * 0.5;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = Math.sin(angle * 2) * 0.5;
    return /* @__PURE__ */ jsxs("group", { position: [x, y, z], children: [
      /* @__PURE__ */ jsxs("mesh", { children: [
        /* @__PURE__ */ jsx("octahedronGeometry", { args: [0.4 + i % 3 * 0.2, 0] }),
        /* @__PURE__ */ jsx("meshPhysicalMaterial", { color: i % 2 === 0 ? "#C9A85A" : "#FFFFFF", metalness: 0.8, roughness: 0.2, clearcoat: 1 })
      ] }),
      /* @__PURE__ */ jsxs("mesh", { rotation: [Math.PI / 2, 0, 0], children: [
        /* @__PURE__ */ jsx("torusGeometry", { args: [0.6 + i % 3 * 0.2, 5e-3, 6, 64] }),
        /* @__PURE__ */ jsx("meshBasicMaterial", { color: "#0A0A0F", transparent: true, opacity: 0.3 })
      ] })
    ] }, i);
  }) }) });
}
function Overlay() {
  return /* @__PURE__ */ jsx("div", { className: "relative pointer-events-none", style: {
    height: `${INDUSTRIES.length * 100}vh`
  }, children: INDUSTRIES.map((w, i) => /* @__PURE__ */ jsx("section", { className: "absolute left-0 right-0 h-screen flex items-center", style: {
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
  IndustriesPage as component
};
