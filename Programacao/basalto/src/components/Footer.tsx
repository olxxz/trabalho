"use client";

import { motion, useReducedMotion } from "motion/react";
import { Logo } from "./Logo";

const WORD = "BASALTO";

export function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-10 px-4 pt-16 md:grid-cols-4 md:px-8">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-[28ch] text-[15px] leading-relaxed text-muted">
            Construtora e incorporadora com engenharia própria.
          </p>
        </div>
        <div className="text-[15px]">
          <p className="font-semibold">Navegação</p>
          <ul className="mt-4 space-y-2 text-muted">
            <li><a href="#obras" className="hover:text-ink">Obras</a></li>
            <li><a href="#processo" className="hover:text-ink">Processo</a></li>
            <li><a href="#servicos" className="hover:text-ink">Serviços</a></li>
            <li><a href="#contato" className="hover:text-ink">Contato</a></li>
          </ul>
        </div>
        <div className="text-[15px]">
          <p className="font-semibold">Escritório</p>
          <address className="mt-4 not-italic leading-relaxed text-muted">
            Av. do Contorno, 6594
            <br />
            Belo Horizonte, MG
          </address>
        </div>
        <div className="text-[15px]">
          <p className="font-semibold">Redes</p>
          <ul className="mt-4 space-y-2 text-muted">
            <li><a href="#" className="hover:text-ink">Instagram</a></li>
            <li><a href="#" className="hover:text-ink">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <motion.p
        aria-hidden
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.06 }}
        className="mx-auto mt-16 flex max-w-[1400px] justify-between overflow-hidden px-4 font-wide text-[15vw] font-bold leading-[0.8] tracking-[-0.05em] md:px-8 lg:text-[14rem]"
      >
        {WORD.split("").map((ch, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { y: "100%" },
              show: { y: "0%", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
            }}
            className="inline-block"
          >
            {ch}
          </motion.span>
        ))}
      </motion.p>

      <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-4 border-t border-line px-4 py-6 text-[13px] text-muted md:px-8">
        <p>© 2026 Basalto Construtora. Empresa fictícia.</p>
        <p>CREA-MG 000000 (demonstração)</p>
      </div>
    </footer>
  );
}
