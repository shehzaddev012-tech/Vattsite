import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

/**
 * One Open Graph image per page, written to /og/<slug>.png at build time
 * by src/app/og/[image]/route.tsx.
 */
export const ogPages = {
  home: ["Remote desktop that keeps up on slow internet.", "Private, end-to-end encrypted, and ready for meetings."],
  download: ["Download Vatt for Windows", "One small .exe, about 4 MB. No installer, no sign-up."],
  features: ["Features", "Responsive on slow links. Encrypted. Consent first."],
  meetings: ["Meeting mode", "Hear, speak and appear in a meeting running on the other computer."],
  security: ["Security", "End-to-end encrypted. Consent first. The person at the computer stays in control."],
  pricing: ["Pricing", "Payments open soon. Join the waitlist and we will email you first."],
  help: ["Help", "Getting started and troubleshooting."],
  privacy: ["Privacy policy", "Draft – to be reviewed."],
  terms: ["Terms of use", "Draft – to be reviewed."],
} as const;

export type OgSlug = keyof typeof ogPages;

export function ogImagePath(slug: OgSlug) {
  return `/og/${slug}.png`;
}

/** Renders a branded 1200x630 Open Graph image. Runs at build time only. */
export function renderOg(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0c0e",
          color: "#eceae4",
          padding: "72px 80px",
          backgroundImage:
            "linear-gradient(to right, #1a1d22 1px, transparent 1px), linear-gradient(to bottom, #1a1d22 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#14161a" />
            <path
              d="M7.5 8.5 L16 24 L24.5 8.5"
              fill="none"
              stroke="#ffb224"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2 }}>vatt</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
            {title}
          </div>
          <div style={{ fontSize: 32, color: "#a6aab2", maxWidth: 980, lineHeight: 1.3 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#ffb224" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#ffb224" }} />
          {`Remote desktop for Windows · by ${site.company}`}
        </div>
      </div>
    ),
    ogSize,
  );
}
