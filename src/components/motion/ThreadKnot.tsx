"use client";

import { motion, type Variants } from "motion/react";
import { SPRING_CONFIG } from "./config";

/** Desenho do laço (viewBox 0 0 48 20), reaproveitado onde ele é desenhado no scroll */
export const KNOT_PATH =
  "M2 13 C 10 15, 17 13, 24 10 C 32 6, 42 1, 43 8 C 44 16, 32 15, 24 10 C 16 5, 5 3, 6 9 C 7 15, 17 14, 24 10 C 31 7, 38 14, 46 16";

// Herda os estados "rest" / "stretch" do elemento motion pai
const knot: Variants = {
  rest: { scaleX: 1, rotate: 0, transition: SPRING_CONFIG.knot },
  stretch: { scaleX: 1.25, rotate: -6, transition: SPRING_CONFIG.knot },
};

export function ThreadKnot({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      variants={knot}
      viewBox="0 0 48 20"
      width="48"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      className={className}
    >
      {/* dois laços que se cruzam no centro (24,10), com pontas soltas */}
      <path d={KNOT_PATH} />
    </motion.svg>
  );
}
