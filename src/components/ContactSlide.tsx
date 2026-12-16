"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const ease = [0.22, 1, 0.36, 1] as const;

// The contact card glides in from the right with a 3D turn, then its
// heading, text and buttons follow it in, one after another.
const card: Variants = {
  hidden: { x: "60vw", rotateY: -30, opacity: 0 },
  shown: {
    x: 0,
    rotateY: 0,
    opacity: 1,
    transition: { duration: 1.1, ease, when: "beforeChildren", staggerChildren: 0.12 },
  },
};

const item: Variants = {
  hidden: { x: 80, opacity: 0 },
  shown: { x: 0, opacity: 1, transition: { duration: 0.7, ease } },
};

const button =
  "inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold hover:border-lime hover:text-lime";

export function ContactSlide() {
  const reduce = useReducedMotion();
  // Watch the still wrapper: the card itself starts off to the side, out of view.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const anim = reduce ? {} : { initial: "hidden", animate: inView ? "shown" : "hidden" };

  return (
    <div ref={ref} className="overflow-x-clip [perspective:1200px]">
      <motion.div
        {...anim}
        variants={card}
        style={{ transformOrigin: "left center" }}
        className="relative overflow-hidden rounded-xl bg-brand p-10 text-white sm:p-14"
      >
        <motion.h3 variants={item} className="text-3xl font-bold">
          Let&apos;s talk.
        </motion.h3>
        <motion.p variants={item} className="mt-4 max-w-xl text-white/85">
          I&apos;m looking for full stack, React or .NET developer roles in Ballarat, Melbourne or
          remote across Australia. I&apos;d be glad to hear from you.
        </motion.p>
        <div className="mt-8 flex flex-wrap gap-3">
          <motion.a
            variants={item}
            href={`mailto:${profile.email}`}
            className="rounded-md bg-lime px-5 py-3 text-sm font-semibold text-midnight hover:bg-lime/85"
          >
            {profile.email}
          </motion.a>
          <motion.a variants={item} href={`tel:${profile.phone.replace(/\s/g, "")}`} className={button}>
            {profile.phone}
          </motion.a>
          <motion.a
            variants={item}
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={button}
          >
            <LinkedInIcon />
            LinkedIn
          </motion.a>
          <motion.a
            variants={item}
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={button}
          >
            <GitHubIcon />
            GitHub
          </motion.a>
        </div>
        <motion.span
          aria-hidden
          variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.9, ease } } }}
          className="absolute inset-x-0 bottom-0 h-1 origin-right bg-lime"
        />
      </motion.div>
    </div>
  );
}
