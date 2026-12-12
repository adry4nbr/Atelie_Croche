"use client";

// Fio, Header, Hero e Vitrine são reais. A seção de detalhe e o CTA final ainda são provisórios.
import { useRef } from "react";
import { useScroll } from "motion/react";
import { YarnPath } from "@/components/motion/YarnPath";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { FEATURED_ID, catalog, type Piece } from "@/data/catalog";

export default function Page() {
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const featured =
    catalog.find((piece) => piece.id === FEATURED_ID) ?? catalog[0];
  // TODO: abrir o PieceDrawer
  const openPiece = (piece: Piece) => console.log("abrir", piece.id);

  return (
    <>
      <Header />
      <main
        ref={containerRef}
        className="relative isolate overflow-x-clip bg-bg-primary text-text-primary"
      >
        <YarnPath
          containerRef={containerRef}
          targetRef={buttonRef}
          progress={scrollYProgress}
        />

        <Hero piece={featured} onOpen={openPiece} />
        <Showcase pieces={catalog} onOpen={openPiece} />

        <section
          id="fazer-a-mao"
          data-yarn="left"
          className="bg-bg-surface px-6 py-24"
        >
          <div className="flex h-svh items-center justify-center rounded-2xl border border-line">
            <h2 className="relative z-4 font-serif text-4xl">
              O detalhe do ponto.
            </h2>
          </div>
        </section>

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
    </>
  );
}
