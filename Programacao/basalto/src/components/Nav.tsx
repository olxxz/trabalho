"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#obras", label: "Obras" },
  { href: "#processo", label: "Processo" },
  { href: "#servicos", label: "Serviços" },
];

export function Nav() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(!reduce && y > prev && y > 200);
    setSolid(y > 24);
  });

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-accent"
      />
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          solid
            ? "border-b border-line bg-bg/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-4 md:px-8">
          <a href="#topo" aria-label="Basalto, voltar ao início">
            <Logo />
          </a>
          <div className="flex items-center gap-8">
            <ul className="hidden items-center gap-8 text-[15px] md:flex">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group relative py-1 text-ink/80 transition-colors hover:text-ink"
                  >
                    {l.label}
                    <span className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contato"
              className="inline-flex h-10 items-center whitespace-nowrap bg-ink px-4 text-[14px] font-medium text-bg transition-transform active:scale-[0.98]"
            >
              Solicitar orçamento
            </a>
          </div>
        </nav>
      </motion.header>
    </>
  );
}
