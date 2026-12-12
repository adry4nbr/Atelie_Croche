"use client";

import type { RefObject } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { SPRING_CONFIG } from "./config";

/**
 * Flutuação compartilhada (Hero e, se quiser, os cards).
 * Só anima quando o elemento está perto da tela e respeita "reduzir movimento".
 * `phase` muda o ritmo para peças diferentes não ficarem sincronizadas.
 */
export function useFloat(ref: RefObject<Element | null>, phase = 0) {
  const reduceMotion = useReducedMotion();
  const nearScreen = useInView(ref, { margin: "120px" });
  const floating = nearScreen && !reduceMotion;
  const { y, rotate, duration, phaseStep } = SPRING_CONFIG.float;

  const transition = floating
    ? {
        duration: duration + phase * phaseStep,
        ease: "easeInOut" as const,
        repeat: Infinity,
        repeatType: "mirror" as const,
      }
    : { duration: 0.6 };

  return {
    transition,
    /** A peça sobe e desce, com uma rotação mínima */
    piece: floating
      ? { y: [-y, y], rotate: [-rotate, rotate] }
      : { y: 0, rotate: 0 },
    /** A sombra no chão encolhe e clareia quando a peça sobe */
    shadow: floating
      ? { scaleX: [0.8, 1], opacity: [0.25, 0.5] }
      : { scaleX: 1, opacity: 0.4 },
  };
}
