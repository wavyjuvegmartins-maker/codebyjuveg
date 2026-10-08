"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

// Section headings rise out of a mask the first time they scroll into view,
// the same motion the hero name uses on load. Visibility is checked on the
// mask itself: the text starts fully clipped, so it can never report being seen.
export function RiseIn({ children }: { children: React.ReactNode }) {
  const maskRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(maskRef, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return children;

  return (
    <span ref={maskRef} className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={inView ? { y: "0%" } : undefined}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
