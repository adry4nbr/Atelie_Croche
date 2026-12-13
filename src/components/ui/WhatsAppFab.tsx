"use client";

import { m, useScroll, useSpring, useTransform } from "motion/react";
import { MessageCircle } from "lucide-react";
import { SPRING_CONFIG } from "@/components/motion/config";
import { buildWhatsAppUrl } from "@/data/catalog";

/** Começa a aparecer depois de rolar este tanto (px), para não competir com o Hero */
const SHOW_AFTER = 400;
/** Distância (px) em que ele vai de invisível a inteiro */
const FADE_RANGE = 120;

export function WhatsAppFab() {
  const { scrollY } = useScroll();

  // Tudo ligado direto na rolagem, sem useState nem useEffect
  const progress = useSpring(
    useTransform(scrollY, [SHOW_AFTER, SHOW_AFTER + FADE_RANGE], [0, 1]),
    SPRING_CONFIG.fab,
  );
  const scale = useTransform(progress, [0, 1], [0.6, 1]);
  // Escondido, não recebe toque nem foco do teclado
  const visibility = useTransform(progress, (value) =>
    value > 0.02 ? "visible" : "hidden",
  );

  return (
    <m.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      style={{ opacity: progress, scale, visibility }}
      whileTap={{ scale: 0.92 }}
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-sage text-white"
    >
      <MessageCircle size={24} strokeWidth={1.5} aria-hidden="true" />
    </m.a>
  );
}
