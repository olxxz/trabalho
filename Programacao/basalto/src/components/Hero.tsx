"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDownRight, ArrowRight } from "@phosphor-icons/react";
import { IMAGES } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Image drifts slower than the page, headline lifts away.
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = [
    <>Construímos</>,
    <>
      o que <em className="font-semibold italic text-accent">fica.</em>
    </>,
  ];

  return (
    <section
      id="topo"
      ref={ref}
      className="relative mx-auto grid min-h-[100dvh] max-w-[1400px] grid-cols-1 gap-10 px-4 pt-24 pb-10 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-12"
    >
      <motion.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className="flex flex-col justify-end lg:col-span-7 lg:pb-6"
      >
        <h1 className="font-wide text-[13vw] font-bold leading-[1.02] tracking-[-0.04em] sm:text-7xl lg:text-[6.4rem]">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl"
        >
          Residencial, corporativo e industrial. Há 27 anos entregando obras no
          prazo combinado, com engenharia própria do projeto à chave.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#contato"
            className="group inline-flex h-14 items-center gap-3 whitespace-nowrap bg-accent px-7 text-base font-semibold text-accent-ink transition-transform active:scale-[0.98]"
          >
            Solicitar orçamento
            <ArrowRight
              size={18}
              weight="bold"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#obras"
            className="group inline-flex h-14 items-center gap-2 whitespace-nowrap border border-line px-7 text-base font-medium transition-colors hover:border-ink active:scale-[0.98]"
          >
            Ver obras
            <ArrowDownRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.3, delay: 0.1, ease: [0.77, 0, 0.18, 1] }}
        className="relative h-[58vh] overflow-hidden bg-surface lg:col-span-5 lg:h-auto lg:min-h-[calc(100dvh-9rem)]"
      >
        <motion.div
          style={reduce ? undefined : { y: imgY, scale: imgScale }}
          className="absolute inset-0"
        >
          <Image
            src={IMAGES.hero}
            alt="Edifício em construção com gruas e andaimes"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
