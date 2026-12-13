export const SPRING_CONFIG = {
  thread: { stiffness: 120, damping: 24, restDelta: 0.001 },
  tap: { type: "spring", stiffness: 400, damping: 25 },
  knot: { type: "spring", stiffness: 300, damping: 9 },
  reveal: { type: "spring", stiffness: 70, damping: 18 },
  /** Flutuação das peças (cards e Hero) */
  float: { y: 10, rotate: 2, duration: 4, phaseStep: 0.6 },
  /** Peça pendurada no Hero: mola de pêndulo (baixo amortecimento = balança antes de parar) */
  pendulum: { type: "spring", stiffness: 30, damping: 3 },
  /** Ângulo inicial, graus por pixel de arraste e ângulo máximo (graus) */
  hang: { startAngle: 6, panToDeg: 0.12, maxAngle: 12 },
  /** Gaveta da peça */
  sheet: { type: "spring", stiffness: 320, damping: 34 },
  /** Botão flutuante do WhatsApp (aparece conforme a rolagem) */
  fab: { stiffness: 300, damping: 30 },
} as const;
