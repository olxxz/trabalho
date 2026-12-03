"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const TEXT =
  "Cada obra começa muito antes da primeira estaca. Começa no *orçamento* que não muda no meio do caminho, no *cronograma* que a equipe consegue cumprir e no *canteiro* que o vizinho nem percebe.";

function Word({
  word,
  progress,
  range,
  accent,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.25em] inline-block ${accent ? "text-accent" : ""}`}
    >
      {word}
    </motion.span>
  );
}

// Words light up one by one as the paragraph crosses the viewport.
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = TEXT.split(" ");

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-28 md:px-8 md:py-44">
      <p
        ref={ref}
        className="max-w-[24ch] text-[2rem] font-medium leading-[1.18] tracking-[-0.02em] md:ml-[16vw] md:text-5xl lg:text-[3.6rem]"
      >
        {words.map((raw, i) => {
          const accent = raw.startsWith("*");
          const word = raw.replace(/\*/g, "");
          if (reduce)
            return (
              <span key={i} className={`mr-[0.25em] inline-block ${accent ? "text-accent" : ""}`}>
                {word}
              </span>
            );
          const start = i / words.length;
          return (
            <Word
              key={i}
              word={word}
              accent={accent}
              progress={scrollYProgress}
              range={[start, start + 1 / words.length]}
            />
          );
        })}
      </p>
    </section>
  );
}
