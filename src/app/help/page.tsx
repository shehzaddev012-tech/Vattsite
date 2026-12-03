import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Steps } from "@/components/ui";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Help",
  description:
    "Getting started with Vatt, and fixes for common problems: ID not online, wrong password, Windows warning, no sound into the meeting, camera not listed.",
  path: "/help/",
});

const problems: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "id-not-online",
    title: "“ID not online”",
    body: (
      <ul>
        <li>Make sure Vatt is open on the other computer. Turning on “start with Windows” there keeps it ready after a restart, and the tray icon shows it is running.</li>
        <li>Check the 9-digit ID again. Ask them to use the copy button and send it as text.</li>
        <li>Check that both computers are connected to the internet.</li>
      </ul>
    ),
  },
  {
    id: "wrong-password",
    title: "“Wrong password”",
    body: (
      <ul>
        <li>The password is 12 characters, made by Vatt. Copy and paste it instead of typing it from a photo or a call.</li>
        <li>
          After <strong>five wrong passwords in a row</strong>, Vatt replaces the password automatically. Ask the other
          person for the new one shown in their Vatt window.
        </li>
      </ul>
    ),
  },
  {
    id: "windows-warning",
    title: "Windows warning (SmartScreen)",
    body: (
      <>
        <p>
          Vatt is new and not yet code-signed, so Windows SmartScreen may show “Windows protected your PC”. Click{" "}
          <strong>More info</strong>, then <strong>Run anyway</strong>.
        </p>
        <p>
          Only download Vatt from the <Link href="/download/" className="link">download page</Link>, where you can also
          check the SHA-256 checksum when it is published.
        </p>
      </>
    ),
  },
  {
    id: "no-sound",
    title: "No sound into the meeting",
    body: (
      <ul>
        <li>
          Install the free{" "}
          <a href={site.vbCableUrl} className="link" rel="noopener">
            VB-Cable
          </a>{" "}
          on the remote computer (once).
        </li>
        <li>In the meeting app on the remote computer, choose <strong>“CABLE Output”</strong> as the microphone.</li>
        <li>Check that your own microphone works on your computer.</li>
        <li>Use headphones so the meeting’s sound does not loop back into your microphone.</li>
      </ul>
    ),
  },
  {
    id: "camera",
    title: "Camera not listed",
    body: (
      <ul>
        <li>“Vatt Camera” needs <strong>Windows 11</strong> on the remote computer.</li>
        <li>Use the <strong>Install Vatt Camera</strong> button in Vatt once on the remote computer.</li>
        <li>In the meeting app there, choose <strong>“Vatt Camera”</strong> as the camera. If the app was already open, close and reopen it.</li>
      </ul>
    ),
  },
];

export default function HelpPage() {
  return (
    <>
      <PageHeader eyebrow="Help" title="Help and troubleshooting" lead="Getting started, and fixes for the most common problems." />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_20rem]">
        <div>
          <section aria-labelledby="start">
            <h2 id="start" className="text-2xl font-bold">
              Getting started
            </h2>
            <div className="mt-6">
              <Steps
                items={[
                  {
                    title: "Download and open Vatt on both computers",
                    body: (
                      <>
                        Get it from the <Link href="/download/" className="link">download page</Link>. No installer, no
                        sign-up.
                      </>
                    ),
                  },
                  {
                    title: "Share the ID and password",
                    body: "The person who needs help sends their 9-digit ID and 12-character password. The copy buttons make this easy.",
                  },
                  {
                    title: "Connect",
                    body: "Type the ID and password and press Connect.",
                  },
                  {
                    title: "They click Yes",
                    body: "A red bar on their screen shows the session. They can press Disconnect, or Ctrl+Alt+F12, at any time.",
                  },
                ]}
              />
            </div>
          </section>

          <section aria-labelledby="trouble" className="mt-16">
            <h2 id="trouble" className="text-2xl font-bold">
              Troubleshooting
            </h2>
            <div className="mt-6 space-y-4">
              {problems.map((p) => (
                <section key={p.id} id={p.id} aria-labelledby={`${p.id}-t`} className="card p-6">
                  <h3 id={`${p.id}-t`} className="text-lg font-bold">
                    {p.title}
                  </h3>
                  <div className="prose-vatt mt-2">{p.body}</div>
                </section>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="Troubleshooting topics" className="card p-5">
            <p className="text-sm font-semibold">Problems</p>
            <ul className="mt-3 space-y-2 text-sm">
              {problems.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="text-muted hover:text-fg">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <section id="contact" aria-labelledby="contact-t" className="card mt-6 p-5">
            <h2 id="contact-t" className="text-sm font-semibold">
              Still stuck?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Email us at{" "}
              <a href={`mailto:${site.contactEmail}`} className="link">
                {site.contactEmail}
              </a>
              . Tell us your Windows version and what you see on screen.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
