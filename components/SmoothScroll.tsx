"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Touch devices already have good native momentum scrolling. Running Lenis
    // on top of it costs a permanent rAF loop and causes the stutter on phones.
    const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    if (isTouch) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    // Keep the id in a mutable slot: the old code re-requested inside raf but
    // only ever cancelled the FIRST frame, so the loop leaked past unmount.
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest("a");
      if (!anchor?.hash?.startsWith("#")) return;
      const el = document.querySelector(anchor.hash);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -80, duration: 1.0 });
      }
    };

    const stop = () => lenis.stop();
    const start = () => lenis.start();

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("lenis-stop", stop);
    window.addEventListener("lenis-start", start);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("lenis-stop", stop);
      window.removeEventListener("lenis-start", start);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
