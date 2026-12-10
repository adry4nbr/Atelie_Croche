"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";
import { SPRING_CONFIG } from "./config";

/**
 * AJUSTE FINO DA CURVA
 * x: fração da largura (0 = borda esquerda, 1 = borda direita)
 * y: fração da distância entre o topo e o botão final (sempre crescente)
 */
const ANCHORS = [
  { x: -0.02, y: 0.03 }, // entra pela esquerda
  { x: 0.92, y: 0.18 }, // direita
  { x: 0.07, y: 0.38 }, // esquerda
  { x: 0.93, y: 0.56 }, // direita
  { x: 0.08, y: 0.74 }, // esquerda
  { x: 0.85, y: 0.88 }, // direita, e desce até o botão
] as const;

/** 0 = diagonais retas | 1 = "S" bem arredondado */
const CURVE_TENSION = 0.6;
/** No desktop o fio fica contido nesta coluna central */
const MAX_COLUMN = 1024;
/** Onde a agulha está na tela antes de rolar (fração da altura da janela) */
const INITIAL_REACH = 0.6;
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

function buildPath(points: Point[]): string {
  return points.slice(1).reduce((d, end, i) => {
    const start = points[i];
    const pull = (end.y - start.y) * CURVE_TENSION;
    return `${d} C ${start.x} ${start.y + pull}, ${end.x} ${end.y - pull}, ${end.x} ${end.y}`;
  }, `M ${points[0].x} ${points[0].y}`);
}

export function YarnPath({ containerRef, progress, targetRef }: YarnPathProps) {
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const samplesRef = useRef<{ length: number; y: number }[]>([]);
  const reduceMotion = useReducedMotion();

  const smooth = useSpring(progress, SPRING_CONFIG.thread);
  const drawn = useMotionValue(0);

  // Mede o container e o botão, e gera a curva em pixels reais (sem distorção)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const box = container.getBoundingClientRect();
      const target = targetRef?.current?.getBoundingClientRect();
      const column = Math.min(box.width, MAX_COLUMN);
      const offsetX = (box.width - column) / 2;
      const end: Point = target
        ? {
            x: target.left - box.left + target.width / 2,
            y: target.top - box.top,
          }
        : { x: box.width / 2, y: box.height - 120 };

      const points = ANCHORS.map((a) => ({
        x: offsetX + a.x * column,
        y: a.y * end.y,
      }));

      setGeometry({
        width: box.width,
        height: box.height,
        endY: end.y,
        d: buildPath([...points, end]),
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef, targetRef]);

  // Converte o scroll em comprimento de fio, mantendo a agulha sempre na tela
  const update = useCallback(
    (value: number) => {
      const path = pathRef.current;
      const samples = samplesRef.current;
      if (!path || !geometry || samples.length === 0) return;

      const total = samples[samples.length - 1].length;
      const startY = Math.min(
        window.innerHeight * INITIAL_REACH,
        geometry.endY,
      );
      const clamped = Math.min(Math.max(value, 0), 1);
      const targetY = startY + clamped * (geometry.endY - startY);

      let low = 0;
      let high = samples.length - 1;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (samples[mid].y < targetY) low = mid + 1;
        else high = mid;
      }
      const length = samples[low].length;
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
    [geometry, drawn],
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
      className="pointer-events-none absolute left-0 top-0 z-[1] overflow-hidden"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      fill="none"
    >
      <motion.path
        ref={pathRef}
        d={geometry.d}
        stroke="#B86B77"
        strokeWidth={1.5}
        strokeLinecap="round"
        style={reduceMotion ? undefined : { pathLength: drawn }}
      />
      {!reduceMotion && (
        // Agulha: o olho fica em (0,0), onde o fio termina
        <g ref={needleRef}>
          <path
            d="M -5 0 C -3 -3, 4 -2.5, 18 0 C 4 2.5, -3 3, -5 0 Z"
            fill="#8F4D57"
          />
          <ellipse cx="0" cy="0" rx="2.6" ry="0.9" fill="#FAF5F5" />
        </g>
      )}
    </svg>
  );
}
