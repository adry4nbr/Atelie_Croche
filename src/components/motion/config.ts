export const SPRING_CONFIG = {
  thread: { stiffness: 60, damping: 20, restDelta: 0.001 },
  tap: { type: "spring", stiffness: 400, damping: 25 },
  knot: { type: "spring", stiffness: 300, damping: 9 },
  reveal: { type: "spring", stiffness: 70, damping: 18 },
  /** Flutuação das peças (cards e Hero) */
  float: { y: 10, rotate: 2, duration: 4, phaseStep: 0.6 },
} as const;
