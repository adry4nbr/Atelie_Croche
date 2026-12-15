"use client";

import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useScroll } from "motion/react";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { YarnPath } from "@/components/motion/YarnPath";
import { CraftDetail } from "@/components/sections/CraftDetail";
import { FinalCTA, Footer } from "@/components/sections/FinalCTA";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { FEATURED_ID, catalog, type Piece } from "@/data/catalog";

// Carrega a gaveta sob demanda apenas quando o usuário interage com alguma peça
const PieceDrawer = dynamic(
  () => import("@/components/ui/PieceDrawer").then((mod) => mod.PieceDrawer),
  { ssr: false },
);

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
  const triggerRef = useRef<HTMLElement | null>(null);
  const openPiece = useCallback((piece: Piece) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setSelected(piece);
    setDrawerOpen(true);
  }, []);
  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    // Aguarda o próximo frame para o atributo inert do fundo já ter sido removido
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const featured =
    catalog.find((piece) => piece.id === FEATURED_ID) ?? catalog[0];
  const showcasePieces = catalog.filter((piece) => piece.id !== featured.id);

  return (
    <MotionProvider>
      <div inert={drawerOpen}>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-accent-dark focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Pular para o conteúdo
        </a>

        <Header />
        <main
          id="conteudo"
          ref={containerRef}
          className="relative isolate overflow-x-clip bg-bg-primary text-text-primary"
        >
          <YarnPath
            containerRef={containerRef}
            targetRef={ctaRef}
            progress={scrollYProgress}
          />

          <Hero piece={featured} onOpen={openPiece} />
          <Showcase pieces={showcasePieces} onOpen={openPiece} />
          <CraftDetail />
          <FinalCTA buttonRef={ctaRef} />
        </main>

        <Footer />
        <WhatsAppFab />
      </div>

      {selected && (
        <PieceDrawer piece={selected} open={drawerOpen} onClose={closeDrawer} />
      )}
    </MotionProvider>
  );
}
