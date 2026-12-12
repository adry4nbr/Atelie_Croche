"use client";

import { motion, useReducedMotion } from "motion/react";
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
    <section id="pecas" data-yarn="right" className="scroll-mt-16 pb-24 pt-8">
      <div className="mx-auto max-w-5xl px-6">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ y: SPRING_CONFIG.reveal, opacity: { duration: 0.6 } }}
          className="relative z-4"
        >
          <p className="text-xs font-medium uppercase tracking-label text-text-muted">
            Pequenas coisas. Muito significado.
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            Uma trama,{" "}
            <em className="text-accent-primary">infinitas formas.</em>
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted md:max-w-sm">
            Peças feitas à mão, uma de cada vez, para a mesa e para a casa.
          </p>
        </motion.header>

        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {pieces.map((piece) => (
            <StitchCard key={piece.id} piece={piece} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
