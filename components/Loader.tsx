"use client";

import { useEffect, useState } from "react";

/** Logo shimmer, then a clip-path wipe upward. */
export default function Loader() {
  const [out, setOut] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setOut(true), reduce ? 0 : 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div id="load" className={out ? "out" : ""} aria-hidden="true">
      <div>
        <span className="mark mark-grad" />
        <span className="load-rule">
          <i />
        </span>
      </div>
    </div>
  );
}
