"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Reveal from "./Reveal";
import Art from "./Art";
import { item } from "@/lib/motion";

const shots = [
  { variant: "tallA", src: "/images/detail-braids.jpg", label: "Signature Box Braids" },
  { variant: "wideA", src: "/images/gallery-french-curls.jpg", label: "French Curl Braids" },
  { variant: "wideB", src: "/images/gallery-wigs.jpg", label: "Customised Wigs" },
  { variant: "tallB", src: "/images/liz-working.jpg", label: "Braiding with Liz" },
  { variant: "wideC", src: "/images/booking-chair.jpg", label: "Your Styling Chair" },
  { variant: "wideA", src: "/images/hero-liz.jpg", label: "The Hackney Salon" },
] as const;

export default function Gallery() {
  return (
    <section className="sec sec-sand" id="gallery">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">Gallery</span>
          <h2>
            Recent work, <span className="it gt">up close.</span>
          </h2>
        </Reveal>

        <Reveal kind="stagger" className="gal">
          {shots.map((s, i) => (
            <motion.a className="shot" href="#booking" aria-label={s.label} key={i} variants={item}>
              <Art variant={s.variant} />
              {s.src && (
                <Image
                  src={s.src}
                  alt={s.label}
                  fill
                  sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              )}
              <div className="veil">
                <span>{s.label}</span>
              </div>
            </motion.a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
