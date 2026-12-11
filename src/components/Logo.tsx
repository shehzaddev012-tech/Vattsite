type IconProps = { size?: number; className?: string; title?: string };

/**
 * Sky Bridge icon: a white bridge arch over its deck, under a small amber sun, on a
 * sky-blue tile. Designed on a 32-unit grid so it stays legible at 16 px.
 */
export function SkyBridgeIcon({ size = 32, className, title }: IconProps) {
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
      {bridgeGlyph()}
    </svg>
  );
}

/**
 * The icon's shapes, for use inside any 32x32 viewBox (the favicon, PNG icons and Open
 * Graph images are rendered from the same drawing). Plain SVG elements and flat colours
 * only: the build-time image renderer accepts nothing else inside an <svg>.
 */
export function bridgeGlyph(tile = "#2f6fed") {
  return [
    <rect key="tile" width="32" height="32" rx="7" fill={tile} />,
    <path key="arch" d="M5 23 Q16 7 27 23" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />,
    <path key="deck" d="M4.5 23.6 H27.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />,
    <path key="hangers" d="M10.5 17 V23 M16 15 V23 M21.5 17 V23" stroke="#fff" strokeWidth="1.1" />,
    <circle key="sun" cx="24.5" cy="8.5" r="2.3" fill="#ffb224" />,
  ];
}

/** Icon plus the "Sky Bridge" wordmark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <SkyBridgeIcon size={28} />
      <span className="font-display text-[1.375rem] leading-none font-extrabold tracking-[-0.04em] text-fg">
        Sky Bridge
      </span>
    </span>
  );
}
