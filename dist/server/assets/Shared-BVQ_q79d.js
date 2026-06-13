import { jsx, jsxs } from "react/jsx-runtime";
import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Preload } from "@react-three/drei";
function SharedCanvas({
  children,
  cameraPosition = [0, 0, 6],
  cameraFov = 42,
  fogColor = "#F4F3EE"
}) {
  return /* @__PURE__ */ jsx("div", { className: "fixed inset-0 bg-[#F4F3EE] text-[#0A0A0F]", children: /* @__PURE__ */ jsxs(
    Canvas,
    {
      dpr: [1, 1.6],
      gl: { antialias: true, alpha: false, powerPreference: "high-performance" },
      camera: { position: cameraPosition, fov: cameraFov },
      children: [
        /* @__PURE__ */ jsx("color", { attach: "background", args: [fogColor] }),
        /* @__PURE__ */ jsx("fog", { attach: "fog", args: [fogColor, 14, 42] }),
        /* @__PURE__ */ jsxs(Suspense, { fallback: null, children: [
          /* @__PURE__ */ jsx(Environment, { preset: "city", environmentIntensity: 0.55 }),
          /* @__PURE__ */ jsx("ambientLight", { intensity: 0.4 }),
          /* @__PURE__ */ jsx("directionalLight", { position: [6, 8, 4], intensity: 1.1, color: "#FFF6E2" }),
          /* @__PURE__ */ jsx("directionalLight", { position: [-6, -2, -4], intensity: 0.4, color: "#E9DAB8" }),
          children,
          /* @__PURE__ */ jsx(Preload, { all: true })
        ] })
      ]
    }
  ) });
}
function ScrollHint() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY < 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!visible) return null;
  return /* @__PURE__ */ jsxs("div", { className: "fixed bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 pointer-events-none mix-blend-difference text-white", children: [
    /* @__PURE__ */ jsx("div", { className: "text-[10px] uppercase tracking-[0.36em] opacity-60", children: "Scroll to travel" }),
    /* @__PURE__ */ jsx("div", { className: "h-10 w-px bg-gradient-to-b from-[#C9A85A] to-transparent" })
  ] });
}
function ProgressRail({ total, active }) {
  return /* @__PURE__ */ jsx("div", { className: "hidden lg:flex fixed top-1/2 -translate-y-1/2 right-6 z-40 flex-col gap-2 pointer-events-none", children: Array.from({ length: total }).map((_, i) => /* @__PURE__ */ jsx("div", { className: "flex items-center gap-3 justify-end", children: /* @__PURE__ */ jsx(
    "span",
    {
      className: `h-px transition-all duration-500 ${i === active ? "w-8 bg-[#C9A85A]" : "w-3 bg-[#0A0A0F]/30"}`
    }
  ) }, i)) });
}
export {
  ProgressRail as P,
  SharedCanvas as S,
  ScrollHint as a
};
