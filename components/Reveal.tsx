"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, type ElementType, type ReactNode } from "react";
import { inView as viewport, rise, scaleIn, stagger } from "@/lib/motion";

type Kind = "rise" | "scale" | "stagger";

const variantFor: Record<Kind, Variants> = {
  rise,
  scale: scaleIn,
  stagger: stagger(),
};

const motionCache = new Map<ElementType, any>();

function getMotionTag(Tag: ElementType) {
  if (!motionCache.has(Tag)) {
    motionCache.set(Tag, motion(Tag as any));
  }
  return motionCache.get(Tag);
}

/**
 * Scroll reveal. Framer Motion drives the transform; we ALSO add the `in`
 * class when visible, because globals.css hangs a few sub-animations off it
 * (the eyebrow rule drawing out, the hairline rule, the image curtain).
 */
export default function Reveal({
  children,
  kind = "rise",
  as: Tag = "div",
  className = "",
  delay = 0,
  ...rest
}: {
  children: ReactNode;
  kind?: Kind;
  as?: ElementType;
  className?: string;
  delay?: number;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, viewport);
  const MotionTag = getMotionTag(Tag);

  return (
    <MotionTag
      ref={ref}
      className={`${className} ${visible ? "in" : ""}`.trim()}
      variants={kind === "stagger" ? stagger(delay) : variantFor[kind]}
      initial="hidden"
      animate={visible ? "show" : "hidden"}
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
