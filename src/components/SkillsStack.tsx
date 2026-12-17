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

// Skills as a pinned scene: the section label stays in place
// while one card per skill group flies up, straightens out, then flies away.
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
      className="relative left-1/2 -ml-[50vw] -mb-[42svh] w-screen"
      style={{ height: `${(skills.length + 1) * 75}vh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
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
  // The first card is already in place when the scene pins (no empty screen).
  // Each next card slides up over the current one like a deck; the covered card
  // shrinks back and fades a little, then slips away above, so the middle is never empty.
  const step = 1 / n;
  // Ranges stay inside 0–1 and always increase: the browser runs these
  // scroll animations natively and rejects anything else.
  const mid = index === 0 ? step * 0.01 : index * step;
  const start = index === 0 ? 0 : mid - step;
  const covered = mid + step; // the next card is fully on top of this one
  const gone = mid + step * 1.5;
  const first = index === 0;
  const last = index === n - 1;
  // Phones: less sideways travel so the wide card stays on screen.
  const mobile = useIsMobile();
  const side = (index % 2 === 0 ? 1 : -1) * (mobile ? 0.3 : 1);

  const times = last ? [start, mid, 1] : [start, mid, covered, gone];
  const pick = <T,>(enter: T, centre: T, under: T, exit: T) =>
    last ? [first ? centre : enter, centre, centre] : [first ? centre : enter, centre, under, exit];

  // The last card rises towards the top as the scene ends,
  // so Experience follows right after it instead of an empty screen.
  const y = useTransform(
    progress,
    times,
    last ? [first ? "0vh" : "100vh", "0vh", "-14vh"] : pick("100vh", "0vh", "-6vh", "-110vh"),
  );
  const rotate = useTransform(progress, times, pick(side * 12, side * -2, side * -4, side * -10));
  const x = useTransform(progress, times, pick(`${side * 14}vw`, `${side * 4}vw`, `${side * 2}vw`, `${side * -6}vw`));
  const scale = useTransform(progress, times, pick(1, 1, 0.9, 0.85));
  const opacity = useTransform(progress, times, pick(1, 1, 0.55, 0));

  return (
    <motion.article
      style={{ y, rotate, x, scale, opacity, zIndex: index + 1 }}
      className="absolute w-[min(88vw,460px)]"
    >
      <Tilt3D
        max={12}
        surface="rounded-3xl bg-ink text-midnight shadow-[0_30px_60px_-15px_rgb(0_0_0/0.7)] hover:shadow-[0_45px_80px_-20px_rgb(0_0_0/0.85),0_0_50px_-10px_rgb(205_242_86/0.45)]"
        className="p-7 sm:p-9"
      >
        <div className="[transform:translateZ(40px)]">
          <p className="font-mono text-xs text-midnight/50">
            {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </p>
          <h3 className="mt-2 text-3xl font-bold text-brand sm:text-4xl">
            {skill.label}
          </h3>
          <p className="mt-3 text-lg leading-snug font-medium text-midnight/80">
            {skill.blurb}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {skill.items.map((item, j) => (
              <li
                key={item}
                style={{ rotate: `${((j * 37) % 9) - 4}deg` }}
                className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-midnight shadow-sm"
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
