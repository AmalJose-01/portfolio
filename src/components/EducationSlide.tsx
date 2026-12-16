"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { education } from "@/data/profile";
import { useIsMobile } from "./useIsMobile";

// Education cards glide in from the right as you scroll, one after another,
// tipping in with a little 3D turn and settling flat in place.
export function EducationSlide() {
  const ref = useRef<HTMLUListElement>(null);
  const mobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: mobile ? ["start end", "end 70%"] : ["start end", "end 75%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <ul ref={ref} className="grid gap-4 overflow-x-clip [perspective:1200px] sm:grid-cols-3">
      {education.map((e, i) => (
        <Card key={e.title} item={e} index={i} count={education.length} progress={progress} />
      ))}
    </ul>
  );
}

function Card({
  item,
  index,
  count,
  progress,
}: {
  item: (typeof education)[number];
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  // Each card gets its own slice of the scroll, so they arrive in turn.
  const span = 0.55;
  const start = (index / Math.max(count - 1, 1)) * (1 - span);
  const range = [start, start + span];

  const x = useTransform(progress, range, ["70vw", "0vw"]);
  const rotateY = useTransform(progress, range, [-35, 0]);
  const opacity = useTransform(progress, [start, start + span * 0.6], [0, 1]);
  const bar = useTransform(progress, [start + span * 0.5, start + span], [0, 1]);

  return (
    <li>
      <motion.div
        style={reduce ? undefined : { x, rotateY, opacity, transformOrigin: "left center" }}
        className="relative h-full overflow-hidden rounded-lg border border-line bg-surface p-5"
      >
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          {String(index + 1).padStart(2, "0")}
        </p>
        <p className="mt-3 font-semibold text-ink">{item.title}</p>
        <p className="mt-1 text-sm text-muted">
          {item.org} · {item.year}
        </p>
        <motion.span
          aria-hidden
          style={reduce ? undefined : { scaleX: bar }}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-right bg-lime"
        />
      </motion.div>
    </li>
  );
}
