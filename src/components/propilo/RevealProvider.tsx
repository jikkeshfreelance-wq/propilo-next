"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealProvider() {
  const pathname = usePathname();

  useEffect(() => {
    // Run after a short delay to ensure DOM is updated after route change
    const timeoutId = setTimeout(() => {
      const els = document.querySelectorAll<HTMLElement>(".reveal");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
      
      els.forEach((el) => io.observe(el));
      
      return () => io.disconnect();
    }, 100);
    
    return () => clearTimeout(timeoutId);
  }, [pathname]);

  return null;
}
