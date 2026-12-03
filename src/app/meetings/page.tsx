import type { Metadata } from "next";
import { MeetingDiagram } from "@/components/MeetingDiagram";
import { Callout, DownloadButton, Icon, PageHeader, Steps } from "@/components/ui";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Meeting mode",
  description:
    "Hear, speak and appear in a Zoom, Teams or Meet call that runs on the other computer. Your microphone via VB-Cable, your webcam as “Vatt Camera”.",
  path: "/meetings/",
});

export default function MeetingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Meeting mode"
        title="Join the meeting on the other computer, from yours."
        lead="When a Zoom, Teams or Meet call runs on the remote computer, Vatt lets you hear it, speak into it with your microphone, and appear in it with your webcam."
      />

      <div className="container-x py-14">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <section aria-labelledby="who">
            <h2 id="who" className="text-2xl font-bold">
              Who it is for
            </h2>
            <div className="prose-vatt mt-4">
              <p>
                For anyone whose meeting has to run on a different computer than the one in front of them. For
                example, the call is set up on an office PC, and you are at home with your laptop. With meeting mode
                you take part from where you are, instead of only watching the screen.
              </p>
            </div>
            <ul className="mt-8 space-y-4">
              <li className="card flex gap-4 p-5">
                <Icon name="sound" className="h-6 w-6 shrink-0 text-accent-text" />
                <div>
                  <h3 className="font-bold">Sound</h3>
                  <p className="text-muted">You hear the remote computer’s sound, including the meeting.</p>
                </div>
              </li>
              <li className="card flex gap-4 p-5">
                <Icon name="mic" className="h-6 w-6 shrink-0 text-accent-text" />
                <div>
                  <h3 className="font-bold">Microphone</h3>
                  <p className="text-muted">
                    You speak into the meeting with your own microphone, with echo cancellation and noise
                    suppression. Needs the free VB-Cable on the remote computer.
                  </p>
                </div>
              </li>
              <li className="card flex gap-4 p-5">
                <Icon name="camera" className="h-6 w-6 shrink-0 text-accent-text" />
                <div>
                  <h3 className="font-bold">Camera</h3>
                  <p className="text-muted">
                    Your webcam appears in the meeting as “Vatt Camera”. Needs Windows 11 and a one-time camera install
                    on the remote computer.
                  </p>
                </div>
              </li>
            </ul>
          </section>
          <div className="lg:sticky lg:top-24">
            <MeetingDiagram />
          </div>
        </div>

        <section aria-labelledby="setup" className="mt-20 max-w-3xl">
          <h2 id="setup" className="text-2xl font-bold">
            Set it up
          </h2>
          <p className="mt-3 text-muted">The one-time steps happen on the remote computer, the one running the meeting.</p>
          <div className="mt-6">
            <Steps
              items={[
                {
                  title: "Connect with Vatt",
                  body: "Connect to the remote computer as usual with its ID and password. Its sound now plays on your computer.",
                },
                {
                  title: "Install VB-Cable once (for your microphone)",
                  body: (
                    <>
                      On the remote computer, install the free{" "}
                      <a href={site.vbCableUrl} className="link" rel="noopener">
                        VB-Cable
                      </a>
                      . You only do this once.
                    </>
                  ),
                },
                {
                  title: "Install Vatt Camera once (for your webcam, Windows 11)",
                  body: (
                    <>
                      On a Windows 11 remote computer, use the <strong>Install Vatt Camera</strong> button in Vatt. You only
                      do this once.
                    </>
                  ),
                },
                {
                  title: "Pick the devices in the meeting app",
                  body: (
                    <>
                      In Zoom, Teams or Meet on the remote computer, choose <strong>“CABLE Output”</strong> as the microphone
                      and <strong>“Vatt Camera”</strong> as the camera.
                    </>
                  ),
                },
              ]}
            />
          </div>
        </section>

        <section aria-labelledby="tips" className="mt-16 max-w-3xl">
          <h2 id="tips" className="text-2xl font-bold">
            Tips
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Callout title="Use headphones">
              Headphones keep the meeting’s sound from going back into your microphone. Echo cancellation helps, and
              headphones help more.
            </Callout>
            <Callout title="Choose “CABLE Output” as the microphone" tone="neutral">
              Your voice reaches the meeting through VB-Cable. Pick “CABLE Output” in the meeting app’s audio settings
              on the remote computer.
            </Callout>
            <Callout title="Choose “Vatt Camera” as the camera" tone="neutral">
              Pick “Vatt Camera” in the meeting app’s video settings on the remote computer. This needs Windows 11
              there.
            </Callout>
            <Callout title="Something missing?" tone="neutral">
              See{" "}
              <a href="/help/#no-sound" className="link">
                no sound into the meeting
              </a>{" "}
              and{" "}
              <a href="/help/#camera" className="link">
                camera not listed
              </a>
              .
            </Callout>
          </div>
        </section>

        <div className="mt-16">
          <DownloadButton />
        </div>
      </div>
    </>
  );
}
