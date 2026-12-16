"use client";

import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { Tag } from "./Section";

// A pinned hero: as you scroll, the background zooms in and darkens,
// the intro fades away and the About text rises in over it.
export function ScrollHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 2.8]);
  const bgRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const overlay = useTransform(scrollYProgress, [0.15, 0.5], [0, 0.88]);

  const introOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.25], [0, -120]);
  const introBlur = useTransform(scrollYProgress, [0, 0.25], ["blur(0px)", "blur(10px)"]);

  const aboutOpacity = useTransform(scrollYProgress, [0.42, 0.6], [0, 1]);
  const aboutY = useTransform(scrollYProgress, [0.42, 0.6], [80, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[320vh]">
      {/* Anchor for the nav link: the scroll position where About is fully shown */}
      <div id="about" aria-hidden className="absolute top-[140vh] h-px w-px" />
      <div className="sticky top-0 h-screen overflow-hidden bg-midnight">
        {/* Zooming background */}
        <motion.div
          aria-hidden
          style={{ scale: bgScale, rotate: bgRotate }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="absolute h-[70vmin] w-[70vmin] rounded-full bg-gradient-to-br from-brand via-brand/70 to-lime/40 opacity-80 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(circle,black_30%,transparent_70%)]" />
          <span className="relative font-mono text-[38vmin] leading-none font-bold tracking-tighter text-lime/25 select-none">
            {"</>"}
          </span>
        </motion.div>

        <motion.div style={{ opacity: overlay }} className="pointer-events-none absolute inset-0 bg-midnight" />

        {/* Intro */}
        <motion.div
          style={{ opacity: introOpacity, y: introY, filter: introBlur }}
          className="relative mx-auto flex h-full max-w-5xl flex-col justify-center px-6"
        >
          <p className="mb-4 font-mono text-sm text-lime">{profile.location}</p>
          <h1 className="text-5xl font-bold tracking-tight text-ink sm:text-7xl">
            {profile.name}
            <span className="mt-2 block text-muted">{profile.role}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-body">{profile.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {profile.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-md bg-lime px-5 py-3 text-sm font-semibold text-midnight hover:bg-lime/85"
            >
              See my projects
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink hover:border-lime hover:text-lime"
            >
              <LinkedInIcon />
                LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink hover:border-lime hover:text-lime"
            >
              <GitHubIcon />
                GitHub
            </a>
          </div>
        </motion.div>

        {/* About, revealed over the darkened background */}
        <motion.div
          style={{ opacity: aboutOpacity, y: aboutY }}
          className="pointer-events-none absolute inset-0 mx-auto flex max-w-3xl flex-col justify-center px-6"
        >
          <h2 className="mb-8 text-sm font-semibold tracking-widest text-lime uppercase">About</h2>
          <div className="space-y-5 text-lg leading-8 text-ink sm:text-xl sm:leading-9">
            {profile.about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </motion.div>

        <motion.p
          style={{ opacity: hintOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs tracking-[0.3em] text-muted"
        >
          SCROLL ↓
        </motion.p>
      </div>
    </section>
  );
}
