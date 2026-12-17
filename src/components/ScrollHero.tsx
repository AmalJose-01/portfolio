"use client";

import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

import {
  easeInOut,
  easeOut,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { CodeBackdrop } from "./CodeBackdrop";
import { useEffect, useRef } from "react";
import { profile, stats } from "@/data/profile";
import { Tag } from "./Section";
import { Tilt3D } from "./Tilt3D";

// A pinned hero: as you scroll, the background zooms in and darkens,
// the intro fades away and the About text rises in over it.
export function ScrollHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Tied straight to the (already smooth) page scroll, so the scene looks the same
  // whether you scroll up or down; eased curves keep starts and stops soft.
  const p = scrollYProgress;

  const bgScale = useTransform(p, [0, 1], [1, 2.8]);
  const bgRotate = useTransform(p, [0, 1], [0, 12]);
  const overlay = useTransform(p, [0.06, 0.3], [0, 0.88], { ease: easeInOut });

  // A clean hand-over with no overlap: the intro slides up and is fully gone
  // before About slides up into its place.
  const introOpacity = useTransform(p, [0, 0.12], [1, 0], { ease: easeInOut });
  const introY = useTransform(p, [0, 0.12], [0, -140], { ease: easeInOut });

  const aboutOpacity = useTransform(p, [0.13, 0.25], [0, 1], { ease: easeInOut });
  const aboutY = useTransform(p, [0.13, 0.25], [120, 0], { ease: easeOut });
  // Once About is in, a lime bar fills down its left edge and lights the text line by line.
  const aboutFill = useTransform(p, [0.27, 0.92], [0, 1]);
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
          <span className="relative font-mono text-[38vmin] leading-none font-bold tracking-tighter text-lime/25 select-none">
            {"</>"}
          </span>
        </motion.div>

        {/* Faint code windows drifting behind the text */}
        <CodeBackdrop />

        <motion.div style={{ opacity: overlay }} className="pointer-events-none absolute inset-0 bg-midnight" />

        {/* Intro */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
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
          className="pointer-events-none absolute inset-0 mx-auto flex max-w-5xl flex-col justify-start px-6 pt-[78px] sm:justify-center sm:pt-0"
        >
          <h2 className="mb-5 text-sm font-semibold tracking-widest text-lime uppercase sm:mb-4">About</h2>
          {/* Key numbers up front, so the proof comes before the story */}
          <div className="mb-5 grid max-w-3xl grid-cols-4 gap-2 [perspective:800px] sm:mb-6 sm:gap-3">
            {stats.map((st, i) => (
              <StatTile key={st.label} stat={st} index={i} progress={p} />
            ))}
          </div>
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
    <div ref={box} className="relative max-w-3xl pl-6 sm:pl-8">
      <span className="absolute top-0 bottom-0 left-0 w-px bg-line" />
      <motion.span
        style={{ scaleY: fill }}
        className="absolute top-0 bottom-0 left-0 w-px origin-top bg-lime shadow-[0_0_12px_rgb(205_242_86/0.7)]"
      />
      <p className="text-[1.4rem] leading-tight font-bold tracking-tight text-ink sm:text-[1.8rem]">
        {profile.aboutHeadline}
      </p>
      <div
        className="mt-5 space-y-4 text-[15px] leading-6 sm:mt-4 sm:space-y-3 sm:text-lg sm:leading-7"
        style={{ color: "rgb(150 150 150)" }}
      >
        {profile.about.map((beat, n) => (
          <div key={beat.label}>
            <p className="mb-1 font-mono text-xs tracking-widest text-lime uppercase">
              {String(n + 1).padStart(2, "0")} · {beat.label}
            </p>
            <p>
              {beat.text.split(/(?<=[.,;:])\s+/).map((part, i) => (
                <span key={i} data-line className="transition-colors">
                  {part}{" "}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// The cards above About share one entrance: as About arrives they flip up one
// after another, then a lime line sweeps under each. On hover they tilt in 3D
// toward the cursor, like the Skills cards.
function useTileEntrance(index: number, progress: MotionValue<number>) {
  const start = 0.16 + index * 0.025;
  const end = start + 0.07;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [36, 0], { ease: easeOut });
  const rotateX = useTransform(progress, [start, end], [65, 0], { ease: easeOut });
  const line = useTransform(progress, [end, end + 0.05], [0, 1], { ease: easeOut });
  // Only catch the mouse once the tile is showing, so it never blocks the intro buttons.
  const pointerEvents = useTransform(opacity, (o) => (o > 0.6 ? "auto" : "none"));
  return { start, end, line, style: { opacity, y, rotateX, transformOrigin: "50% 100%", pointerEvents } };
}

function TileLine({ line }: { line: MotionValue<number> }) {
  return (
    <motion.span
      style={{ scaleX: line }}
      className="absolute inset-x-0 -bottom-2.5 h-0.5 origin-left bg-lime shadow-[0_0_10px_rgb(205_242_86/0.7)] sm:-bottom-3"
    />
  );
}

// One key number; it counts up from zero as the tile arrives ("10+" keeps the "+").
function StatTile({
  stat,
  index,
  progress,
}: {
  stat: { value: string; label: string };
  index: number;
  progress: MotionValue<number>;
}) {
  const { start, end, line, style } = useTileEntrance(index, progress);
  const target = parseInt(stat.value, 10) || 0;
  const suffix = stat.value.replace(/^\d+/, "");
  const count = useTransform(progress, [start, end + 0.04], [0, target]);
  const num = useRef<HTMLSpanElement>(null);
  useMotionValueEvent(count, "change", (v) => {
    if (num.current) num.current.textContent = `${Math.round(v)}${suffix}`;
  });

  return (
    <motion.div style={style}>
      <Tilt3D max={18} className="tile-tech rounded-xl p-2.5 backdrop-blur sm:px-4 sm:py-2.5">
        <p className="text-xl leading-none font-black tracking-tight text-lime tabular-nums [transform:translateZ(40px)] sm:text-3xl">
          <span ref={num}>{stat.value}</span>
        </p>
        <p className="mt-1.5 text-[10px] leading-tight text-body [transform:translateZ(22px)] sm:mt-2 sm:text-sm">
          {stat.label}
        </p>
        <TileLine line={line} />
      </Tilt3D>
    </motion.div>
  );
}
