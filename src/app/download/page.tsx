import type { Metadata } from "next";
import Link from "next/link";
import { Callout, DownloadButton, PageHeader, PlatformBadges, Steps } from "@/components/ui";
import { WaitlistForm } from "@/components/WaitlistForm";
import { hasChecksum, site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Download for Windows",
  description: `Download Vatt ${site.downloadVersion} for Windows 10 and 11. A single ${site.downloadSizeMB} MB .exe, no installer and no sign-up.`,
  path: "/download/",
});

export default function DownloadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Download"
        title="Vatt for Windows"
        lead={`One small .exe, about ${site.downloadSizeMB} MB. No installer and no sign-up.`}
      />

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-14">
          {/* Download box */}
          <section aria-labelledby="dl" className="card p-6 sm:p-8">
            <h2 id="dl" className="text-2xl font-bold">
              Download
            </h2>
            <div className="mt-5">
              <DownloadButton className="w-full sm:w-auto" />
            </div>
            <dl className="mt-6 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[auto_1fr]">
              <dt className="text-muted">File</dt>
              <dd className="font-mono">{site.downloadFileName}</dd>
              <dt className="text-muted">Version</dt>
              <dd className="font-mono">{site.downloadVersion}</dd>
              <dt className="text-muted">Size</dt>
              <dd className="font-mono">about {site.downloadSizeMB} MB</dd>
              <dt className="text-muted">SHA-256</dt>
              <dd className="font-mono break-all">
                {hasChecksum ? site.downloadSha256 : <span className="text-muted">Not published yet for this build.</span>}
              </dd>
            </dl>
            {hasChecksum && (
              <p className="mt-5 text-sm text-muted">
                To check the file, run this in PowerShell in your Downloads folder and compare the result:
                <code className="mt-2 block overflow-x-auto rounded-lg border border-line bg-bg p-3 font-mono text-[13px] text-fg">
                  Get-FileHash .\{site.downloadFileName} -Algorithm SHA256
                </code>
              </p>
            )}
          </section>

          {/* First run */}
          <section aria-labelledby="first-run">
            <h2 id="first-run" className="text-2xl font-bold">
              First run
            </h2>
            <div className="mt-6">
              <Steps
                items={[
                  { title: "Download vatt.exe", body: "Save it anywhere, for example your Desktop. There is nothing to install." },
                  {
                    title: "Open it",
                    body: (
                      <>
                        Windows may show <strong>“Windows protected your PC”</strong>. Click <strong>More info</strong>, then{" "}
                        <strong>Run anyway</strong>. See the note below for why.
                      </>
                    ),
                  },
                  {
                    title: "Share your ID and password",
                    body: "Vatt shows a 9-digit ID and a 12-character password for this computer. Use the copy buttons to send them to the person who will connect.",
                  },
                  {
                    title: "Or connect to someone else",
                    body: "Type their ID and password and press Connect. They click Yes on their side, and you see their screen.",
                  },
                ]}
              />
            </div>
            <div className="mt-6">
              <Callout title="Why does Windows warn me?">
                <p>
                  Vatt is new and not yet code-signed, so Windows SmartScreen does not recognise it and may warn
                  you. Click <strong>More info → Run anyway</strong> to start it.
                  {hasChecksum && " You can compare the SHA-256 checksum above to make sure the file is the one we published."}
                </p>
              </Callout>
            </div>
          </section>

          {/* Meeting mode setup */}
          <section aria-labelledby="meet-setup">
            <h2 id="meet-setup" className="text-2xl font-bold">
              Set up meeting mode
            </h2>
            <p className="mt-3 text-muted">
              Your microphone and camera each need one step, done once, on the{" "}
              <strong className="text-fg">remote computer</strong>.
            </p>
            <div className="mt-6">
              <Steps
                items={[
                  {
                    title: "Microphone: install VB-Cable",
                    body: (
                      <>
                        Install the free{" "}
                        <a href={site.vbCableUrl} className="link" rel="noopener">
                          VB-Cable
                        </a>{" "}
                        once on the remote computer. In the meeting app there, choose <strong>“CABLE Output”</strong> as the
                        microphone.
                      </>
                    ),
                  },
                  {
                    title: "Camera: Install Vatt Camera (Windows 11)",
                    body: (
                      <>
                        On a Windows 11 remote computer, use the <strong>Install Vatt Camera</strong> button in Vatt once. In
                        the meeting app there, choose <strong>“Vatt Camera”</strong> as the camera.
                      </>
                    ),
                  },
                ]}
              />
            </div>
            <p className="mt-4">
              <Link href="/meetings/" className="link">
                More about meeting mode
              </Link>
            </p>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          <section aria-labelledby="req" className="card p-6">
            <h2 id="req" className="text-lg font-bold">
              System requirements
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <strong>Windows 10 or 11</strong>
                <span className="block text-muted">On both computers.</span>
              </li>
              <li>
                <strong>An internet connection</strong>
                <span className="block text-muted">Clicks stay responsive even on about 1 Mbit/s.</span>
              </li>
              <li>
                <strong>Meeting microphone</strong>
                <span className="block text-muted">VB-Cable installed once on the remote computer.</span>
              </li>
              <li>
                <strong>Meeting camera</strong>
                <span className="block text-muted">Windows 11 and a one-time camera install on the remote computer.</span>
              </li>
            </ul>
          </section>

          <section aria-labelledby="other-os" className="card p-6">
            <h2 id="other-os" className="text-lg font-bold">
              macOS and Linux
            </h2>
            <p className="mt-2 text-sm text-muted">
              Both are coming soon. They are not available yet. Leave your email and we will tell you when your
              version is ready.
            </p>
            <div className="mt-4">
              <PlatformBadges />
            </div>
            <div className="mt-6">
              <WaitlistForm defaultOs="macOS" defaultPlan="free" source="notify" submitLabel="Notify me" />
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
