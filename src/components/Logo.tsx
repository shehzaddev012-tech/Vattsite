type IconProps = { size?: number; className?: string; title?: string };

/**
 * Sky Bridge icon: a heavy "V" in electric amber on a near-black tile.
 * Designed on a 32-unit grid so it stays legible at 16 px.
 */
export function VattIcon({ size = 32, className, title }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="32" height="32" rx="7" fill="#0b0c0e" />
      <path
        d="M7.5 8.5 L16 24 L24.5 8.5"
        fill="none"
        stroke="#ffb224"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Icon plus the "Sky Bridge" wordmark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <VattIcon size={28} />
      <span className="font-display text-[1.375rem] leading-none font-extrabold tracking-[-0.04em] text-fg">
        Sky Bridge
      </span>
    </span>
  );
}
