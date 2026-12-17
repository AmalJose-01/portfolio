"use client";

import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

import {
  easeIn,
  easeInOut,
  easeOut,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { Tag } from "./Section";

// A pinned hero: as you scroll, the background zooms in and darkens,
// the intro fades away and the About text rises in over it.
export function ScrollHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // A softly sprung copy of the scroll, so the whole scene glides instead of
  // following every wheel tick, and eased curves so nothing starts or stops abruptly.
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.7 });

  const bgScale = useTransform(p, [0, 1], [1, 2.8]);
  const bgRotate = useTransform(p, [0, 1], [0, 12]);
  const overlay = useTransform(p, [0.06, 0.3], [0, 0.88], { ease: easeInOut });

  const introOpacity = useTransform(p, [0, 0.17], [1, 0], { ease: easeIn });
  const introY = useTransform(p, [0, 0.17], [0, -70], { ease: easeIn });
  const introScale = useTransform(p, [0, 0.17], [1, 0.96], { ease: easeIn });
  const introBlur = useTransform(p, [0.04, 0.17], ["blur(0px)", "blur(6px)"]);

  // About starts rising while the intro is still fading, so the screen is never empty.
  const aboutOpacity = useTransform(p, [0.12, 0.28], [0, 1], { ease: easeOut });
  const aboutY = useTransform(p, [0.12, 0.28], [60, 0], { ease: easeOut });
  const aboutScale = useTransform(p, [0.12, 0.28], [0.98, 1], { ease: easeOut });
  // Once About is in, a lime bar fills down its left edge and lights the text line by line.
  const aboutFill = useTransform(p, [0.3, 0.92], [0, 1]);
  const hintOpacity = useTransform(p, [0, 0.08], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[280vh]">
      {/* Anchor for the nav link: the scroll position where About is fully shown */}
      <div id="about" aria-hidden className="absolute top-[64vh] h-px w-px" />
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-midnight">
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
          style={{ opacity: introOpacity, y: introY, scale: introScale, filter: introBlur }}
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
          style={{ opacity: aboutOpacity, y: aboutY, scale: aboutScale }}
          className="pointer-events-none absolute inset-0 mx-auto flex max-w-3xl flex-col justify-center px-6"
        >
          <h2 className="mb-8 text-sm font-semibold tracking-widest text-lime uppercase">About</h2>
          <AboutText fill={aboutFill} />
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

// About paragraphs beside a lime bar, as in Experience: each line of text is
// light grey until the bar reaches it, then turns white with a short lime glow.
function AboutText({ fill }: { fill: MotionValue<number> }) {
  const box = useRef<HTMLDivElement>(null);
  const lines = useRef<{ el: HTMLElement; at: number }[]>([]);

  const paint = (v: number) => {
    const soft = 0.05;
    for (const { el, at } of lines.current) {
      const t = Math.min(1, Math.max(0, (v - (at - soft)) / soft));
      const after = v - at;
      const glow = after < 0 ? t : Math.max(0, 1 - after / 0.08);
      const c = Math.round(150 + 105 * t);
      el.style.color = `rgb(${c} ${c} ${c})`;
      el.style.textShadow = `0 0 ${16 * glow}px rgb(205 242 86 / ${0.5 * glow})`;
    }
  };

  // Each paragraph is split into clauses so the text lights up piece by piece.
  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const measure = () => {
      const b = root.getBoundingClientRect();
      const spans = [...root.querySelectorAll<HTMLElement>("[data-line]")];
      lines.current = spans.map((el) => {
        const r = el.getBoundingClientRect();
        return { el, at: b.height ? (r.top - b.top + r.height / 2) / b.height : 0 };
      });
      paint(fill.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
     
  }, [fill]);

  useMotionValueEvent(fill, "change", paint);

  return (
    <div ref={box} className="relative pl-6 sm:pl-8">
      <span className="absolute top-0 bottom-0 left-0 w-px bg-line" />
      <motion.span
        style={{ scaleY: fill }}
        className="absolute top-0 bottom-0 left-0 w-px origin-top bg-lime shadow-[0_0_12px_rgb(205_242_86/0.7)]"
      />
      <div className="space-y-4 text-base leading-7 sm:space-y-5 sm:text-xl sm:leading-9" style={{ color: "rgb(150 150 150)" }}>
        {profile.about.map((p) => (
          <p key={p.slice(0, 20)}>
            {p.split(/(?<=[.,;:])\s+/).map((part, i) => (
              <span key={i} data-line className="transition-colors">
                {part}{" "}
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
