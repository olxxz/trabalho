"use client";

import { motion, useReducedMotion } from "motion/react";

const QUOTE =
  "Entregaram nossa sede 23 dias antes do prazo, sem nenhum aditivo. Na construção civil, isso é raro.";

export function Testimonial() {
  const reduce = useReducedMotion();
  const words = QUOTE.split(" ");

  return (
    <section className="border-y border-line bg-surface">
      <div className="mx-auto max-w-[1400px] px-4 py-24 md:px-8 md:py-36">
        <motion.blockquote
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ staggerChildren: 0.035 }}
          className="mx-auto max-w-[34ch] text-center text-3xl font-medium leading-[1.2] tracking-[-0.02em] md:text-5xl"
        >
          <span aria-hidden className="text-accent">“</span>
          {words.map((w, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
                show: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="inline-block"
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          ))}
          <span aria-hidden className="text-accent">”</span>
        </motion.blockquote>
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 text-center text-[15px] text-muted"
        >
          <span className="font-semibold text-ink">Helena Brandão Ferraz</span>
          <br />
          Diretora de operações, Grupo Ferraz
        </motion.p>
      </div>
    </section>
  );
}
