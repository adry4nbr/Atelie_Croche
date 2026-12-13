"use client";

import { motion, useReducedMotion } from "motion/react";
import { ThreadKnot } from "@/components/motion/ThreadKnot";
import { StitchCard } from "@/components/motion/StitchCard";
import { SPRING_CONFIG } from "@/components/motion/config";
import type { Piece } from "@/data/catalog";

interface ShowcaseProps {
  pieces: readonly Piece[];
  onOpen: (piece: Piece) => void;
}

export function Showcase({ pieces, onOpen }: ShowcaseProps) {
  const reduceMotion = useReducedMotion();

  return (
    // O fio desce por este lado e passa por cima do conteúdo, então o espaço entre seções é só de design
    <section id="pecas" data-yarn="right" className="scroll-mt-16 pb-24 pt-16">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ y: SPRING_CONFIG.reveal, opacity: { duration: 0.6 } }}
          className="relative z-4 md:flex md:items-end md:justify-between md:gap-10"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-label text-text-muted">
              Pequenas coisas. Muito significado.
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Uma trama,{" "}
              <em className="text-accent-primary">infinitas formas.</em>
            </h2>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted md:mt-0 md:max-w-64 md:text-right">
            Peças feitas à mão, uma de cada vez, para a mesa e para a casa.
          </p>
        </motion.header>

        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {pieces.map((piece) => (
            <StitchCard key={piece.id} piece={piece} onOpen={onOpen} />
          ))}
        </div>

        <p className="relative z-4 mt-14 flex items-center justify-center gap-3 text-center text-xs text-text-muted">
          <ThreadKnot className="h-4 w-10 shrink-0 text-accent-primary" />
          Nenhuma peça é igual à outra. E essa é a parte mais bonita.
        </p>
      </div>
    </section>
  );
}
