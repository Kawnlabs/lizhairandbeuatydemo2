"use client";

import { useEffect, useRef } from "react";

/** Small coloured follower. Desktop only, lerped motion for ultra smoothness. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId: number;

    const move = (e: MouseEvent) => {
      el.style.opacity = "1";
      targetX = e.clientX - 5;
      targetY = e.clientY - 5;
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.25;
      currentY += (targetY - currentY) * 0.25;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    const grow = () => el.classList.add("on");
    const shrink = () => el.classList.remove("on");

    window.addEventListener("mousemove", move, { passive: true });
    rafId = requestAnimationFrame(loop);

    const targets = document.querySelectorAll("a,button,.shot,.treat,.rev,.stat");
    targets.forEach((t) => {
      t.addEventListener("mouseenter", grow);
      t.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(rafId);
      targets.forEach((t) => {
        t.removeEventListener("mouseenter", grow);
        t.removeEventListener("mouseleave", shrink);
      });
    };
  }, []);

  return <div id="cur" ref={ref} aria-hidden="true" style={{ willChange: "transform" }} />;
}
