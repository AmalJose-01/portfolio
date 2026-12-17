"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { stats } from "@/data/profile";
import { useIsMobile } from "./useIsMobile";

type Stat = (typeof stats)[number];

// Where each card ends up once the stack fans out (the first card stays in the centre).
type Spot = { x: string; y: string; rotate: number };
const desktopSpots: Spot[] = [
  { x: "0vw", y: "0vh", rotate: -2 },
  { x: "-34vw", y: "-18vh", rotate: -8 },
  { x: "34vw", y: "-8vh", rotate: 7 },
  { x: "-31vw", y: "22vh", rotate: 5 },
  { x: "32vw", y: "26vh", rotate: -6 },
];

// Phones: the first card sits near the top, the rest fan out below it.
const mobileSpots: Spot[] = [
  { x: "0vw", y: "-21vh", rotate: -2 },
  { x: "-23vw", y: "5vh", rotate: -6 },
  { x: "23vw", y: "10vh", rotate: 6 },
  { x: "-4vw", y: "29vh", rotate: 3 },
  { x: "24vw", y: "31vh", rotate: -5 },
];

const looks = [
  "bg-lime text-midnight",
  "bg-ink text-midnight",
  "bg-brand text-ink",
  "bg-ink text-midnight",
  "bg-surface text-ink ring-1 ring-line",
];

// Key numbers as a pinned scene: a giant word stays in place, a stack of cards rises
// into the middle, then the cards fan out across the screen around the first one.
export function StatsArchive() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // Progress starts as the section enters from the bottom, so the cards are already
  // rising into place while it scrolls up: no empty pinned screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const mobile = useIsMobile();
  const spots = mobile ? mobileSpots : desktopSpots;

  if (reduce) return <StatsGrid />;

  return (
    <section ref={ref} aria-label="Engineering track record" className="relative left-1/2 -ml-[50vw] h-[300vh] w-screen">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Lined up with the page content, like every other section header */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 sm:top-24">
          <p className="mx-auto max-w-5xl px-6 text-sm font-semibold tracking-widest text-lime uppercase">
            Engineering
          </p>
        </div>

        {/* Render back to front so the first card sits on top of the stack */}
        {[...stats]
          .map((s, i) => ({ s, i }))
          .reverse()
          .map(({ s, i }) => (
            <StatCard
              key={`${s.label}-${mobile}`}
              stat={s}
              index={i}
              spot={spots[i % spots.length]}
              mobile={mobile}
              progress={scrollYProgress}
            />
          ))}
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
  spot,
  mobile,
  progress,
}: {
  stat: Stat;
  index: number;
  spot: Spot;
  mobile: boolean;
  progress: MotionValue<number>;
}) {
  const centre = index === 0;

  // 0 → 0.33 (section scrolling in): the stack settles into the middle.
  // 0.45 → 0.85 (pinned): cards fan out.
  const y = useTransform(progress, [0, 0.33, 0.45, 0.85], ["-45vh", "0vh", "0vh", spot.y]);
  const x = useTransform(progress, [0.45, 0.85], ["0vw", spot.x]);
  const rotate = useTransform(progress, [0, 0.33, 0.45, 0.85], [8, index * 3 - 2, index * 3 - 2, spot.rotate]);
  const scale = useTransform(progress, [0.45, 0.85], [centre ? 1 : 0.92, centre ? 1.08 : 1]);

  return (
    <motion.div
      style={{ x, y, rotate, scale }}
      className={`absolute flex flex-col justify-between rounded-3xl shadow-[0_30px_60px_-15px_rgb(0_0_0/0.75)] ${
        mobile
          ? centre
            ? "w-[62vw] gap-6 p-5"
            : "aspect-[5/4] w-[44vw] p-4"
          : centre
            ? "w-[min(34vw,340px)] gap-10 p-7"
            : "aspect-[5/4] w-[min(28vw,300px)] p-7"
      } ${looks[index % looks.length]}`}
    >
      <span className="font-mono text-xs opacity-60">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <p
          className={`leading-none font-black tracking-tighter ${
            centre ? "text-6xl sm:text-8xl" : "text-4xl sm:text-6xl"
          }`}
        >
          {stat.value}
        </p>
        <p className={`mt-1.5 leading-snug font-medium sm:mt-2 ${centre ? "text-sm sm:text-lg" : "text-xs sm:text-sm"}`}>
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

function StatsGrid() {
  return (
    <dl className="grid grid-cols-2 gap-4 pt-24 sm:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 40, rotate: i % 2 ? 4 : -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-2xl p-5 ${looks[i % looks.length]}`}
        >
          <dt className="text-4xl font-black tracking-tighter">{s.value}</dt>
          <dd className="mt-2 text-sm font-medium">{s.label}</dd>
        </motion.div>
      ))}
    </dl>
  );
}
