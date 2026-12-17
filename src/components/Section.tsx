import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  title,
  children,
  bg,
}: {
  id: string;
  title: string;
  children: ReactNode;
  /** Faint software-themed backdrop (see .bg-* in globals.css). */
  bg?: string;
}) {
  return (
    <section id={id} className="relative isolate scroll-mt-20 py-5">
      {bg && (
        <div aria-hidden className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2">
          <div className={`bg-tech ${bg}`} />
        </div>
      )}
      <Reveal y={24}>
        <h2 className="mb-8 text-sm font-semibold tracking-widest text-lime uppercase">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-brand/40 px-3 py-1 text-xs font-medium text-ink ring-1 ring-brand">
      {children}
    </span>
  );
}
