import type { Metadata } from "next";
import { Icon, PageHeader, type IconName } from "@/components/ui";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Security",
  description:
    "How Sky Bridge protects a session: your own permanent password, end-to-end encryption with Noise and Argon2, approval on the first connection, an emergency hotkey, local priority, and a lockout against guessing.",
  path: "/security/",
});

const sections: { id: string; icon: IconName; title: string; body: React.ReactNode }[] = [
  {
    id: "id-password",
    icon: "key",
    title: "An ID from Sky Bridge, a password from you",
    body: (
      <>
        <p>
          Each computer gets a <strong>9-digit ID</strong> from Sky Bridge. The <strong>password is yours</strong>: set it
          in the Sky Bridge window (8 to 24 letters and digits) and it stays exactly as it is, across sessions and
          restarts, until you change it. Changing it asks for the current password first.
        </p>
        <p>
          The password is stored sealed with Windows DPAPI for your Windows account and never leaves the computer. To
          connect, the other person needs both the ID and the password.
        </p>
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
    title: "The first connection needs an Allow",
    body: (
      <>
        <p>
          A viewer that knows the password is still not let in on its own. The first time it connects, the person at
          the shared computer must click <strong>Allow</strong>. Sky Bridge then remembers that viewer by its key (the
          same key it proved in the encrypted handshake), so it can connect again with the password without another
          prompt.
        </p>
        <p>
          Approval is specific to that viewer. A different computer that knows the password is asked about separately.
          Every approved viewer is listed in the window and can be <strong>removed</strong> at any time; it is then
          asked about again.
        </p>
      </>
    ),
  },
  {
    id: "emergency-hotkey",
    icon: "hand",
    title: "One emergency disconnect, always available",
    body: (
      <>
        <p>
          This is a tool for a trusted team, so an authorized teammate should not face popups or banners on every
          connection. Sky Bridge shows <strong>no session bar, notification or connected-user display</strong> on the
          host while an approved viewer is connected.
        </p>
        <p>
          Control stays with the owner through the <strong>emergency hotkey</strong>,{" "}
          <span className="kbd">Ctrl</span>+<span className="kbd">Shift</span>+<span className="kbd">F12</span> (changeable
          in the window). Pressing it ends every session immediately and stops remote screen, mouse and keyboard. The
          computer keeps running, nothing reconnects on its own, and a viewer comes back only when someone clicks Connect
          again. The tray menu has the same Disconnect everyone action.
        </p>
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
    title: "Guessing is slowed down",
    body: (
      <p>
        Every wrong password costs a second, and after <strong>five wrong passwords in a row</strong> the computer
        refuses connections for a minute. The password itself never changes on its own: only you change it.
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
