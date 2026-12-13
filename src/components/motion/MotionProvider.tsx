"use client";

import { LazyMotion, MotionConfig } from "motion/react";

// Carrega domMax sob demanda (necessário para drag/pan no Hero e na gaveta)
const loadFeatures = () => import("motion/react").then((mod) => mod.domMax);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
