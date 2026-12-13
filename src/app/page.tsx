"use client";

import { useCallback, useRef, useState } from "react";
import { useScroll } from "motion/react";
import { YarnPath } from "@/components/motion/YarnPath";
import { CraftDetail } from "@/components/sections/CraftDetail";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { PieceDrawer } from "@/components/ui/PieceDrawer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { FEATURED_ID, catalog, type Piece } from "@/data/catalog";

export default function Page() {
  const containerRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // A gaveta guarda a última peça mesmo fechada, para o conteúdo não sumir durante a animação
  const [selected, setSelected] = useState<Piece | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const openPiece = useCallback((piece: Piece) => {
    setSelected(piece);
    setDrawerOpen(true);
  }, []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const featured =
    catalog.find((piece) => piece.id === FEATURED_ID) ?? catalog[0];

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

      <PieceDrawer piece={selected} open={drawerOpen} onClose={closeDrawer} />
      <WhatsAppFab />
    </>
  );
}
