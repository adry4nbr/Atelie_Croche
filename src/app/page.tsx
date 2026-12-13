"use client";

import { useRef } from "react";
import { useScroll } from "motion/react";
import { YarnPath } from "@/components/motion/YarnPath";
import { CraftDetail } from "@/components/sections/CraftDetail";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { FEATURED_ID, catalog, type Piece } from "@/data/catalog";

export default function Page() {
  const containerRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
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
          targetRef={ctaRef}
          progress={scrollYProgress}
        />

        <Hero piece={featured} onOpen={openPiece} />
        <Showcase pieces={catalog} onOpen={openPiece} />
        <CraftDetail />
        <FinalCTA buttonRef={ctaRef} />
      </main>
    </>
  );
}
