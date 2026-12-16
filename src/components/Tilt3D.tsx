"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { MouseEvent, ReactNode } from "react";

// A card that tilts in 3D towards the cursor, with a moving light glare and
// a deep shadow. Children marked with [data-depth] float above the card.
export function Tilt3D({
  children,
  className = "",
  max = 14,
  surface = "rounded-xl border border-line bg-gradient-to-br from-surface to-midnight shadow-[0_1px_0_rgb(255_255_255/0.06)_inset,0_20px_40px_-12px_rgb(0_0_0/0.8),0_8px_16px_-8px_rgb(9_62_120/0.6)] hover:border-lime/50 hover:shadow-[0_1px_0_rgb(255_255_255/0.08)_inset,0_40px_70px_-20px_rgb(0_0_0/0.9),0_0_40px_-10px_rgb(205_242_86/0.35)]",
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  /** Card look: background, border, radius and shadow. Defaults to the dark card. */
  surface?: string;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgb(205 242 86 / 0.18), transparent 55%)`;

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div
      className="h-full [perspective:900px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={reduce ? undefined : { scale: 1.04 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={`group relative h-full transition-[border-color,box-shadow] duration-300 ${surface} ${className}`}
      >
        <motion.div
          aria-hidden
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative h-full [transform-style:preserve-3d]">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
