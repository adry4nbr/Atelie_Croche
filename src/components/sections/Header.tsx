"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import { SPRING_CONFIG } from "@/components/motion/config";
import { ThreadKnot } from "@/components/motion/ThreadKnot";
import { buildWhatsAppUrl } from "@/data/catalog";

const LINKS = [
  { label: "As peças", href: "#pecas", Icon: ArrowDownRight, external: false },
  {
    label: "O fazer à mão",
    href: "#fazer-a-mao",
    Icon: ArrowDownRight,
    external: false,
  },
  {
    label: "Vamos conversar",
    href: buildWhatsAppUrl(),
    Icon: ArrowUpRight,
    external: true,
  },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) =>
      event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    // z-5 fica acima do fio (z-3)
    <header className="fixed inset-x-0 top-0 z-5 bg-bg-primary/80 backdrop-blur-md">
      {open && (
        <div
          className="fixed inset-0 -z-10 md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-6 md:min-h-18 md:px-10">
        <a
          href="#"
          className="inline-flex min-h-11 items-center gap-3"
          aria-label="alcir arte.crochê, voltar ao topo"
        >
          <ThreadKnot className="h-4 w-10 text-accent-primary" />
          <span className="font-serif text-2xl leading-none">
            alcir arte<span className="text-accent-primary">.</span>crochê
          </span>
        </a>

        {/* Desktop: links direto na barra */}
        <nav
          aria-label="Principal"
          className="hidden items-center gap-10 md:flex"
        >
          <a
            href="#pecas"
            className="inline-flex min-h-11 items-center text-sm text-text-primary transition-colors hover:text-accent-dark"
          >
            As peças
          </a>
          <a
            href="#fazer-a-mao"
            className="inline-flex min-h-11 items-center text-sm text-text-primary transition-colors hover:text-accent-dark"
          >
            O fazer à mão
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-accent-primary px-5 text-sm text-accent-dark transition-colors hover:bg-accent-primary hover:text-white"
          >
            Vamos conversar{" "}
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-full text-text-primary md:hidden"
        >
          {open ? (
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="menu-principal"
            aria-label="Principal"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: SPRING_CONFIG.tap,
            }}
            exit={{
              opacity: 0,
              y: -8,
              scale: 0.96,
              transition: { duration: 0.15 },
            }}
            className="absolute right-6 top-full w-60 origin-top-right rounded-2xl border border-line bg-bg-primary p-2 md:hidden"
          >
            {LINKS.map(({ label, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex min-h-12 items-center justify-between rounded-xl px-4 text-sm text-text-primary transition-colors hover:bg-bg-surface"
              >
                {label}
                <Icon
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-accent-primary"
                />
              </a>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
