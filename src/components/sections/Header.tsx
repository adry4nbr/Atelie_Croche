"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
          className="fixed inset-0 -z-10"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#"
          className="flex items-center gap-3"
          aria-label="alcir arte.crochê, voltar ao topo"
        >
          <ThreadKnot className="h-4 w-10 text-accent-primary" />
          <span className="font-serif text-2xl leading-none">
            alcir arte<span className="text-accent-primary">.</span>crochê
          </span>
        </a>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-full text-text-primary"
        >
          {open ? (
            <X size={22} strokeWidth={1.5} />
          ) : (
            <Menu size={22} strokeWidth={1.5} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-principal"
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
            className="absolute right-6 top-full w-60 origin-top-right rounded-2xl border border-line bg-bg-primary p-2"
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
                  className="text-accent-primary"
                />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
