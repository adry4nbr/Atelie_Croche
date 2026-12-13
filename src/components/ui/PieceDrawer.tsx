"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  m,
  useDragControls,
  type PanInfo,
} from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { SPRING_CONFIG } from "@/components/motion/config";
import { buildWhatsAppUrl, formatPrice, type Piece } from "@/data/catalog";

/** Quanto arrastar (px) ou com que velocidade (px/s) para a gaveta fechar */
const CLOSE_OFFSET = 120;
const CLOSE_VELOCITY = 600;

interface PieceDrawerProps {
  /** Última peça escolhida; continua definida enquanto a gaveta fecha */
  piece: Piece | null;
  open: boolean;
  /** Use useCallback: uma função nova a cada render reinicia o foco e o bloqueio de rolagem */
  onClose: () => void;
}

export function PieceDrawer({ piece, open, onClose }: PieceDrawerProps) {
  const dragControls = useDragControls();
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();

  // Esc fecha, Tab fica preso na gaveta, página não rola e foco volta ao fechar
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusables = () => {
      const dialog = dialogRef.current;
      if (!dialog) return [];
      return Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = getFocusables();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      // Aguarda o próximo frame para o atributo inert do fundo já ter sido removido
      requestAnimationFrame(() => lastFocus.current?.focus());
    };
  }, [open, onClose]);

  const handleDragEnd = (_: PointerEvent, info: PanInfo) => {
    if (info.offset.y > CLOSE_OFFSET || info.velocity.y > CLOSE_VELOCITY)
      onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-text-primary/50"
        />
      )}

      {open && piece && (
        <m.div
          ref={dialogRef}
          key="sheet"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          initial={{ y: "100%" }}
          animate={{ y: 0, transition: SPRING_CONFIG.sheet }}
          exit={{ y: "100%", transition: { duration: 0.3, ease: "easeIn" } }}
          drag="y"
          dragControls={dragControls}
          dragListener={false}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.5 }}
          onDragEnd={handleDragEnd}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-9/10 w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-bg-primary"
        >
          {/* Arraste por aqui para fechar (o conteúdo abaixo continua rolando normalmente) */}
          <div
            onPointerDown={(event) => dragControls.start(event)}
            className="relative flex shrink-0 cursor-grab touch-none justify-center pb-3 pt-3 active:cursor-grabbing"
          >
            <span className="h-1 w-10 rounded-full bg-text-muted/40" />
            <button
              type="button"
              autoFocus
              aria-label="Fechar"
              onClick={onClose}
              onPointerDown={(event) => event.stopPropagation()}
              className="absolute right-3 top-1 grid size-11 place-items-center rounded-full text-text-primary"
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6">
            {/* Foto ampliada sobre o retalho bege, como nos cards */}
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-bg-patch">
              <div className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-accent-primary/60" />
              <span className="absolute left-5 top-4 font-serif text-xl">
                {piece.number}
              </span>

              <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
                <div className="h-3 w-1/2 rounded-full bg-accent-dark/40 blur-lg" />
              </div>

              <Image
                src={piece.image.src}
                alt={piece.image.alt}
                fill
                sizes="(min-width: 512px) 480px, 100vw"
                className="object-contain px-8 pb-12 pt-8"
              />
            </div>

            <p className="mt-6 text-xs font-medium uppercase tracking-label text-text-muted">
              {piece.eyebrow}
            </p>
            <h2 id={titleId} className="mt-2 font-serif text-3xl leading-tight">
              {piece.title}
            </h2>

            {piece.priceFrom !== undefined && (
              <p className="mt-2 text-sm text-text-muted">
                A partir de{" "}
                <span className="font-semibold text-text-primary">
                  {formatPrice(piece.priceFrom)}
                </span>
              </p>
            )}

            <p className="mt-4 inline-block rounded border border-dashed border-accent-primary/50 px-3 py-1.5 text-xs text-text-muted">
              {piece.yarn}
            </p>

            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-xs font-medium uppercase tracking-label text-text-muted">
                  Sobre a trama
                </dt>
                <dd className="mt-1 text-sm leading-relaxed">
                  {piece.description}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-label text-text-muted">
                  Medidas aproximadas
                </dt>
                <dd className="mt-1 text-sm leading-relaxed">
                  {piece.dimensions}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase tracking-label text-text-muted">
                  Cores da peça
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {piece.colors.map((color) => (
                    <span
                      key={color}
                      className="rounded-full border border-dashed border-accent-primary/50 px-3 py-1 text-xs"
                    >
                      {color}
                    </span>
                  ))}
                </dd>
                <dd className="mt-2 text-xs text-text-muted">
                  As cores finais a gente combina pelo WhatsApp.
                </dd>
              </div>
            </dl>
          </div>

          <div
            className="shrink-0 border-t border-line px-5 pt-4"
            style={{
              paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
            }}
          >
            <a
              href={buildWhatsAppUrl(piece)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-accent-dark text-sm font-semibold text-white transition-colors hover:bg-accent-dark/90"
            >
              Pedir esta peça no WhatsApp{" "}
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
