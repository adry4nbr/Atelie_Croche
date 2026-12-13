"use client";

import type { RefObject } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SPRING_CONFIG } from "@/components/motion/config";
import { ThreadKnot } from "@/components/motion/ThreadKnot";
import { buildWhatsAppUrl } from "@/data/catalog";

const LINKEDIN_URL = "https://www.linkedin.com/in/adryan-galdino-262769276/";

const group: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { y: SPRING_CONFIG.reveal, opacity: { duration: 0.6 } },
  },
};

interface FinalCTAProps {
  /** O fio termina na lateral deste botão (passe o mesmo ref para o YarnPath) */
  buttonRef: RefObject<HTMLAnchorElement | null>;
}

export function FinalCTA({ buttonRef }: FinalCTAProps) {
  const reduceMotion = useReducedMotion();

  return (
    <>
      {/* O fio desce pela direita e termina enroscado no botão */}
      <section data-yarn="right" className="px-6 pb-16 pt-24 text-center">
        <motion.div
          variants={group}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="relative z-4 mx-auto max-w-md md:max-w-xl"
        >
          <motion.p
            variants={rise}
            className="text-xs font-medium uppercase tracking-label text-text-muted"
          >
            Vamos criar algo seu?
          </motion.p>

          <motion.h2
            variants={rise}
            className="mt-4 font-serif text-display md:text-6xl md:leading-tight"
          >
            A próxima história pode ser{" "}
            <em className="text-accent-primary">a sua.</em>
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-6 leading-relaxed text-text-muted"
          >
            Me conte o que você imagina. A gente encontra o fio e começa a
            tecer!
          </motion.p>

          <motion.div variants={rise} className="mt-10">
            {/* Laço de linha no canto do botão, como no protótipo */}
            <div className="relative inline-block">
              <motion.a
                ref={buttonRef}
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-14 items-center gap-3 rounded-xl bg-accent-primary px-8 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                <MessageCircle size={18} strokeWidth={1.5} />
                Conversar sobre minha peça
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </motion.a>
              <ThreadKnot className="pointer-events-none absolute -bottom-4 -right-3 w-10 -rotate-12 text-accent-primary" />
            </div>
          </motion.div>

          <motion.p variants={rise} className="mt-6 text-xs text-text-muted">
            Sem pressa. Sem compromisso. Com carinho.
          </motion.p>
        </motion.div>
      </section>

      {/* Centralizado, como a chamada acima; o © não repete a marca que já está logo em cima */}
      <footer className="relative z-4 mx-auto max-w-6xl px-6 pb-16 md:px-10">
        <div className="flex flex-col items-center gap-5 border-t border-line pt-10 text-center md:flex-row md:justify-between">
          <p className="font-serif text-3xl leading-none">
            alcir arte<span className="text-accent-primary">.</span>crochê
          </p>

          <p className="text-xs text-text-muted">
            © 2026 · Todos os direitos reservados
          </p>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Falar com o desenvolvedor no LinkedIn"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-accent-primary/40 px-5 text-xs text-text-muted transition-colors hover:bg-bg-surface"
          >
            Site desenvolvido por{" "}
            <span className="font-medium text-accent-dark">Adryan Galdino</span>
            <ArrowUpRight
              size={12}
              strokeWidth={1.5}
              className="text-accent-primary"
            />
          </a>
        </div>
      </footer>
    </>
  );
}
