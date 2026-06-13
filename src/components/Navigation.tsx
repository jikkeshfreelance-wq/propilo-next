import { Link, useLocation } from "@tanstack/react-router";

export function Navigation() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 pointer-events-auto group">
          <span className="h-2 w-2 rounded-full bg-[#C9A85A] group-hover:animate-pulse" />
          <span className="font-display text-[17px] tracking-tight font-medium text-[#0A0A0F] transition-colors">
            Propilo
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-[12px] uppercase tracking-[0.24em] text-[#5A5A66] pointer-events-auto">
          <Link
            to="/services"
            className={`hover:text-[#C9A85A] transition-colors ${location.pathname === "/services" ? "text-[#C9A85A]" : ""}`}
          >
            Services
          </Link>
          <Link
            to="/products"
            className={`hover:text-[#C9A85A] transition-colors ${location.pathname === "/products" ? "text-[#C9A85A]" : ""}`}
          >
            Products
          </Link>
          <Link
            to="/industries"
            className={`hover:text-[#C9A85A] transition-colors ${location.pathname === "/industries" ? "text-[#C9A85A]" : ""}`}
          >
            Industries
          </Link>
          <Link
            to="/about"
            className={`hover:text-[#C9A85A] transition-colors ${location.pathname === "/about" ? "text-[#C9A85A]" : ""}`}
          >
            About
          </Link>
          {/* <Link
            to="/careers"
            className={`hover:text-[#C9A85A] transition-colors ${location.pathname === "/careers" ? "text-[#C9A85A]" : ""}`}
          >
            Careers
          </Link> */}
          <Link
            to="/contact"
            className={`text-[#0A0A0F] hover:text-[#C9A85A] transition-colors ${location.pathname === "/contact" ? "text-[#C9A85A]" : ""}`}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function FooterChrome() {
  return (
    <>
      <div className="fixed bottom-6 left-6 z-50 text-[10px] uppercase tracking-[0.3em] text-[#5A5A66] pointer-events-none mix-blend-difference text-white">
        Propilo Studio — MMXXVI
      </div>
      <div className="fixed bottom-6 right-6 z-50 text-[10px] uppercase tracking-[0.3em] text-[#5A5A66] pointer-events-none text-right mix-blend-difference text-white">
        Cinematic v2.0
        <br />
        <span className="text-[#C9A85A]">Drag · Scroll · Explore</span>
      </div>
    </>
  );
}
