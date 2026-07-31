"use client";

import { useEffect } from "react";

/** Very light parallax on the ambient washes. Mounted once, from page.tsx. */
export default function AmbientParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const glows = Array.from(document.querySelectorAll<HTMLElement>(".glow"));
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const sy = window.scrollY;
        glows.forEach((g, i) => {
          g.style.transform = `translate3d(0, ${sy * (i % 2 ? -0.03 : 0.045)}px, 0)`;
        });
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
