"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { skills } from "@/data/profile";
import { Tilt3D } from "./Tilt3D";
import { useIsMobile } from "./useIsMobile";

type Skill = (typeof skills)[number];

// Skills as a pinned scene: the section label stays in place while a stream
// of tilted cards rises up and flies off the top, overlapping as they pass.
export function SkillsStack() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // No extra spring here: the page's smooth scrolling already makes the cards glide,
  // and tying them straight to the scroll keeps the gaps the same scrolling up or down.
  const progress = scrollYProgress;

  if (reduce) return <SkillsGrid />;

  return (
    <section
      ref={ref}
      id="skills"
      // Pull Experience up into the empty space under the last card.
      className="relative left-1/2 -mt-[8svh] -ml-[50vw] -mb-[42svh] w-screen sm:-mt-[20svh] sm:-mb-[37svh]"
      style={{ height: `${(skills.length + 1) * 75}vh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Faint software-themed backdrop for this section */}
        <div aria-hidden className="bg-tech bg-circuit" />
        {/* Lined up with the page content, like every other section header */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 sm:top-24">
          <p className="mx-auto max-w-5xl px-6 text-sm font-semibold tracking-widest text-lime uppercase">
            Skills
          </p>
        </div>

        {skills.map((s, i) => (
          <SkillCard
            key={s.label}
            skill={s}
            index={i}
            progress={progress}
          />
        ))}
      </div>
    </section>
  );
}

// Sample points for the scroll keyframes: always inside 0–1 and increasing,
// which the browser's native scroll animations require.
const SAMPLES = Array.from({ length: 41 }, (_, i) => i / 40);

const tagLooks = [
  "bg-lime text-midnight",
  "bg-brand text-white",
  "bg-[#c9c2ff] text-midnight",
];

// One card in a continuous stream: cards rise from below, tilted, swing across
// the middle while the next one is already coming up, and fly off the top, so
// two or three overlap on screen at once and there is never an empty gap.
// They alternate left and right. The last card settles near the middle and
// lifts a little at the end so Experience follows straight after it.
function SkillCard({
  skill,
  index,
  progress,
}: {
  skill: Skill;
  index: number;
  progress: MotionValue<number>;
}) {
  const n = skills.length;
  const mobile = useIsMobile();
  const step = 1 / (n - 1 + 0.6); // scroll between one card and the next
  const centre = index * step; // when this card is in the middle
  const last = index === n - 1;
  const side = index % 2 === 0 ? -1 : 1; // left (-1) or right (+1)
  const gap = mobile ? 50 : 52; // vh between neighbouring cards
  const swing = mobile ? 0.75 : 1; // phones: a little less sideways travel

  // k: how many card-steps past the middle this card is (negative = still below).
  const at = (t: number) => (t - centre) / step;
  const yAt = (t: number) => {
    if (last && t > centre) return -14 * ((t - centre) / (1 - centre));
    return -at(t) * gap;
  };
  const kAt = (t: number) => (last ? Math.min(0, at(t)) : at(t));

  const y = useTransform(progress, SAMPLES, SAMPLES.map((t) => `${yAt(t)}vh`));
  const rotate = useTransform(
    progress,
    SAMPLES,
    SAMPLES.map((t) => side * swing * Math.max(-16, Math.min(16, -5 - kAt(t) * 7))),
  );
  const x = useTransform(
    progress,
    SAMPLES,
    SAMPLES.map((t) => `${side * swing * (10 + Math.max(-1, Math.min(1, -kAt(t))) * 6)}vw`),
  );

  return (
    <motion.article
      style={{ y, rotate, x, zIndex: index + 1 }}
      className="absolute w-[78vw] sm:w-[min(88vw,560px)]"
    >
      <Tilt3D
        max={10}
        surface="rounded-[2rem] bg-[#f3efe0] text-midnight shadow-[0_30px_60px_-15px_rgb(0_0_0/0.75)]"
        className="p-6 pt-7 sm:p-10 sm:pt-12"
      >
        <div className="[transform:translateZ(30px)]">
          <p className="font-mono text-xs text-midnight/50">
            {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </p>
          <h3 className="mt-1 text-[2rem] leading-none font-black tracking-tight text-brand sm:text-5xl">
            {skill.label}
          </h3>
          <p className="mt-3 text-base leading-snug font-semibold text-midnight/85 sm:text-xl">
            {skill.blurb}
          </p>
          <ul className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
            {skill.items.map((item, j) => (
              <li
                key={item}
                style={{ rotate: `${((j * 37) % 13) - 6}deg` }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold shadow-md sm:text-sm ${
                  tagLooks[(j + index) % tagLooks.length]
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Tilt3D>
    </motion.article>
  );
}

// Static fallback for people who prefer reduced motion.
function SkillsGrid() {
  return (
    <section id="skills" className="scroll-mt-20 py-16 sm:py-20">
      <h2 className="mb-8 text-sm font-semibold tracking-widest text-lime uppercase">
        Skills
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <article
            key={s.label}
            className="rounded-xl border border-line bg-surface p-6"
          >
            <h3 className="font-semibold text-ink">{s.label}</h3>
            <p className="mt-2 text-sm text-muted">{s.blurb}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-brand/40 px-3 py-1 text-xs text-ink ring-1 ring-brand"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
