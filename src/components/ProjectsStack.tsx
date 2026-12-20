"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { projects, type Project } from "@/data/profile";

const n = projects.length;
// Scroll share for each card change; the extra half step holds the last card on screen.
const seg = 1 / (n - 1 + 0.5);

// Projects as a deck: each card stays pinned while the next one slides up over it,
// and the cards underneath shrink, tilt and dim as the deck grows.
export function ProjectsStack() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  if (reduce) {
    return (
      <section id="projects" className="scroll-mt-20 space-y-8 py-16 sm:py-20">
        <h2 className="text-sm font-semibold tracking-widest text-lime uppercase">Projects</h2>
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="projects"
      className="relative left-1/2 -mt-[7svh] -mb-[10svh] -ml-[50vw] w-screen sm:-mt-[9svh] sm:-mb-[50px]"
      style={{ height: `${(n - 1 + 0.5) * 100 + 100}vh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden pt-14">
        {/* Faint software-themed backdrop for this section */}
        <div aria-hidden className="bg-tech bg-codeglyphs" />
        {/* Lined up with the page content, like every other section header */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 sm:top-24">
          <p className="mx-auto max-w-5xl px-6 text-sm font-semibold tracking-widest text-lime uppercase">
            Projects
          </p>
        </div>
        {projects.map((p, i) => (
          <DeckCard key={p.name} project={p} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

function DeckCard({
  project,
  index,
  progress,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
}) {
  const side = index % 2 === 0 ? -1 : 1;

  // Slide in from below (the first card is already in place).
  const enter = index === 0 ? [0, 0.0001] : [(index - 1) * seg, index * seg];
  const y = useTransform(progress, enter, index === 0 ? ["0vh", "0vh"] : ["105vh", "0vh"]);

  // Recede as later cards cover it: one keyframe per card that lands on top.
  const times = [index * seg];
  const scales = [1];
  const turns = [0];
  const lifts = [0];
  const dims = [0];
  for (let depth = 1; index + depth < n; depth++) {
    times.push((index + depth) * seg);
    scales.push(1 - depth * 0.09);
    turns.push(side * depth * 3.5);
    lifts.push(-depth * 3);
    dims.push(Math.min(0.55, depth * 0.3));
  }
  if (times.length === 1) {
    // The top card never gets covered: hold it as is.
    times.push(1);
    scales.push(1);
    turns.push(0);
    lifts.push(0);
    dims.push(0);
  }

  const scale = useTransform(progress, times, scales);
  const rotate = useTransform(progress, times, turns);
  const lift = useTransform(progress, times, lifts.map((v) => `${v}vh`));
  const dim = useTransform(progress, times, dims);

  return (
    <motion.div style={{ y, zIndex: index + 1 }} className="absolute w-[min(calc(100vw-3rem),976px)]">
      <motion.div style={{ scale, rotate, y: lift }} className="relative origin-top">
        <ProjectCard project={project} index={index} />
        <motion.div
          aria-hidden
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 rounded-3xl bg-midnight"
        />
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  return (
    <article className="grid overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] sm:h-[min(74svh,560px)] sm:grid-cols-[0.95fr_1.05fr]">
      <div className="order-2 flex flex-col p-5 sm:order-1 sm:p-10">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          Project {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-2xl font-bold text-ink sm:mt-3 sm:text-4xl">{p.name}</h3>
        <p className="mt-1 text-sm font-medium text-lime">{p.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-body sm:mt-4 sm:text-base">{p.description}</p>
        <ul className="mt-3 hidden list-disc space-y-1 pl-5 text-sm text-body marker:text-lime sm:block">
          {p.points.slice(0, 3).map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-brand/40 px-2.5 py-0.5 text-[11px] font-medium text-ink ring-1 ring-brand sm:px-3 sm:py-1 sm:text-xs"
            >
              {t}
            </span>
          ))}
        </div>
        {p.url && (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-fit items-center gap-1 border-b border-lime/60 pb-0.5 text-sm font-semibold text-lime hover:border-lime sm:mt-auto"
          >
            Visit {p.url.replace(/^https:\/\//, "")} ↗
          </a>
        )}
      </div>
      <div className="relative order-1 aspect-[16/10] bg-midnight sm:order-2 sm:aspect-auto sm:m-3 sm:ml-0 sm:overflow-hidden sm:rounded-2xl">
        <Image
          src={p.image}
          alt={`${p.name} screenshot`}
          fill
          sizes="(max-width: 640px) 92vw, 560px"
          className="object-cover object-left-top"
        />
      </div>
    </article>
  );
}
