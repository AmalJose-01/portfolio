"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, type MotionValue } from "motion/react";
import { createContext, useContext, useEffect, useRef, type ReactNode, type RefObject } from "react";
import { experience } from "@/data/profile";

type Ctx = { list: RefObject<HTMLOListElement | null>; fill: MotionValue<number> };
const TimelineCtx = createContext<Ctx | null>(null);

// Experience timeline whose line fills in as you scroll through it.
// Each line of text starts dim and turns bright as the lime bar reaches it.
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <TimelineCtx.Provider value={{ list: ref, fill }}>
      <ol ref={ref} className="relative space-y-12 pl-8">
        <span className="absolute top-0 bottom-0 left-0 w-px bg-line" />
        <motion.span
          style={{ scaleY: fill }}
          className="absolute top-0 bottom-0 left-0 w-px origin-top bg-lime shadow-[0_0_12px_rgb(205_242_86/0.7)]"
        />
        {experience.map((job) => (
          <li key={job.title + job.dates} className="relative">
            <Dot />
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <Bright as="h3" className="text-lg font-semibold">
                {job.title}
                <span className="font-normal text-muted"> · {job.org}</span>
              </Bright>
              <Bright as="p" keepColor className="shrink-0 font-mono text-sm text-muted">
                {job.dates}
              </Bright>
            </div>
            {job.context && (
              <Bright as="p" keepColor className="mt-1 text-sm text-lime">
                {job.context}
              </Bright>
            )}
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-lime">
              {job.points.map((pt) => (
                <Bright as="li" key={pt}>
                  {pt}
                </Bright>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </TimelineCtx.Provider>
  );
}

// Calls paint(el, t, after) with t going 0 → 1 as the lime bar reaches this element,
// and `after` = how far the bar has gone past it (for a short glow).
function useBarReach<T extends HTMLElement>(paint: (el: T, t: number, after: number) => void, soft = 0.04) {
  const ctx = useContext(TimelineCtx)!;
  const ref = useRef<T>(null);
  const at = useRef(2); // where the element sits down the list: 0 top, 1 bottom
  const paintRef = useRef(paint);
  useEffect(() => {
    paintRef.current = paint;
  });

  const apply = (v: number) => {
    const el = ref.current;
    if (!el) return;
    const t = Math.min(1, Math.max(0, (v - (at.current - soft)) / soft));
    paintRef.current(el, t, v - at.current);
  };

  // useEffect, not useLayoutEffect: the list's ref is attached only after its children's layout effects run.
  useEffect(() => {
    const list = ctx.list.current;
    const el = ref.current;
    if (!list || !el) return;
    const measure = () => {
      const l = list.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      at.current = l.height ? (r.top - l.top + Math.min(r.height, 28) / 2) / l.height : 0;
      apply(ctx.fill.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx]);

  useMotionValueEvent(ctx.fill, "change", apply);
  return ref;
}

// Light grey until the bar arrives, then white, with a short lime glow as the bar passes.
// Lines that have their own colour (dates, context) fade up from half strength instead.
function Bright({
  as: Tag,
  className,
  keepColor = false,
  children,
}: {
  as: "h3" | "p" | "li";
  className?: string;
  keepColor?: boolean;
  children: ReactNode;
}) {
  const ref = useBarReach<HTMLElement>((el, t, after) => {
    const glow = after < 0 ? t : Math.max(0, 1 - after / 0.06);
    if (keepColor) {
      el.style.opacity = String(0.5 + 0.5 * t);
    } else {
      const c = Math.round(150 + 105 * t); // light grey (150) → white (255)
      el.style.color = `rgb(${c} ${c} ${c})`;
    }
    el.style.transform = `translateX(${-10 * (1 - t)}px)`;
    el.style.textShadow = `0 0 ${16 * glow}px rgb(205 242 86 / ${0.5 * glow})`;
  });
  return (
    <Tag ref={ref as never} className={`transition-colors ${className ?? ""}`}>
      {children}
    </Tag>
  );
}

// The dot on the line lights up when the bar reaches it.
function Dot() {
  const ref = useBarReach<HTMLSpanElement>((el, t) => {
    (el.firstElementChild as HTMLElement).style.opacity = String(t);
  }, 0.02);
  return (
    <span ref={ref} className="absolute top-2 -left-[37px] h-3 w-3 rounded-full bg-line ring-4 ring-midnight">
      <span className="absolute inset-0 rounded-full bg-lime opacity-0 shadow-[0_0_14px_rgb(205_242_86/0.9)]" />
    </span>
  );
}
