import Link from "next/link";
import { site } from "@/config/site";
import { WaitlistButton } from "./WaitlistButton";

/** Page title block used at the top of inner pages. */
export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden border-b border-line">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative py-14 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-muted">{lead}</p>}
      </div>
    </div>
  );
}

export function WindowsLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" className={className} aria-hidden>
      <path fill="currentColor" d="M0 2.2 6.5 1.3v6.2H0zM7.3 1.2 16 0v7.5H7.3zM0 8.3h6.5v6.3L0 13.7zM7.3 8.3H16V16l-8.7-1.2z" />
    </svg>
  );
}

export function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a href={site.downloadUrl} download={site.downloadFileName} className={`btn btn-primary ${className}`}>
      <WindowsLogo />
      Download for Windows
    </a>
  );
}

/** Windows available, macOS and Linux coming soon. */
export function PlatformBadges({ withNotify = false }: { withNotify?: boolean }) {
  return (
    <ul className="flex flex-wrap items-center gap-2 text-sm" aria-label="Platforms">
      <li className="inline-flex items-center gap-2 rounded-full border border-line bg-elev px-3 py-1.5">
        <WindowsLogo className="text-accent-text" />
        <span className="font-medium">Windows 10 &amp; 11</span>
        <span className="text-ok">Available</span>
      </li>
      {(["macOS", "Linux"] as const).map((os) => (
        <li key={os} className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-3 py-1.5 text-muted">
          <span className="font-medium text-fg">{os}</span>
          <span>Coming soon</span>
          {withNotify && (
            <WaitlistButton
              label="Notify me"
              os={os}
              plan="free"
              source="notify"
              title={`Notify me when Sky Bridge for ${os} is ready`}
              subtitle={`Sky Bridge for ${os} is coming soon. Leave your email and we will tell you when it is available.`}
              className="link text-sm font-medium"
            />
          )}
        </li>
      ))}
    </ul>
  );
}

export function SectionHeading({ eyebrow, title, lead, center = false }: { eyebrow?: string; title: string; lead?: React.ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
    </div>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 font-semibold text-accent-text">
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}

export function Steps({ items }: { items: { title: string; body: React.ReactNode }[] }) {
  return (
    <ol className="space-y-4">
      {items.map((s, i) => (
        <li key={s.title} className="card flex gap-4 p-5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-sm font-bold text-accent-ink">
            {i + 1}
          </span>
          <div>
            <h3 className="font-semibold">{s.title}</h3>
            <div className="mt-1 text-muted">{s.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Callout({ title, children, tone = "accent" }: { title: string; children: React.ReactNode; tone?: "accent" | "neutral" }) {
  return (
    <div className={`rounded-xl border p-5 ${tone === "accent" ? "border-accent/50 bg-accent-soft" : "border-line bg-elev"}`}>
      <p className="font-semibold">{title}</p>
      <div className="mt-1 text-muted">{children}</div>
    </div>
  );
}

/** Simple line icons, 24px grid, stroke = currentColor. */
export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const paths: Record<IconName, React.ReactNode> = {
    speed: (
      <>
        <path {...p} d="M4 16a8 8 0 1116 0" />
        <path {...p} d="M12 16l4-5" />
        <path {...p} d="M3 19h18" />
      </>
    ),
    lock: (
      <>
        <rect {...p} x="5" y="10.5" width="14" height="10" rx="2" />
        <path {...p} d="M8 10.5V7.5a4 4 0 018 0v3" />
      </>
    ),
    consent: (
      <>
        <rect {...p} x="3" y="4" width="18" height="13" rx="2" />
        <path {...p} d="M3 8h18" />
        <path {...p} d="M8.5 12.5l2 2 4-4" />
        <path {...p} d="M9 21h6" />
      </>
    ),
    sharp: (
      <>
        <path {...p} d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4" />
        <rect {...p} x="8.5" y="8.5" width="7" height="7" />
      </>
    ),
    monitors: (
      <>
        <rect {...p} x="2" y="5" width="9" height="7" rx="1" />
        <rect {...p} x="13" y="5" width="9" height="7" rx="1" />
        <path {...p} d="M6.5 12v3M17.5 12v3M4 18h5M15 18h5" />
      </>
    ),
    box: (
      <>
        <path {...p} d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
        <path {...p} d="M12 12l8-4.5M12 12L4 7.5M12 12v9" />
      </>
    ),
    sound: (
      <>
        <path {...p} d="M4 10v4h3l5 4V6L7 10z" />
        <path {...p} d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" />
      </>
    ),
    mic: (
      <>
        <rect {...p} x="9" y="3" width="6" height="11" rx="3" />
        <path {...p} d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21" />
      </>
    ),
    camera: (
      <>
        <rect {...p} x="3" y="6.5" width="13" height="11" rx="2" />
        <path {...p} d="M16 10.5l5-3v9l-5-3" />
      </>
    ),
    key: (
      <>
        <circle {...p} cx="8" cy="15" r="4" />
        <path {...p} d="M11 12l8-8M16 7l2 2M14 9l2 2" />
      </>
    ),
    hand: (
      <>
        <path {...p} d="M8 13V5.5a1.5 1.5 0 013 0V11M11 10V4.5a1.5 1.5 0 013 0V11M14 10.5V6a1.5 1.5 0 013 0v7.5a6.5 6.5 0 01-6.5 6.5h-.3A5.5 5.5 0 015.5 18L3.6 14.7a1.5 1.5 0 012.5-1.6L8 15" />
      </>
    ),
    refresh: (
      <>
        <path {...p} d="M20 11a8 8 0 00-14.6-4.5L4 8" />
        <path {...p} d="M4 4v4h4" />
        <path {...p} d="M4 13a8 8 0 0014.6 4.5L20 16" />
        <path {...p} d="M20 20v-4h-4" />
      </>
    ),
    pointer: (
      <path {...p} d="M5 3l14 7-6 2-2 6z" />
    ),
    eye: (
      <>
        <path {...p} d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <circle {...p} cx="12" cy="12" r="3" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}

export type IconName =
  | "speed"
  | "lock"
  | "consent"
  | "sharp"
  | "monitors"
  | "box"
  | "sound"
  | "mic"
  | "camera"
  | "key"
  | "hand"
  | "refresh"
  | "pointer"
  | "eye";
