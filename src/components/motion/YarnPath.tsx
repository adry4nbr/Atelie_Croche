"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";
import { SPRING_CONFIG } from "./config";

/**
 * AJUSTE FINO (valores em px, pensados para 390px)
 * Cada <section data-yarn="left|right"> define o lado por onde o fio desce.
 * O fio fica em z-3, sobre fundos e fotos. Textos e botões em z-4.
 */
/** Distância do fio até a borda */
const EDGE = 14;
/** Largura das ondas na descida lateral */
const SWING = 25;
/** Altura de cada meia onda (menor = mais movimento) */
const HALF_WAVE = 130;
/** Quanto o cruzamento invade cada seção (fração da altura da janela) */
const REACH = 0.3;
/** 0 = diagonal reta | 1 = "S" bem arredondado */
const CURVE_TENSION = 0.55;
/** Altura do gancho final até o botão */
const HOOK = 150;
/** No desktop o fio fica contido nesta coluna central */
const MAX_COLUMN = 1024;
/** Altura da agulha na tela logo no começo da rolagem (fração da altura da janela) */
const READING_START = 0.35;
/** Quanto a pessoa rola (px) até o fio terminar de aparecer; antes disso ele fica escondido */
const FIRST_SCROLL = 120;
const SAMPLES = 500;

interface Point {
  x: number;
  y: number;
}

interface Geometry {
  width: number;
  height: number;
  endY: number;
  d: string;
}

interface YarnPathProps {
  /** Elemento relative que envolve a página inteira */
  containerRef: RefObject<HTMLElement | null>;
  /** scrollYProgress (0 a 1) desse mesmo container */
  progress: MotionValue<number>;
  /** Botão onde o fio termina */
  targetRef?: RefObject<HTMLElement | null>;
}

/** Liga os pontos com tangentes verticais: sem quinas em nenhuma emenda */
function curveTo(from: Point, to: Point): string {
  const pull = (to.y - from.y) * CURVE_TENSION;
  return ` C ${from.x} ${from.y + pull}, ${to.x} ${to.y - pull}, ${to.x} ${to.y}`;
}

/**
 * Posição do elemento dentro do container SEM contar transforms.
 * O getBoundingClientRect inclui animações (ex.: o botão ainda deslocado pela entrada),
 * o que fazia o fio terminar fora do lugar.
 */
function layoutBox(el: HTMLElement, container: HTMLElement) {
  let top = 0;
  let left = 0;
  let node: HTMLElement | null = el;
  while (node && node !== container) {
    top += node.offsetTop;
    left += node.offsetLeft;
    node = node.offsetParent as HTMLElement | null;
  }
  if (!node) {
    // O container não está na cadeia de offsetParent: usa a medida visual
    const box = container.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top - box.top,
      left: rect.left - box.left,
      width: rect.width,
      height: rect.height,
    };
  }
  return { top, left, width: el.offsetWidth, height: el.offsetHeight };
}

function buildPath(
  container: HTMLElement,
  target: HTMLElement | null,
): Geometry | null {
  const box = container.getBoundingClientRect();
  const sections = Array.from(
    container.querySelectorAll<HTMLElement>("[data-yarn]"),
  );
  if (sections.length === 0) return null;

  const column = Math.min(box.width, MAX_COLUMN);
  const left = (box.width - column) / 2 + EDGE;
  const right = box.width - left;
  const button = target ? layoutBox(target, container) : null;
  const endY = button ? button.top + button.height / 2 : box.height - HOOK;

  let d = "";
  let last: Point = { x: left, y: 0 };

  sections.forEach((section, i) => {
    const rect = section.getBoundingClientRect();
    const isLeft = section.dataset.yarn === "left";
    const isFirst = i === 0;
    const isLast = i === sections.length - 1;
    const x = isLeft ? left : right;
    const inward = isLeft ? 1 : -1;
    const top = rect.top - box.top;
    const reach = Math.min(window.innerHeight * REACH, rect.height * 0.38);

    let startY = top + (isFirst ? 80 : reach);
    let stopY = isLast ? endY - HOOK : top + rect.height - reach;
    // Seção final baixa: garante que o fio continue sempre descendo
    if (isLast) startY = Math.max(Math.min(startY, stopY), last.y + 120);
    stopY = Math.max(stopY, startY);

    const start: Point = { x, y: startY };
    d += isFirst ? `M ${start.x} ${start.y}` : curveTo(last, start);
    last = start;

    // Ondas: alterna entre a borda e o lado de dentro, terminando na borda
    const length = stopY - startY;
    if (length > 0) {
      // Trecho curto demais para uma onda inteira desce reto (evita o "bico")
      const steps = 2 * Math.round(length / (2 * HALF_WAVE));
      if (steps === 0) {
        const end: Point = { x, y: stopY };
        d += curveTo(last, end);
        last = end;
      }
      for (let step = 1; step <= steps; step++) {
        const point: Point = {
          x: step % 2 === 1 ? x + inward * SWING : x,
          y: startY + (length * step) / steps,
        };
        d += curveTo(last, point);
        last = point;
      }
    }

    if (isLast && button) {
      // Gancho que entra pela lateral do botão
      const edgeX = isLeft ? button.left : button.left + button.width;
      d += ` C ${last.x} ${last.y + (endY - last.y) * 0.7}, ${edgeX - inward * 36} ${endY}, ${edgeX} ${endY}`;
      last = { x: edgeX, y: endY };
    }
  });

  return { width: box.width, height: box.height, endY: last.y, d };
}

export function YarnPath({ containerRef, progress, targetRef }: YarnPathProps) {
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const samplesRef = useRef<{ length: number; y: number }[]>([]);
  const reduceMotion = useReducedMotion();

  const smooth = useSpring(progress, SPRING_CONFIG.thread);
  const drawn = useMotionValue(0);
  const visibility = useMotionValue(0);

  // Mede o container e o botão, e gera a curva em pixels reais (sem distorção)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frame = 0;
    const measure = () => {
      const next = buildPath(container, targetRef?.current ?? null);
      setGeometry((prev) => {
        if (
          prev &&
          next &&
          prev.width === next.width &&
          prev.height === next.height &&
          prev.endY === next.endY &&
          prev.d === next.d
        ) {
          return prev;
        }
        return next;
      });
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(container);
    window.addEventListener("resize", scheduleMeasure);
    container.addEventListener("load", scheduleMeasure, true);
    document.fonts?.ready.then(scheduleMeasure);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      container.removeEventListener("load", scheduleMeasure, true);
    };
  }, [containerRef, targetRef]);

  // Converte o scroll em comprimento de fio, mantendo a agulha sempre na tela
  const update = useCallback(
    (value: number) => {
      if (reduceMotion) return;
      const path = pathRef.current;
      const samples = samplesRef.current;
      if (!path || !geometry || samples.length === 0) return;

      const total = samples[samples.length - 1].length;
      const vh = window.innerHeight;
      const p = Math.min(Math.max(value, 0), 1);
      const scrollable = Math.max(geometry.height - vh, 0);

      // Posição da agulha na tela: começa em READING_START e termina na altura do botão
      const endOffset = Math.max(geometry.endY - scrollable, 0);
      const offset = vh * READING_START + (endOffset - vh * READING_START) * p;
      const follow = p * scrollable + offset;

      // Até a primeira rolada o fio e a agulha ficam escondidos; depois aparecem e acompanham a tela
      const reveal =
        scrollable > 0 ? Math.min((p * scrollable) / FIRST_SCROLL, 1) : 1;
      visibility.set(reveal);
      needleRef.current?.setAttribute("opacity", String(reveal));

      const pathStart = samples[0].y;
      const targetY = Math.min(
        pathStart + (follow - pathStart) * reveal,
        geometry.endY,
      );

      let low = 0;
      let high = samples.length - 1;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (samples[mid].y < targetY) low = mid + 1;
        else high = mid;
      }
      // Interpola entre duas amostras para a agulha deslizar sem degraus
      const next = samples[low];
      const prev = samples[Math.max(low - 1, 0)];
      const span = next.y - prev.y;
      const ratio =
        span > 0 ? Math.min(Math.max((targetY - prev.y) / span, 0), 1) : 1;
      const length = prev.length + (next.length - prev.length) * ratio;
      drawn.set(length / total);

      const tip = path.getPointAtLength(length);
      const back = path.getPointAtLength(Math.max(length - 4, 0));
      const angle =
        (Math.atan2(tip.y - back.y, tip.x - back.x) * 180) / Math.PI;
      needleRef.current?.setAttribute(
        "transform",
        `translate(${tip.x} ${tip.y}) rotate(${angle})`,
      );
    },
    [geometry, drawn, visibility, reduceMotion],
  );

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    samplesRef.current = Array.from({ length: SAMPLES + 1 }, (_, i) => {
      const length = (total * i) / SAMPLES;
      return { length, y: path.getPointAtLength(length).y };
    });
    update(smooth.get());
  }, [update, smooth]);

  useMotionValueEvent(smooth, "change", update);

  if (!geometry) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-3 overflow-hidden"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      fill="none"
    >
      <m.path
        ref={pathRef}
        d={geometry.d}
        className="stroke-accent-primary"
        strokeWidth={1.5}
        strokeLinecap="round"
        style={
          reduceMotion ? undefined : { pathLength: drawn, opacity: visibility }
        }
      />
      {!reduceMotion && (
        // Agulha: o olho fica em (0,0), onde o fio termina
        <g ref={needleRef}>
          <path
            d="M -5 0 C -3 -3, 4 -2.5, 18 0 C 4 2.5, -3 3, -5 0 Z"
            className="fill-accent-dark"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="2.6"
            ry="0.9"
            className="fill-bg-primary"
          />
        </g>
      )}
    </svg>
  );
}
