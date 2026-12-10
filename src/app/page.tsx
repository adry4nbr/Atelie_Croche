"use client";

// PÁGINA TEMPORÁRIA: só para validar o fio. Será substituída pelas seções.
import { useRef } from "react";
import { useScroll } from "motion/react";
import { YarnPath } from "@/components/motion/YarnPath";

const BLOCKS = ["Hero", "Vitrine", "Vitrine", "O detalhe do ponto."];

export default function Page() {
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main
      ref={containerRef}
      className="relative isolate overflow-x-clip bg-[#FAF5F5] text-[#221B1D]"
    >
      <YarnPath
        containerRef={containerRef}
        targetRef={buttonRef}
        progress={scrollYProgress}
      />

      {BLOCKS.map((label, i) => (
        // Fundo na <section> (sem position); conteúdo em relative z-[2]
        <section
          key={i}
          className={`flex h-[90svh] items-center justify-center ${i === 3 ? "bg-[#F2E6E6]" : ""}`}
        >
          <h2 className="relative z-2 font-serif text-4xl">{label}</h2>
        </section>
      ))}

      <section className="flex h-[80svh] items-center justify-center">
        <button
          ref={buttonRef}
          className="relative z-2 rounded-full bg-[#B86B77] px-8 py-4 text-white"
        >
          Encontre a sua peça
        </button>
      </section>
    </main>
  );
}
