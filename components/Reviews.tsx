"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { item } from "@/lib/motion";
import { reviews, site } from "@/lib/site";

export default function Reviews() {
  return (
    <section className="sec" id="reviews">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">Reviews</span>
          <h2>
            What Hackney <span className="it gt">says.</span>
          </h2>
          <p>{site.rating.count} public Google reviews — with a {site.rating.score.toFixed(1)} average rating.</p>
        </Reveal>

        <Reveal kind="stagger" className="grid g3">
          {reviews.map((r) => (
            <motion.article className="rev" key={r.name} variants={item}>
              <span className="stars">★★★★★</span>
              <p className="q">“{r.quote}”</p>
              <div className="reply">
                <b>Google Maps</b> · Public review excerpt
              </div>
              <div className="who" style={{ marginTop: "var(--s3)" }}>
                <span className="av">{r.initial}</span>
                <div>
                  <b>{r.name}</b>
                  <span>{r.meta}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
