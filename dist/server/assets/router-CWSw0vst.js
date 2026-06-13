import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useLocation, Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useEffect } from "react";
const appCss = "/assets/styles-bnTVa_EO.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function Navigation() {
  const location = useLocation();
  location.pathname === "/";
  return /* @__PURE__ */ jsx("header", { className: "fixed top-0 left-0 right-0 z-50 pointer-events-none", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1400px] mx-auto px-6 md:px-12 py-6 flex items-center justify-between", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-3 pointer-events-auto group", children: [
      /* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-[#C9A85A] group-hover:animate-pulse" }),
      /* @__PURE__ */ jsx("span", { className: "font-display text-[17px] tracking-tight font-medium text-[#0A0A0F] transition-colors", children: "Propilo" })
    ] }),
    /* @__PURE__ */ jsxs("nav", { className: "hidden md:flex items-center gap-8 text-[12px] uppercase tracking-[0.24em] text-[#5A5A66] pointer-events-auto", children: [
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/services",
          className: `hover:text-[#C9A85A] transition-colors ${location.pathname === "/services" ? "text-[#C9A85A]" : ""}`,
          children: "Services"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/products",
          className: `hover:text-[#C9A85A] transition-colors ${location.pathname === "/products" ? "text-[#C9A85A]" : ""}`,
          children: "Products"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/industries",
          className: `hover:text-[#C9A85A] transition-colors ${location.pathname === "/industries" ? "text-[#C9A85A]" : ""}`,
          children: "Industries"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/about",
          className: `hover:text-[#C9A85A] transition-colors ${location.pathname === "/about" ? "text-[#C9A85A]" : ""}`,
          children: "About"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/careers",
          className: `hover:text-[#C9A85A] transition-colors ${location.pathname === "/careers" ? "text-[#C9A85A]" : ""}`,
          children: "Careers"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/contact",
          className: `text-[#0A0A0F] hover:text-[#C9A85A] transition-colors ${location.pathname === "/contact" ? "text-[#C9A85A]" : ""}`,
          children: "Contact"
        }
      )
    ] })
  ] }) });
}
function FooterChrome() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "fixed bottom-6 left-6 z-50 text-[10px] uppercase tracking-[0.3em] text-[#5A5A66] pointer-events-none mix-blend-difference text-white", children: "Propilo Studio — MMXXVI" }),
    /* @__PURE__ */ jsxs("div", { className: "fixed bottom-6 right-6 z-50 text-[10px] uppercase tracking-[0.3em] text-[#5A5A66] pointer-events-none text-right mix-blend-difference text-white", children: [
      "Cinematic v2.0",
      /* @__PURE__ */ jsx("br", {}),
      /* @__PURE__ */ jsx("span", { className: "text-[#C9A85A]", children: "Drag · Scroll · Explore" })
    ] })
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$7 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lovable App" },
      { name: "description", content: "Lovable Generated Project" },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Lovable App" },
      { property: "og:description", content: "Lovable Generated Project" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$7.useRouteContext();
  return /* @__PURE__ */ jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsx(Navigation, {}),
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(FooterChrome, {})
  ] });
}
const $$splitComponentImporter$6 = () => import("./services-BbKsCQwb.js");
const Route$6 = createFileRoute("/services")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./products-CsDfUrKB.js");
const Route$5 = createFileRoute("/products")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./industries-CEizhdYI.js");
const Route$4 = createFileRoute("/industries")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./contact-C0jaYE0G.js");
const Route$3 = createFileRoute("/contact")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./careers-DLIpXSDu.js");
const Route$2 = createFileRoute("/careers")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./about-CQfZAKCL.js");
const Route$1 = createFileRoute("/about")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-n2xzBUj9.js");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Propilo — A cinematic journey through digital innovation"
    }, {
      name: "description",
      content: "Step inside Propilo's immersive universe of software, design, branding, automation and digital transformation. A premium technology exhibition."
    }, {
      property: "og:title",
      content: "Propilo — Enter the innovation universe"
    }, {
      property: "og:description",
      content: "An interactive 3D experience travelling through worlds of digital craft, engineering and brand strategy."
    }, {
      property: "og:type",
      content: "website"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ServicesRoute = Route$6.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => Route$7
});
const ProductsRoute = Route$5.update({
  id: "/products",
  path: "/products",
  getParentRoute: () => Route$7
});
const IndustriesRoute = Route$4.update({
  id: "/industries",
  path: "/industries",
  getParentRoute: () => Route$7
});
const ContactRoute = Route$3.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$7
});
const CareersRoute = Route$2.update({
  id: "/careers",
  path: "/careers",
  getParentRoute: () => Route$7
});
const AboutRoute = Route$1.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$7
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$7
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  CareersRoute,
  ContactRoute,
  IndustriesRoute,
  ProductsRoute,
  ServicesRoute
};
const routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
