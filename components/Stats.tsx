"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { item } from "@/lib/motion";
import { stats } from "@/lib/site";

function Counter({ to, decimals }: { to: number; decimals: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setN(v),
    });
    return () => controls.stop();
  }, [visible, to]);

  return (
    <div className="n gt" ref={ref}>
      {n.toFixed(decimals)}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="sec sec-sand">
      <div className="wrap">
        <Reveal kind="stagger" className="grid g4">
          {stats.map((s) => (
            <motion.div className="stat" key={s.label} variants={item}>
              {s.value === null ? <div className="n gt">{s.display}</div> : <Counter to={s.value} decimals={s.decimals} />}
              <div className="l">{s.label}</div>
            </motion.div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
