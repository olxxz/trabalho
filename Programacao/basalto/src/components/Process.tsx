"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { STEPS } from "@/lib/content";

function StackCard({
  step,
  index,
  total,
  progress,
  reduce,
}: {
  step: (typeof STEPS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  // Earlier cards shrink and dim as later cards slide over them.
  const targetScale = 1 - (total - index - 1) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - index - 1) * 0.12]);
  const imgScale = useTransform(progress, [index / total, (index + 1) / total], [1.15, 1]);

  return (
    <div
      className="sticky flex h-[100dvh] items-start justify-center"
      style={{ top: 0, paddingTop: `calc(13vh + ${index * 26}px)` }}
    >
      <motion.article
        style={reduce ? undefined : { scale }}
        className="relative grid h-[72vh] w-full origin-top grid-cols-1 overflow-hidden border border-line bg-surface md:grid-cols-[1fr_1.15fr]"
      >
        <div className="flex flex-col justify-end p-7 md:p-12">
          <div>
            <h3 className="font-wide text-3xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">
              {step.title}
            </h3>
            <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-muted md:text-lg">
              {step.body}
            </p>
          </div>
        </div>
        <div className="relative hidden overflow-hidden md:block">
          <motion.div style={reduce ? undefined : { scale: imgScale }} className="absolute inset-0">
            <Image
              src={step.image}
              alt=""
              fill
              sizes="55vw"
              className="object-cover"
            />
          </motion.div>
        </div>
        {!reduce && (
          <motion.div
            aria-hidden
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 bg-bg"
          />
        )}
      </motion.article>
    </div>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="processo" className="mx-auto max-w-[1400px] px-4 pt-28 md:px-8 md:pt-40">
      <h2 className="max-w-[16ch] font-wide text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-6xl">
        Como uma obra nossa acontece.
      </h2>
      <div ref={ref} className="relative">
        {STEPS.map((step, i) => (
          <StackCard
            key={step.title}
            step={step}
            index={i}
            total={STEPS.length}
            progress={scrollYProgress}
            reduce={reduce}
          />
        ))}
      </div>
    </section>
  );
}
