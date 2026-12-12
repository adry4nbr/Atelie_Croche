"use client";

// PÁGINA TEMPORÁRIA: só para validar o fio. Será substituída pelas seções.
import { useRef } from "react";
import { useScroll } from "motion/react";
import { YarnPath } from "@/components/motion/YarnPath";
import { Showcase } from "@/components/sections/Showcase";
import { catalog } from "@/data/catalog";

const BLOCKS = [
  { label: "Hero", side: "left", bg: "" },
  { label: "O detalhe do ponto.", side: "left", bg: "bg-bg-surface" },
] as const;

// O fio (z-3) passa sobre as caixas; textos e botões em z-4
function renderBlock(block: (typeof BLOCKS)[number]) {
  return (
    <section
      key={block.label}
      data-yarn={block.side}
      className={`px-6 py-24 ${block.bg}`}
    >
      {/* caixa no lugar do conteúdo real */}
      <div className="flex h-svh items-center justify-center rounded-2xl border border-line bg-bg-surface">
        <h2 className="relative z-4 font-serif text-4xl">{block.label}</h2>
      </div>
    </section>
  );
}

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
      className="relative isolate overflow-x-clip bg-bg-primary text-text-primary"
    >
      <YarnPath
        containerRef={containerRef}
        targetRef={buttonRef}
        progress={scrollYProgress}
      />

      {BLOCKS.slice(0, 1).map(renderBlock)}

      {/* TODO: onOpen vai abrir o PieceDrawer */}
      <Showcase
        pieces={catalog}
        onOpen={(piece) => console.log("abrir", piece.id)}
      />

      {BLOCKS.slice(1).map(renderBlock)}

      <section
        data-yarn="right"
        className="flex min-h-svh items-center justify-center px-6 py-24"
      >
        <button
          ref={buttonRef}
          className="relative z-4 rounded-full bg-accent-primary px-8 py-4 text-white"
        >
          Conversar sobre minha peça
        </button>
      </section>
    </main>
  );
}
