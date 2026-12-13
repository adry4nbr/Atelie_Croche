"use client";

import { useId, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl, type Piece } from "@/data/catalog";
import { SPRING_CONFIG } from "./config";
import { ThreadKnot } from "./ThreadKnot";

const card: Variants = {
  rest: { scale: 1, transition: SPRING_CONFIG.tap },
  stretch: { scale: 1, transition: SPRING_CONFIG.tap },
  tap: { scale: 0.96, transition: SPRING_CONFIG.tap },
};

const stitch: Variants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: { duration: 1.6, delay: 0.3, ease: "easeInOut" },
  },
};

interface StitchCardProps {
  piece: Piece;
  /** Abre a gaveta de detalhes */
  onOpen: (piece: Piece) => void;
}

export function StitchCard({ piece, onOpen }: StitchCardProps) {
  const maskId = `stitch-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const reduceMotion = useReducedMotion();

  // Só flutua quando está perto da tela; cada card tem um ritmo um pouco diferente
  const photoRef = useRef<HTMLDivElement>(null);
  const nearScreen = useInView(photoRef, { margin: "120px" });
  const floating = nearScreen && !reduceMotion;
  const { y, rotate, duration, phaseStep } = SPRING_CONFIG.float;
  const floatTransition = floating
    ? {
        duration: duration + (Number(piece.number) % 3) * phaseStep,
        ease: "easeInOut" as const,
        repeat: Infinity,
        repeatType: "mirror" as const,
      }
    : { duration: 0.6 };

  return (
    // Surgida de baixo para cima, separada do toque para as animações não brigarem
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 64 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ y: SPRING_CONFIG.reveal, opacity: { duration: 0.6 } }}
      className="h-full"
    >
      <motion.article
        variants={card}
        initial="rest"
        whileHover="stretch"
        whileTap={["tap", "stretch"]}
        onClick={() => onOpen(piece)}
        className="flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-bg-surface"
      >
        {/* Retalho bege "costurado" no card. O whileInView fica aqui: elementos dentro de <mask> não são observáveis */}
        <motion.div
          ref={photoRef}
          initial={reduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative aspect-square overflow-hidden rounded-t-xl bg-bg-patch"
        >
          {/* Sombra no "chão": encolhe e clareia quando a peça sobe */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
            <motion.div
              animate={
                floating
                  ? { scaleX: [0.8, 1], opacity: [0.4, 0.6] }
                  : { scaleX: 1, opacity: 0.45 }
              }
              transition={floatTransition}
              className="h-4 w-1/2 rounded-full bg-accent-dark blur-lg"
            />
          </div>

          <motion.div
            className="absolute inset-0"
            animate={
              floating
                ? { y: [-y, y], rotate: [-rotate, rotate] }
                : { y: 0, rotate: 0 }
            }
            transition={floatTransition}
          >
            <Image
              src={piece.image.src}
              alt={piece.image.alt}
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 360px, 100vw"
              className="object-contain px-8 pb-14 pt-8"
            />
          </motion.div>

          {/* A máscara se desenha e vai revelando o pesponto tracejado */}
          <div className="pointer-events-none absolute inset-3">
            <svg
              width="100%"
              height="100%"
              fill="none"
              className="overflow-visible"
            >
              <defs>
                <mask
                  id={maskId}
                  maskUnits="userSpaceOnUse"
                  x="-10"
                  y="-10"
                  width="2000"
                  height="2000"
                >
                  <motion.rect
                    variants={stitch}
                    width="100%"
                    height="100%"
                    rx="6"
                    stroke="white"
                    strokeWidth="6"
                    fill="none"
                  />
                </mask>
              </defs>
              <rect
                width="100%"
                height="100%"
                rx="6"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                mask={`url(#${maskId})`}
                className="stroke-accent-primary"
              />
            </svg>
          </div>

          <span className="absolute left-5 top-4 z-4 font-serif text-xl text-text-primary">
            {piece.number}
          </span>

          <button
            type="button"
            aria-label={`Ver detalhes de ${piece.title}`}
            onClick={(event) => {
              event.stopPropagation();
              onOpen(piece);
            }}
            className="absolute bottom-4 right-4 z-4 grid size-11 place-items-center rounded-full bg-bg-primary text-text-primary"
          >
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </button>
        </motion.div>

        <div className="flex flex-1 flex-col px-5 pb-4 pt-5">
          <div className="relative z-4">
            <p className="text-xs font-medium uppercase tracking-label text-text-muted">
              {piece.eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-3xl leading-tight">
              {piece.title}
            </h3>
            <p className="mt-3 inline-block rounded border border-dashed border-accent-primary/50 px-3 py-1.5 text-xs text-text-muted">
              {piece.yarn}
            </p>
            <p className="mt-3 text-xs text-text-muted">
              • Sob encomenda, prazo combinado pelo WhatsApp
            </p>
          </div>

          <div className="mt-auto flex items-center justify-between pt-4">
            <a
              href={buildWhatsAppUrl(piece)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="relative z-4 flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-dark"
            >
              Quero uma assim <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <ThreadKnot className="relative z-4 text-accent-primary" />
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
