import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { useThree, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useRef } from "react";
import { S as SharedCanvas } from "./Shared-BVQ_q79d.js";
function ContactPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(SharedCanvas, { cameraPosition: [0, 0, 8], fogColor: "#0A0A0F", children: [
      /* @__PURE__ */ jsx("color", { attach: "background", args: ["#0A0A0F"] }),
      /* @__PURE__ */ jsx("fog", { attach: "fog", args: ["#0A0A0F", 14, 42] }),
      /* @__PURE__ */ jsx(RadarScene, {})
    ] }),
    /* @__PURE__ */ jsx(Overlay, {})
  ] });
}
function RadarScene() {
  const group = useRef(null);
  const {
    camera,
    pointer
  } = useThree();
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
  return /* @__PURE__ */ jsx("group", { ref: group, children: /* @__PURE__ */ jsx(CommandCenter, { position: [0, -1, 0] }) });
}
function CommandCenter({
  position
}) {
  const ring = useRef(null);
  const orb = useRef(null);
  useFrame(({
    clock
  }) => {
    const s = 1 + Math.sin(clock.elapsedTime * 1.5) * 0.05;
    if (orb.current) orb.current.scale.setScalar(s);
    if (ring.current) ring.current.rotation.z = clock.elapsedTime * 0.3;
  });
  return /* @__PURE__ */ jsxs("group", { position, children: [
    /* @__PURE__ */ jsx(Float, { floatIntensity: 0.8, speed: 1.5, children: /* @__PURE__ */ jsxs("mesh", { ref: orb, position: [0, 1, 0], children: [
      /* @__PURE__ */ jsx("sphereGeometry", { args: [1.5, 64, 64] }),
      /* @__PURE__ */ jsx(MeshTransmissionMaterial, { thickness: 1.2, transmission: 1, roughness: 0.05, ior: 1.4, chromaticAberration: 0.08, color: "#FFFFFF" })
    ] }) }),
    /* @__PURE__ */ jsxs("mesh", { ref: ring, rotation: [Math.PI / 2.2, 0, 0], children: [
      /* @__PURE__ */ jsx("torusGeometry", { args: [3.2, 0.015, 8, 200] }),
      /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", metalness: 1, roughness: 0.2 })
    ] }),
    Array.from({
      length: 8
    }).map((_, i) => {
      const a = i / 8 * Math.PI * 2;
      return /* @__PURE__ */ jsxs("mesh", { position: [Math.cos(a) * 3.2, Math.sin(a) * 3.2, 0], rotation: [Math.PI / 2.2, 0, 0], children: [
        /* @__PURE__ */ jsx("sphereGeometry", { args: [0.08, 16, 16] }),
        /* @__PURE__ */ jsx("meshStandardMaterial", { color: "#C9A85A", emissive: "#C9A85A", emissiveIntensity: 1.2 })
      ] }, i);
    }),
    /* @__PURE__ */ jsx("gridHelper", { args: [20, 20, "#C9A85A", "#C9A85A"], position: [0, -1, 0], "material-opacity": 0.1, "material-transparent": true })
  ] });
}
function Overlay() {
  return /* @__PURE__ */ jsx("div", { className: "absolute inset-0 pointer-events-none flex items-center justify-end px-6 md:px-12 max-w-[1400px] mx-auto z-10", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md pointer-events-auto bg-[#0A0A0F]/80 backdrop-blur-xl border border-[#F4F3EE]/10 p-8 rounded-2xl shadow-2xl", children: [
    /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-[#C9A85A]", children: [
      /* @__PURE__ */ jsx("span", { className: "h-px w-8 bg-[#C9A85A]" }),
      "Command Center"
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 font-display text-4xl text-[#F4F3EE] font-medium tracking-tight", children: "Let's build your next orbit." }),
    /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm text-[#A0A0AB] leading-relaxed", children: "Selected partners. Premium engagements. Begin a conversation with the studio." }),
    /* @__PURE__ */ jsxs("form", { className: "mt-8 flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "name", className: "sr-only", children: "Name" }),
        /* @__PURE__ */ jsx("input", { type: "text", id: "name", placeholder: "Your Name", className: "w-full bg-[#F4F3EE]/5 border border-[#F4F3EE]/10 rounded-lg px-4 py-3 text-sm text-[#F4F3EE] placeholder:text-[#A0A0AB] focus:outline-none focus:border-[#C9A85A] transition-colors" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "email", className: "sr-only", children: "Email" }),
        /* @__PURE__ */ jsx("input", { type: "email", id: "email", placeholder: "Work Email", className: "w-full bg-[#F4F3EE]/5 border border-[#F4F3EE]/10 rounded-lg px-4 py-3 text-sm text-[#F4F3EE] placeholder:text-[#A0A0AB] focus:outline-none focus:border-[#C9A85A] transition-colors" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { htmlFor: "message", className: "sr-only", children: "Message" }),
        /* @__PURE__ */ jsx("textarea", { id: "message", rows: 4, placeholder: "How can we help?", className: "w-full bg-[#F4F3EE]/5 border border-[#F4F3EE]/10 rounded-lg px-4 py-3 text-sm text-[#F4F3EE] placeholder:text-[#A0A0AB] focus:outline-none focus:border-[#C9A85A] transition-colors resize-none" })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "mt-2 w-full bg-[#C9A85A] hover:bg-[#F4F3EE] text-[#0A0A0F] font-medium py-3 rounded-lg text-sm tracking-wide transition-colors", onClick: (e) => e.preventDefault(), children: "Send Transmission" })
    ] })
  ] }) });
}
export {
  ContactPage as component
};
