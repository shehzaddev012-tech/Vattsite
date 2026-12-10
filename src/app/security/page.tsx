import type { Metadata } from "next";
import { Icon, PageHeader, type IconName } from "@/components/ui";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Security",
  description:
    "How Sky Bridge protects a session: generated passwords, end-to-end encryption with Noise and Argon2, consent before access, a visible session bar, local priority, and automatic password change.",
  path: "/security/",
});

const sections: { id: string; icon: IconName; title: string; body: React.ReactNode }[] = [
  {
    id: "id-password",
    icon: "key",
    title: "An ID and a password, made by Sky Bridge",
    body: (
      <>
        <p>
          Each computer gets a <strong>9-digit ID</strong> and a <strong>12-character password</strong>. Sky Bridge
          generates both. You cannot set a weak password, because you do not choose it.
        </p>
        <p>To connect, the other person needs both: they type the ID and password and press Connect.</p>
      </>
    ),
  },
  {
    id: "encryption",
    icon: "lock",
    title: "End-to-end encryption",
    body: (
      <>
        <p>
          A session is encrypted from one computer to the other using the <strong>Noise protocol framework</strong>.
          The password is stretched with <strong>Argon2</strong> into the encryption key.
        </p>
        <p>
          This means the relay server that passes traffic between the two computers cannot read the session, and
          cannot guess the password.
        </p>
      </>
    ),
  },
  {
    id: "consent",
    icon: "consent",
    title: "Nothing happens without a Yes",
    body: (
      <>
        <p>
          By default, the person at the shared computer must click <strong>Yes</strong> before anyone can see or
          control it.
        </p>
        <p>
          Unattended access, where no prompt appears, is an opt-in setting. It is off unless you turn it on, and Sky Bridge
          shows a warning when you do.
        </p>
      </>
    ),
  },
  {
    id: "session-bar",
    icon: "eye",
    title: "A session bar you cannot miss",
    body: (
      <>
        <p>
          While a session runs, a <strong>red bar</strong> on the shared computer shows who is connected. It has a{" "}
          <strong>Disconnect</strong> button, also available as <span className="kbd">Ctrl</span>+
          <span className="kbd">Alt</span>+<span className="kbd">F12</span>.
        </p>
        <p>Only the person at that computer can press it. The remote person cannot press it for them.</p>
      </>
    ),
  },
  {
    id: "local-priority",
    icon: "hand",
    title: "The local person comes first",
    body: (
      <p>
        The mouse and keyboard of the person at the shared computer <strong>always take priority</strong> over the
        remote person’s. If they move the mouse, they are in control.
      </p>
    ),
  },
  {
    id: "password-change",
    icon: "refresh",
    title: "Guessing stops itself",
    body: (
      <p>
        After <strong>five wrong passwords in a row</strong>, Sky Bridge automatically replaces the password. Anyone trying
        to guess has to start again against a new one.
      </p>
    ),
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Security"
        title="Private by design. The person at the computer stays in charge."
        lead="A plain-language overview of how Sky Bridge protects a session."
      />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_20rem]">
        <div>
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="border-b border-line py-10 first:pt-0">
              <div className="flex items-center gap-3">
                <Icon name={s.icon} className="h-7 w-7 text-accent-text" />
                <h2 id={`${s.id}-t`} className="text-2xl font-bold">
                  {s.title}
                </h2>
              </div>
              <div className="prose-vatt mt-4 max-w-2xl">{s.body}</div>
            </section>
          ))}

          <section id="relay" aria-labelledby="relay-t" className="py-10">
            <h2 id="relay-t" className="text-2xl font-bold">
              What the relay server can and cannot see
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Sky Bridge connects the two computers through a relay server. Because the session is end-to-end encrypted, the
              relay only handles what it needs to put the two computers in touch.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="card p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">The relay sees</p>
                <ul className="mt-3 space-y-2">
                  <li>Who connects to whom (the IDs)</li>
                  <li>When they connect</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-accent/60 bg-accent-soft p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-accent-text">The relay never sees</p>
                <ul className="mt-3 space-y-2">
                  <li>Your screen</li>
                  <li>Your sound</li>
                  <li>Anything else inside the session</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page" className="card p-5">
            <p className="text-sm font-semibold">On this page</p>
            <ul className="mt-3 space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted hover:text-fg">
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#relay" className="text-muted hover:text-fg">
                  What the relay can see
                </a>
              </li>
            </ul>
          </nav>
          <p className="mt-6 text-sm text-muted">
            Found a security problem? Email{" "}
            <a href={`mailto:${site.contactEmail}`} className="link">
              {site.contactEmail}
            </a>
            .
          </p>
        </aside>
      </div>
    </>
  );
}
