// "AJ" monogram used in the header. Matches src/app/icon.svg (the browser tab icon).
export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="14" className="fill-lime" />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
        fontSize="30"
        fontWeight="800"
        letterSpacing="-1.5"
        className="fill-midnight"
      >
        AJ
      </text>
    </svg>
  );
}
