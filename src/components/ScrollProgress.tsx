"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useState } from "react";

// A thin lime bar along the bottom edge of the header that fills as you read.
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-brand via-lime to-lime shadow-[0_0_10px_rgb(205_242_86/0.7)]"
    />
  );
}

// A round "back to top" button whose lime ring shows how far down the page you are.
// It appears once you're past the opening screen.
export function BackToTop() {
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  const ring = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const dash = useTransform(ring, (v) => `${v * 100} 100`);
  const [shown, setShown] = useState(false);
  const [pct, setPct] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setShown(v > 0.08);
    setPct(Math.round(v * 100));
  });

  const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <motion.button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      initial={false}
      animate={shown ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.6, y: 20 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: shown ? "auto" : "none" }}
      className="group fixed right-4 bottom-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-surface/90 text-ink shadow-[0_10px_30px_-10px_rgb(0_0_0/0.8)] ring-1 ring-line backdrop-blur hover:text-lime sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <svg viewBox="0 0 36 36" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r="15.9155" fill="none" className="stroke-line" strokeWidth="2" />
        <motion.circle
          cx="18"
          cy="18"
          r="15.9155"
          fill="none"
          pathLength={100}
          strokeLinecap="round"
          strokeWidth="2"
          className="stroke-lime drop-shadow-[0_0_4px_rgb(205_242_86/0.8)]"
          style={{ strokeDasharray: dash }}
        />
      </svg>
      <span className="font-mono text-[10px] transition-opacity group-hover:opacity-0 sm:text-xs">{pct}%</span>
      <span className="absolute text-lg opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
        ↑
      </span>
    </motion.button>
  );
}
