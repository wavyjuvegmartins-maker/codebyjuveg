"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import "lenis/dist/lenis.css";

// Eased page scrolling for wheels and trackpads, and animated jumps for every
// in-page link (#work, #top…). Touch screens keep their native scrolling, which
// already has momentum. Skipped entirely for people who ask for reduced motion.
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return children;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) },
      }}
    >
      {children}
    </ReactLenis>
  );
}
