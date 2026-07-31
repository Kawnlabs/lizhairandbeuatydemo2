"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import BookButton from "./BookButton";
import { Arrow, icons } from "./Icons";
import { item } from "@/lib/motion";
import { treatments } from "@/lib/treatments";

export default function Treatments() {
  return (
    <section className="sec" id="treatments">
      <div className="glow" style={{ width: 460, height: 460, background: "var(--peach)", opacity: 0.32, top: "6%", right: -200 }} />
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">Services &amp; quotes</span>
          <h2>
            Liz's signature services,
            <br />
            <span className="it gt">clearly listed.</span>
          </h2>
          <p>Every head is different. Call or WhatsApp Liz for a personal quote before you book.</p>
        </Reveal>

        <Reveal kind="stagger" className="grid g3">
          {treatments.map((t) => (
            <motion.article key={t.id} className={`treat ${t.featured ? "treat-feature" : ""}`.trim()} variants={item}>
              <div className="treat-top">
                <span className="ico">
                  <svg viewBox="0 0 24 24">{icons[t.icon]}</svg>
                </span>
                <div>
                  <h4>
                    {t.title}
                    {t.badge && <span className="badge">{t.badge}</span>}
                  </h4>
                  <p>{t.blurb}</p>
                </div>
              </div>

              <div className="rows">
                {t.rows.map((r) => (
                  <div className="row" key={r.name}>
                    <span className="nm">{r.name}</span>
                    <span className="dots" />
                    <span className="pr">{r.price}</span>
                  </div>
                ))}
              </div>

              <div className="treat-foot">
                <BookButton variant="link" className={t.featured ? "tlink-on-dark" : ""}>
                  {t.cta} <Arrow />
                </BookButton>
              </div>
            </motion.article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
