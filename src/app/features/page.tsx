import type { Metadata } from "next";
import Link from "next/link";
import { Icon, PageHeader, type IconName } from "@/components/ui";
import { SkyBridgeIcon } from "@/components/Logo";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "How Sky Bridge stays responsive on slow internet, keeps sessions end-to-end encrypted, asks for approval once and remembers it, ends everything with one hotkey, and shares every monitor.",
  path: "/features/",
});

function Feature({
  id,
  icon,
  title,
  children,
  diagram,
}: {
  id: string;
  icon: IconName;
  title: string;
  children: React.ReactNode;
  diagram: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="grid items-center gap-8 border-b border-line py-14 last:border-0 lg:grid-cols-2 lg:gap-14">
      <div>
        <Icon name={icon} className="h-8 w-8 text-accent-text" />
        <h2 id={`${id}-t`} className="mt-4 text-2xl font-extrabold sm:text-3xl">
          {title}
        </h2>
        <div className="prose-vatt mt-4">{children}</div>
      </div>
      <figure className="card p-5 sm:p-6" aria-hidden="true">
        {diagram}
      </figure>
    </section>
  );
}

function Lane({ label, items, tone }: { label: string; items: string[]; tone: "fast" | "slow" }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{label}</p>
      <div className="mt-2 flex gap-1.5 overflow-hidden">
        {items.map((it, i) => (
          <span
            key={i}
            className={`shrink-0 rounded px-2 py-1 font-mono text-[11px] ${
              tone === "fast" ? "bg-accent text-accent-ink" : "border border-line bg-bg text-muted"
            }`}
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="What Sky Bridge does, and how."
        lead="Every feature on this page is in the current Windows app."
      />
      <div className="container-x">
        <nav aria-label="On this page" className="flex flex-wrap gap-2 pt-8 text-sm">
          {[
            ["speed", "Slow internet"],
            ["encryption", "Encryption"],
            ["consent", "Consent"],
            ["picture", "Picture"],
            ["monitors", "Monitors"],
            ["no-install", "No install"],
            ["meeting", "Meeting mode"],
            ["convenience", "Convenience"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-line px-3 py-1.5 text-muted hover:text-fg">
              {label}
            </a>
          ))}
        </nav>

        <Feature
          id="speed"
          icon="speed"
          title="Responsive on slow internet"
          diagram={
            <div className="space-y-5">
              <Lane label="Sent first" items={["click", "key", "sound", "move", "key", "sound"]} tone="fast" />
              <Lane label="Then screen updates" items={["frame", "frame", "frame", "frame"]} tone="slow" />
              <p className="text-sm text-muted">Queues stay short, so a click is never stuck behind a backlog of frames.</p>
            </div>
          }
        >
          <p>
            On a slow link, the screen is the heavy part. Sky Bridge sends your <strong>mouse, keyboard and sound ahead
            of screen updates</strong>, so input does not wait behind pictures.
          </p>
          <p>
            Sky Bridge measures the link and <strong>keeps queues short</strong>. Clicks stay responsive even on about
            1 Mbit/s. Picture quality adapts automatically to what the link can carry.
          </p>
        </Feature>

        <Feature
          id="encryption"
          icon="lock"
          title="End-to-end encrypted"
          diagram={
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-sm">
              <div className="rounded-lg border border-line bg-bg p-3 font-semibold">You</div>
              <div className="flex flex-col items-center px-1">
                <span className="rounded-md border border-dashed border-line px-2 py-1 font-mono text-[11px] text-muted">relay</span>
                <span className="mt-1 text-[11px] text-muted">sees who and when</span>
              </div>
              <div className="rounded-lg border border-line bg-bg p-3 font-semibold">Them</div>
              <div className="col-span-3 mt-3 flex items-center gap-2 rounded-md bg-accent-soft px-3 py-2 text-left text-[13px]">
                <Icon name="lock" className="h-4 w-4 shrink-0 text-accent-text" />
                Screen, sound and input are encrypted from end to end.
              </div>
            </div>
          }
        >
          <p>
            Sessions use the <strong>Noise protocol framework</strong>. The password is stretched with{" "}
            <strong>Argon2</strong> into the key, so the relay server that passes traffic between the two computers
            cannot read the session or guess the password.
          </p>
          <p>
            <Link href="/security/" className="link">
              Read the security overview
            </Link>
          </p>
        </Feature>

        <Feature
          id="consent"
          icon="consent"
          title="Allow once, remembered after that"
          diagram={
            <div className="space-y-4">
              <div className="rounded-lg border border-line bg-bg p-4">
                <p className="text-sm font-semibold">Someone from 203.0.113.7 knows your password and wants to control this computer. Allow?</p>
                <p className="mt-1 text-xs text-muted">If you allow it, this viewer is remembered and not asked about again.</p>
                <div className="mt-3 flex gap-2">
                  <span className="rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-accent-ink">Allow</span>
                  <span className="rounded-md border border-line px-3 py-1.5 text-sm">Reject</span>
                </div>
              </div>
              <div className="rounded-lg border border-line bg-bg p-3 text-[13px]">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Approved viewers</p>
                <p className="mt-2 font-mono">9F3A-C2D1 · from 203.0.113.7 · since 2026-12-11</p>
                <span className="mt-2 inline-block rounded border border-line px-2 py-0.5 text-xs">Remove</span>
              </div>
              <p className="text-xs text-muted">Example values. Wording in the app may differ.</p>
            </div>
          }
        >
          <p>
            Knowing the password is not enough on its own. The first time a viewer connects, the person at the shared
            computer must click <strong>Allow</strong>. That viewer is then remembered by its key, and connects again
            with the password <strong>without another prompt</strong>. Anyone else who has the password is still asked
            about.
          </p>
          <p>
            For a trusted team, access should not keep interrupting the person being helped, so the host shows
            <strong> no popup, banner or session bar</strong> while an authorized viewer is connected. Control stays with
            the owner through one thing: the <strong>emergency hotkey</strong>,{" "}
            <span className="kbd">Ctrl</span>+<span className="kbd">Shift</span>+<span className="kbd">F12</span> (or a
            combination you choose). It ends every session at once and stops remote input. The computer keeps running,
            and a viewer only comes back when someone clicks Connect again.
          </p>
          <p>
            Approved viewers are listed in the Sky Bridge window, each with a <strong>Remove</strong> button. Remove one
            and it must be allowed again the next time it connects.
          </p>
          <p>
            Their own mouse and keyboard <strong>always take priority</strong> over the remote person’s.
          </p>
        </Feature>

        <Feature
          id="picture"
          icon="sharp"
          title="A sharp picture"
          diagram={
            <div className="grid grid-cols-3 gap-1.5">
              {Array.from({ length: 9 }, (_, i) => (
                <div
                  key={i}
                  className={`flex h-14 items-center justify-center rounded font-mono text-[10px] ${
                    i === 4 || i === 1 ? "border border-dashed border-line text-muted" : "bg-accent-soft text-accent-text"
                  }`}
                >
                  {i === 4 || i === 1 ? "changing" : "sharp"}
                </div>
              ))}
            </div>
          }
        >
          <p>
            Picture quality adapts automatically. When parts of the screen <strong>stop changing</strong>, Sky Bridge
            resends them sharply, so text you are reading cleans up on its own.
          </p>
          <p>
            In <strong>full-screen mode</strong>, the remote screen is shown pixel for pixel when the screen sizes
            match.
          </p>
        </Feature>

        <Feature
          id="monitors"
          icon="monitors"
          title="All monitors"
          diagram={
            <div className="flex items-end justify-center gap-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex flex-col items-center">
                  <div className="flex h-16 w-24 items-center justify-center rounded-md border-2 border-accent-text font-mono text-sm sm:w-28">
                    {n}
                  </div>
                  <div className="h-3 w-1 bg-line" />
                  <div className="h-1 w-10 rounded bg-line" />
                </div>
              ))}
            </div>
          }
        >
          <p>Every monitor on the remote computer is shared, not just the main one.</p>
        </Feature>

        <Feature
          id="no-install"
          icon="box"
          title="No installer, no sign-up"
          diagram={
            <div className="flex items-center gap-4">
              <SkyBridgeIcon size={64} />
              <div className="font-mono text-sm">
                <p>{site.downloadFileName}</p>
                <p className="text-muted">about 4 MB · Windows 10 and 11</p>
              </div>
            </div>
          }
        >
          <p>
            Sky Bridge is a single small <strong>.exe</strong>, about 4 MB, for Windows 10 and 11. There is no installer
            and no account to create. Each computer gets a 9-digit ID, and you set your <strong>own password</strong>: it
            is stored sealed with Windows DPAPI and stays until you change it. Sky Bridge runs in the tray, can start
            with Windows, and only one copy runs at a time.
          </p>
        </Feature>

        <Feature
          id="meeting"
          icon="mic"
          title="Meeting mode"
          diagram={
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-3 rounded-lg border border-line bg-bg p-3">
                <Icon name="sound" className="h-5 w-5 text-accent-text" /> Hear the remote meeting
              </li>
              <li className="flex items-center gap-3 rounded-lg border border-line bg-bg p-3">
                <Icon name="mic" className="h-5 w-5 text-accent-text" /> Speak with your microphone
              </li>
            </ul>
          }
        >
          <p>
            Hear the remote computer’s sound, for example a Zoom, Teams or Meet call running there. Speak into that
            meeting with your own microphone, with echo cancellation and noise suppression (needs the free VB-Cable
            installed once on the remote computer).
          </p>
        </Feature>

        <Feature
          id="convenience"
          icon="pointer"
          title="Small things that help"
          diagram={
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {["Local-feeling pointer", "Start with Windows", "Tray icon", "Configurable emergency hotkey"].map((t) => (
                <li key={t} className="rounded-lg border border-line bg-bg p-3">
                  {t}
                </li>
              ))}
            </ul>
          }
        >
          <ul>
            <li>A pointer that feels local.</li>
            <li>Start with Windows, and a tray icon with a Disconnect everyone item.</li>
            <li>Copy buttons for the ID and the password, and an eye button to show or hide it.</li>
            <li>The emergency hotkey can be any combination you choose.</li>
          </ul>
        </Feature>
      </div>
    </>
  );
}
