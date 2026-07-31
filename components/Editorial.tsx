"use client";

import Reveal from "./Reveal";
import Frame from "./Frame";
import { Arrow } from "./Icons";

export default function Editorial() {
  return (
    <section className="sec sec-blush">
      <div className="wrap">
        <div className="ed">
          <Reveal kind="scale" className="stack">
            <Frame variant="portrait" src="/images/liz-working.jpg" alt="Liz carefully braiding a client's hair" />
            <Frame variant="square" src="/images/detail-braids.jpg" alt="Neatly parted box braids detail" sizes="(max-width: 900px) 46vw, 26vw" />
          </Reveal>

          <Reveal>
            <span className="eyebrow">The ethos</span>
            <blockquote>
              “Liz was quick and did my hair exactly how I wanted it.”
              <cite>Blessing Wanogho · Google review</cite>
            </blockquote>
            <div className="rule" />
            <p className="lede" style={{ marginTop: 0 }}>
              A welcoming chair, careful hands, and a style shaped around your hair, your scalp and your day.
            </p>
            <div style={{ marginTop: "var(--s4)" }}>
              <a className="tlink" href="#reviews">
                Read the reviews <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
