"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { experience } from "@/data/profile";
import { Reveal } from "./Reveal";

// Experience timeline whose line fills in as you scroll through it.
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative space-y-12 pl-8">
      <span className="absolute top-0 bottom-0 left-0 w-px bg-line" />
      <motion.span
        style={{ scaleY: fill }}
        className="absolute top-0 bottom-0 left-0 w-px origin-top bg-lime"
      />
      {experience.map((job) => (
        <li key={job.title + job.dates} className="relative">
          <span className="absolute top-2 -left-[37px] h-3 w-3 rounded-full bg-lime ring-4 ring-midnight" />
          <Reveal>
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-lg font-semibold text-ink">
                {job.title}
                <span className="font-normal text-muted"> · {job.org}</span>
              </h3>
              <p className="shrink-0 font-mono text-sm text-muted">{job.dates}</p>
            </div>
            {job.context && <p className="mt-1 text-sm text-lime">{job.context}</p>}
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-body marker:text-lime">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
