"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  ArrowUpRight,
  Buildings,
  Factory,
  ChartLineUp,
} from "@phosphor-icons/react";
import { IMAGES } from "@/lib/content";

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

function Cell({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={item} className={`group relative overflow-hidden ${className}`}>
      {children}
    </motion.div>
  );
}

function PhotoCell({
  src,
  alt,
  title,
  body,
  className,
}: {
  src: string;
  alt: string;
  title: string;
  body: string;
  className: string;
}) {
  return (
    <Cell className={`min-h-[360px] bg-surface ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 60vw, 100vw"
        className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--scrim)] via-[var(--scrim)]/30 to-transparent" />
      <div className="relative flex h-full flex-col justify-end p-7 text-[#f1f1ef] md:p-10">
        <h3 className="font-wide text-3xl font-bold tracking-[-0.03em] md:text-4xl">{title}</h3>
        <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-[#f1f1ef]/85">{body}</p>
      </div>
    </Cell>
  );
}

export function Services() {
  const reduce = useReducedMotion();
  return (
    <section id="servicos" className="mx-auto max-w-[1400px] px-4 py-28 md:px-8 md:py-40">
      <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.2em] text-accent">
        O que fazemos
      </p>
      <h2 className="max-w-[18ch] font-wide text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-6xl">
        Cinco frentes, uma só engenharia.
      </h2>

      <motion.div
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ staggerChildren: 0.09 }}
        className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-6 md:grid-rows-[300px_300px_320px]"
      >
        <PhotoCell
          src={IMAGES.residencial}
          alt="Sala de estar ampla em residência de alto padrão"
          title="Residencial de alto padrão"
          body="Casas e apartamentos sob medida, com acabamento acompanhado peça por peça."
          className="md:col-span-4 md:row-span-2"
        />

        <Cell className="flex min-h-[260px] flex-col justify-between bg-accent p-7 text-accent-ink md:col-span-2">
          <Buildings size={40} weight="light" />
          <div>
            <h3 className="font-wide text-2xl font-bold tracking-[-0.02em]">Corporativo</h3>
            <p className="mt-2 text-[15px] leading-relaxed">
              Sedes, lajes corporativas e fit-out com a operação do cliente funcionando.
            </p>
          </div>
        </Cell>

        <Cell className="flex min-h-[260px] flex-col justify-between bg-surface p-7 md:col-span-2">
          <Factory size={40} weight="light" className="text-accent" />
          <div>
            <h3 className="font-wide text-2xl font-bold tracking-[-0.02em]">Industrial e logístico</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Galpões, centros de distribuição e plantas fabris em estrutura pré-moldada.
            </p>
          </div>
        </Cell>

        <PhotoCell
          src={IMAGES.retrofit}
          alt="Interior de edifício antigo em reforma estrutural"
          title="Retrofit"
          body="Prédios antigos com estrutura, instalações e fachada renovadas sem perder a história."
          className="md:col-span-3"
        />

        <Cell className="hatch flex min-h-[260px] flex-col justify-between border border-line bg-surface-2 p-7 md:col-span-3 md:p-10">
          <ChartLineUp size={40} weight="light" />
          <div className="flex items-end justify-between gap-6">
            <div>
              <h3 className="font-wide text-2xl font-bold tracking-[-0.02em] md:text-3xl">Incorporação</h3>
              <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-muted">
                Parceria com proprietários de terrenos, do estudo de mercado ao lançamento.
              </p>
            </div>
            <ArrowUpRight
              size={28}
              className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </div>
        </Cell>
      </motion.div>
    </section>
  );
}
