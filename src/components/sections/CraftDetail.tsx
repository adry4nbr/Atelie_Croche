"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Fingerprint, Leaf, Ruler } from "lucide-react";
import { SPRING_CONFIG } from "@/components/motion/config";
import { KNOT_PATH } from "@/components/motion/ThreadKnot";

const PILLARS = [
  {
    number: "01",
    title: "Fios selecionados",
    text: "Textura, qualidade e conforto. Escolhemos cada fio com o mesmo cuidado com que criamos.",
    Icon: Leaf,
  },
  {
    number: "02",
    title: "Sob medida",
    text: "Sua cor, seu tamanho, seu jeito. A gente conversa e faz uma peça que tem tudo a ver com você.",
    Icon: Ruler,
  },
  {
    number: "03",
    title: "Peça única",
    text: "Mãos, não máquinas. Pequenas singularidades que fazem da sua peça uma história só sua.",
    Icon: Fingerprint,
  },
] as const;

const appear = { y: SPRING_CONFIG.reveal, opacity: { duration: 0.6 } };

const group: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: appear },
};

// A linha divisória se desenha da esquerda para a direita
const rule: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease: "easeOut" } },
};

const knotDraw: Variants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: { duration: 1.4, delay: 0.3, ease: "easeInOut" },
  },
};

export function CraftDetail() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";

  return (
    // Fundo na própria <section> (sem position); o fio passa por cima e o texto usa z-4
    <section
      id="fazer-a-mao"
      data-yarn="left"
      className="flex min-h-svh scroll-mt-16 items-center bg-bg-surface py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:grid md:grid-cols-2 md:gap-16 md:px-10">
        <motion.div
          variants={group}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="relative z-4"
        >
          <motion.p
            variants={rise}
            className="text-xs font-medium uppercase tracking-label text-text-muted"
          >
            O fazer à mão
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-4 flex items-center justify-between gap-4 md:flex-col md:items-start md:justify-start md:gap-6"
          >
            <h2 className="font-serif text-display md:text-6xl md:leading-tight">
              O detalhe
              <br />
              do <em className="text-accent-primary">ponto.</em>
            </h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 48 20"
              fill="none"
              strokeWidth="1.2"
              strokeLinecap="round"
              className="h-8 w-20 shrink-0 stroke-accent-primary"
            >
              <motion.path d={KNOT_PATH} variants={knotDraw} />
            </svg>
          </motion.div>

          <motion.p
            variants={rise}
            className="mt-4 max-w-sm leading-relaxed text-text-muted"
          >
            Antes de ser uma peça, é uma escolha. De fio, de cuidado, de fazer
            diferente.
          </motion.p>
        </motion.div>

        <motion.ul
          variants={group}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative z-4 mt-10 md:mt-0"
        >
          {PILLARS.map(({ number, title, text, Icon }, index) => (
            <motion.li key={title} variants={rise}>
              {/* Linha só entre os itens, como no protótipo */}
              {index > 0 && (
                <motion.span
                  variants={rule}
                  className="block h-px origin-left bg-accent-primary/30"
                />
              )}
              <div className="flex items-start gap-4 py-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-accent-primary/30 text-accent-primary">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <div className="flex-1">
                  <h3 className="font-serif text-3xl leading-tight">{title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-muted">
                    {text}
                  </p>
                </div>
                <span className="font-serif text-sm text-text-muted">
                  {number}
                </span>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
