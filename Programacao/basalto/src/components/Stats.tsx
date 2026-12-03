"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { STATS } from "@/lib/content";

function Counter({
  value,
  decimals,
  suffix,
}: {
  value: number;
  decimals: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? value : 0);
  const text = useTransform(
    mv,
    (v) =>
      v.toLocaleString("pt-BR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }) + suffix,
  );

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(mv, value, { duration: 2, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, reduce, mv, value]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

export function Stats() {
  const reduce = useReducedMotion();
  return (
    <section className="mx-auto max-w-[1400px] px-4 pb-28 md:px-8 md:pb-40">
      {/* mock data: fictional company */}
      <dl className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line pt-10 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-x-10">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col-reverse gap-3"
          >
            <dt className="max-w-[18ch] text-[15px] text-muted">{s.label}</dt>
            <dd
              className={`font-wide font-bold tracking-[-0.04em] tabular-nums ${
                i === 0 ? "text-6xl md:text-8xl" : "text-4xl md:text-5xl"
              }`}
            >
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
