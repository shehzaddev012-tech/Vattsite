import { Icon, type IconName } from "./ui";

type Lane = {
  icon: IconName;
  label: string;
  dir: "left" | "right";
  remote: string;
  you: string;
};

const lanes: Lane[] = [
  { icon: "sound", label: "Sound", dir: "left", you: "Your speakers or headphones", remote: "Meeting audio" },
  { icon: "mic", label: "Microphone", dir: "right", you: "Your microphone", remote: "“CABLE Output” mic" },
  { icon: "camera", label: "Camera", dir: "right", you: "Your webcam", remote: "“Vatt Camera”" },
];

/** Two computers and what travels between them in meeting mode. */
export function MeetingDiagram() {
  return (
    <figure className="card overflow-hidden p-4 sm:p-6">
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 sm:gap-4">
        <Computer title="Your computer" sub="Vatt window" />
        <div className="w-px" aria-hidden />
        <Computer title="Remote computer" sub="Zoom, Teams or Meet" accent />
      </div>
      <ul className="mt-4 space-y-2.5">
        {lanes.map((l) => (
          <li key={l.label} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
            <span className="rounded-lg border border-line bg-bg px-2.5 py-2 text-xs sm:text-sm">{l.you}</span>
            <span className="flex min-w-[5.5rem] flex-col items-center sm:min-w-[9rem]">
              <span className="flex items-center gap-1.5 text-xs font-semibold sm:text-sm">
                <Icon name={l.icon} className="h-4 w-4 text-accent-text" />
                {l.label}
              </span>
              <Arrow dir={l.dir} />
            </span>
            <span className="rounded-lg border border-accent/50 bg-accent-soft px-2.5 py-2 text-xs sm:text-sm">{l.remote}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-muted">
        Everything between the two computers is end-to-end encrypted. The microphone needs VB-Cable on the
        remote computer; the camera needs Windows 11 there.
      </figcaption>
    </figure>
  );
}

function Computer({ title, sub, accent = false }: { title: string; sub: string; accent?: boolean }) {
  return (
    <div className="flex flex-col items-center text-center">
      <svg viewBox="0 0 64 48" className="h-12 w-16" aria-hidden>
        <rect x="4" y="4" width="56" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="2.5" className={accent ? "text-accent-text" : "text-muted"} />
        <path d="M24 44h16M32 36v8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={accent ? "text-accent-text" : "text-muted"} />
      </svg>
      <p className="mt-1 text-sm font-semibold">{title}</p>
      <p className="text-xs text-muted">{sub}</p>
    </div>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 120 12" className="mt-1 h-3 w-full" preserveAspectRatio="none" aria-hidden>
      <path
        d={dir === "right" ? "M2 6h112M108 1l6 5-6 5" : "M118 6H6M12 1L6 6l6 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={undefined}
        className="text-accent-text"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
