"use client";

import { useSyncExternalStore } from "react";

const query = "(max-width: 639px)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

// True on phone-sized screens (below Tailwind's `sm` breakpoint).
export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
