import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-16 sm:py-20">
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
