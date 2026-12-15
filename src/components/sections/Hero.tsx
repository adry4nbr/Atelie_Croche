"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  animate,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type PanInfo,
  type Variants,
} from "motion/react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Heart,
  Sparkles,
  Spool,
} from "lucide-react";
import { SPRING_CONFIG } from "@/components/motion/config";
import { useFloat } from "@/components/motion/useFloat";
import type { Piece } from "@/data/catalog";

const PILLARS = [
  { label: "Design autoral", Icon: Sparkles },
  { label: "Fios selecionados", Icon: Spool },
  { label: "Feito para você", Icon: Heart },
] as const;

/** Comprimento da cordinha em px: aumente para ela descer mais sobre a peça */
const THREAD_LENGTH = 150;

const entry = { y: SPRING_CONFIG.reveal, opacity: { duration: 0.6 } };

// Tudo entra um de cada vez, na ordem em que aparece no código
const group: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: entry },
};

// O painel entra e só depois o que está dentro dele (botão, frase, peça pendurada)
const panel: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...entry, staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

// 1) o fio se desenha de cima  2) a peça desce por ele  3) o pêndulo balança (ver useEffect)
const threadDraw: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const knotFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { delay: 0.5, duration: 0.2 } },
};

const descend: Variants = {
  hidden: { opacity: 0, y: -60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.35,
      y: SPRING_CONFIG.reveal,
      opacity: { delay: 0.35, duration: 0.5 },
    },
  },
};

const strip: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { ...entry, delay: 0.7 } },
};

function Actions() {
  return (
    <>
      <m.a
        variants={item}
        href="#pecas"
        whileTap={{ scale: 0.96 }}
        className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent-dark px-7 text-sm font-semibold text-white transition-colors hover:bg-accent-dark/90"
      >
        Encontre a sua peça{" "}
        <ArrowDownRight size={16} strokeWidth={1.5} aria-hidden="true" />
      </m.a>

      <m.p
        variants={item}
        className="mt-4 flex max-w-44 items-start gap-3 text-xs text-text-muted"
      >
        <span className="mt-2 h-px w-6 shrink-0 bg-accent-primary" />
        Feito à mão. Para durar. Para sentir.
      </m.p>
    </>
  );
}

interface HeroProps {
  /** Peça pendurada no Hero */
  piece: Piece;
  /** Abre a gaveta de detalhes da peça em destaque */
  onOpen: (piece: Piece) => void;
}

export function Hero({ piece, onOpen }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { startAngle, panToDeg, maxAngle } = SPRING_CONFIG.hang;

  // Parallax leve: a peça "atrasa" um pouco em relação à rolagem
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const float = useFloat(stageRef);

  // Pêndulo: o conjunto gira em torno do topo do painel, onde o fio está preso
  const angle = useMotionValue(reduceMotion ? 0 : startAngle);
  const swing = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (reduceMotion) return;
    swing.current = animate(angle, 0, {
      ...SPRING_CONFIG.pendulum,
      delay: 1.5,
    });
    return () => swing.current?.stop();
  }, [angle, reduceMotion]);

  const onPanStart = () => {
    swing.current?.stop();
  };

  const onPan = (_: PointerEvent, info: PanInfo) => {
    angle.set(
      Math.max(-maxAngle, Math.min(maxAngle, info.offset.x * panToDeg)),
    );
  };

  // Ao soltar, volta balançando com a velocidade do dedo
  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    swing.current = animate(angle, 0, {
      ...SPRING_CONFIG.pendulum,
      velocity: info.velocity.x * panToDeg,
    });
  };

  return (
    // O fio desce pela esquerda; textos e botões usam z-4 para ficar na frente dele
    <section ref={sectionRef} data-yarn="left" className="pb-8 pt-28 md:pt-18">
      <m.div
        variants={group}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
      >
        {/* Palco: no desktop o fundo bege ocupa a largura toda e o texto fica por cima */}
        <div className="relative md:flex md:min-h-160 md:items-center">
          <div className="absolute inset-0 hidden bg-radial from-bg-patch to-bg-sand md:block" />

          <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 md:grid-cols-2 md:px-10">
            <div className="relative z-4 md:py-16">
              <m.p
                variants={item}
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-label text-accent-dark"
              >
                <span className="size-1.5 rounded-full bg-accent-primary" />
                Peças exclusivas • Feito à mão
              </m.p>

              <m.h1
                variants={item}
                className="mt-6 font-serif text-5xl leading-tight md:text-7xl"
              >
                Pontos que contam{" "}
                <em className="text-accent-primary">histórias.</em>
              </m.h1>

              <m.p
                variants={item}
                className="mt-6 max-w-md text-base leading-relaxed text-pretty text-text-muted"
              >
                Fios que se transformam em afeto. Crochê autoral, feito com
                tempo e intenção, especialmente para você.
              </m.p>

              <div className="mt-8 hidden md:block">
                <Actions />
              </div>
            </div>

            {/* Celular: painel bege em largura total, com o botão por cima. Desktop: ocupa o palco inteiro */}
            <m.div
              ref={stageRef}
              variants={panel}
              className="relative -mx-6 aspect-7/10 overflow-hidden bg-radial from-bg-patch to-bg-sand md:absolute md:inset-0 md:mx-0 md:aspect-auto md:bg-none"
            >
              <div className="relative z-4 px-6 pt-6 md:hidden">
                <Actions />
              </div>

              {/* Conjunto pendurado: puxe de lado e solte para balançar */}
              <m.div
                onPanStart={reduceMotion ? undefined : onPanStart}
                onPan={reduceMotion ? undefined : onPan}
                onPanEnd={reduceMotion ? undefined : onPanEnd}
                style={{ rotate: angle, originX: 0.5, originY: 0 }}
                className="absolute bottom-20 left-14 right-0 top-0 touch-pan-y cursor-grab active:cursor-grabbing md:bottom-24 md:left-1/2"
              >
                <m.div
                  style={reduceMotion ? undefined : { y: parallaxY }}
                  className="absolute inset-0"
                >
                  {/* Sombra no chão */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
                    <m.div
                      animate={float.shadow}
                      transition={float.transition}
                      className="h-4 w-1/2 rounded-full bg-accent-dark blur-lg"
                    />
                  </div>

                  <m.div
                    animate={float.piece}
                    transition={float.transition}
                    className="absolute inset-0"
                  >
                    {/* Fio preso ao topo do painel, terminando num pequeno nó sobre a peça */}
                    <svg
                      aria-hidden="true"
                      viewBox={`0 0 12 ${THREAD_LENGTH}`}
                      height={THREAD_LENGTH}
                      fill="none"
                      className="pointer-events-none absolute -top-4 left-1/2 w-3 -translate-x-1/2 overflow-visible"
                    >
                      <m.path
                        variants={threadDraw}
                        d={`M 6 0 V ${THREAD_LENGTH - 6}`}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        className="stroke-accent-primary"
                      />
                      <m.circle
                        variants={knotFade}
                        cx="6"
                        cy={THREAD_LENGTH - 3}
                        r="3"
                        className="fill-accent-primary"
                      />
                    </svg>

                    <m.div variants={descend} className="absolute inset-0">
                      <div className="absolute inset-0 px-8 pb-6 pt-28">
                        <span className="relative block size-full">
                          <Image
                            src={piece.image.src}
                            alt={piece.image.alt}
                            fill
                            preload
                            fetchPriority="high"
                            draggable={false}
                            sizes="(min-width: 768px) 480px, calc(100vw - 7.5rem)"
                            className="object-contain"
                          />
                        </span>
                      </div>
                    </m.div>
                  </m.div>
                </m.div>
              </m.div>

              <m.div
                variants={item}
                className="absolute inset-x-6 bottom-6 z-4 flex items-end justify-between md:inset-x-10 md:bottom-8"
              >
                <a
                  href="#pecas"
                  aria-label="Ir para as peças"
                  className="grid size-11 place-items-center rounded-full border border-line bg-bg-primary/70 text-text-primary"
                >
                  <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpen(piece)}
                  className="inline-flex min-h-11 max-w-44 cursor-pointer flex-col items-end justify-center text-right"
                >
                  <span className="text-xs font-medium uppercase tracking-label text-text-muted">
                    Peça em destaque
                  </span>
                  <span className="mt-1 font-serif text-base leading-tight">
                    {piece.title}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-accent-dark underline underline-offset-4">
                    Ver detalhes
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </m.div>
            </m.div>
          </div>
        </div>

        {/* Faixa de pilares em largura total */}
        <m.ul
          variants={strip}
          className="relative z-4 grid grid-cols-3 gap-2 border-y border-accent-primary/30 px-6 py-4 md:flex md:justify-center md:gap-24 md:px-10"
        >
          {PILLARS.map(({ label, Icon }) => (
            <li
              key={label}
              className="flex flex-col items-center gap-1.5 text-center text-xs text-text-muted sm:flex-row sm:justify-center sm:gap-2"
            >
              <Icon
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-accent-primary"
              />
              {label}
            </li>
          ))}
        </m.ul>
      </m.div>
    </section>
  );
}
