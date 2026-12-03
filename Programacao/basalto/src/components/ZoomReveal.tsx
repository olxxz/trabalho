"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { IMAGES } from "@/lib/content";

// A small framed photo grows to fill the screen, then the headline lands on it.
export function ZoomReveal() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const clip = useTransform(
    scrollYProgress,
    [0, 0.65],
    ["inset(26% 30% 26% 30%)", "inset(0% 0% 0% 0%)"],
  );
  const imgScale = useTransform(scrollYProgress, [0, 0.65], [1.35, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.55, 0.85], [60, 0]);
  const scrim = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);

  if (reduce) {
    return (
      <section className="relative min-h-[100dvh] overflow-hidden">
        <Image src={IMAGES.zoom} alt="Casa contemporânea iluminada ao anoitecer" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[var(--scrim)]" />
        <Copy />
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image
              src={IMAGES.zoom}
              alt="Casa contemporânea iluminada ao anoitecer"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            style={{ opacity: scrim }}
            className="absolute inset-0 bg-gradient-to-t from-[var(--scrim)] via-[var(--scrim)]/40 to-transparent"
          />
        </motion.div>
        <motion.div style={{ opacity: textOpacity, y: textY }} className="absolute inset-0">
          <Copy />
        </motion.div>
      </div>
    </section>
  );
}

function Copy() {
  return (
    <div className="relative mx-auto flex h-full min-h-[100dvh] max-w-[1400px] flex-col justify-end px-4 pb-16 md:px-8 md:pb-24">
      <h2 className="max-w-[14ch] font-wide text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-[#f1f1ef] md:text-7xl lg:text-8xl">
        Do canteiro à chave na mão.
      </h2>
      <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-[#f1f1ef]/85">
        Um único contrato, um único responsável técnico e um cronograma que você
        acompanha em tempo real.
      </p>
    </div>
  );
}
