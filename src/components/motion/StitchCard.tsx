"use client";

import { useId } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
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

  return (
    // Surgida de baixo para cima, separada do toque para as animações não brigarem
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 64 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ y: SPRING_CONFIG.reveal, opacity: { duration: 0.6 } }}
    >
      <motion.article
        variants={card}
        initial="rest"
        whileHover="stretch"
        whileTap={["tap", "stretch"]}
        onClick={() => onOpen(piece)}
        className="cursor-pointer overflow-hidden rounded-2xl bg-bg-surface"
      >
        {/* O whileInView fica aqui: elementos dentro de <mask> não são observáveis */}
        <motion.div
          initial={reduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative aspect-4/5"
        >
          <Image
            src={piece.image.src}
            alt={piece.image.alt}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-contain p-10 drop-shadow-piece"
          />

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
                    rx="10"
                    stroke="white"
                    strokeWidth="6"
                    fill="none"
                  />
                </mask>
              </defs>
              <rect
                width="100%"
                height="100%"
                rx="10"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                mask={`url(#${maskId})`}
                className="stroke-accent-primary"
              />
            </svg>
          </div>

          <span className="absolute left-6 top-5 z-4 font-serif text-xl text-text-primary">
            {piece.number}
          </span>

          <button
            type="button"
            aria-label={`Ver detalhes de ${piece.title}`}
            onClick={(event) => {
              event.stopPropagation();
              onOpen(piece);
            }}
            className="absolute bottom-5 right-5 z-4 grid size-11 place-items-center rounded-full bg-bg-primary text-text-primary"
          >
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </button>
        </motion.div>

        <div className="px-5 pb-4 pt-5">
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

          <div className="mt-4 flex items-center justify-between">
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
