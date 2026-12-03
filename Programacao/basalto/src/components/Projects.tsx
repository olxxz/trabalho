"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { PROJECTS } from "@/lib/content";
import { useMediaQuery } from "./useMediaQuery";

function Intro() {
  return (
    <div className="flex w-[82vw] shrink-0 flex-col justify-end pr-6 md:w-[40vw] md:pr-14">
      <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.2em] text-accent">
        Obras recentes
      </p>
      <h2 className="font-wide text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-6xl">
        Seis entregas dos últimos quatro anos.
      </h2>
      <p className="mt-6 max-w-[38ch] text-base leading-relaxed text-muted">
        De casas de 600 m² a torres corporativas, a mesma equipe de engenharia
        conduz cada etapa.
      </p>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  return (
    <article className="group w-[82vw] shrink-0 snap-start md:w-[38vw] lg:w-[30vw]">
      <div
        className={`relative overflow-hidden bg-surface ${
          index % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/4.4] md:mt-16"
        }`}
      >
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 38vw, 82vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-1 text-[15px] text-muted">
            {project.type}, {project.place}, {project.year}
          </p>
        </div>
        <ArrowUpRight
          size={22}
          className="mt-1 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>
    </article>
  );
}

// Vertical scroll drives a horizontal pan while the section is pinned.
export function Projects() {
  const reduce = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 768px)");
  const pinned = desktop && !reduce;

  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const dist = useMotionValue(0);

  useLayoutEffect(() => {
    if (!pinned || !track.current) return;
    const measure = () => {
      const d = Math.max(0, track.current!.scrollWidth - window.innerWidth);
      setDistance(d);
      dist.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned, dist]);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const x = useTransform(() => -scrollYProgress.get() * dist.get());
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  if (!pinned) {
    return (
      <section id="obras" ref={section} className="relative py-20">
        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 [scrollbar-width:none]">
          <Intro />
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="obras"
      ref={section}
      className="relative"
      style={{ height: `calc(100dvh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex items-start gap-8 pl-8 pr-[8vw] will-change-transform lg:gap-10 lg:pl-[max(2rem,calc((100vw-1400px)/2+2rem))]"
        >
          <Intro />
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </motion.div>
        <div className="mx-auto mt-12 w-full max-w-[1400px] px-8">
          <div className="h-px w-full bg-line">
            <motion.div
              style={{ scaleX: bar }}
              className="h-px origin-left bg-ink"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
