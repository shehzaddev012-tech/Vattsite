import Link from "next/link";
import type { Metadata } from "next";
import { AppMock } from "@/components/AppMock";
import { ArrowLink, DownloadButton, Icon, PlatformBadges, SectionHeading, type IconName } from "@/components/ui";
import { SkyBridgeIcon } from "@/components/Logo";
import { formatPrice, plans, pricingNote } from "@/config/pricing";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Fast, private remote desktop for Windows",
    description: site.description,
    path: "/",
  }),
  title: { absolute: `${site.name} · Fast, private remote desktop for Windows` },
};

const features: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "speed",
    title: "Quick on slow internet",
    body: "Mouse, keyboard and sound go ahead of screen updates. Sky Bridge keeps queues short, so clicks stay responsive even on about 1 Mbit/s.",
  },
  {
    icon: "lock",
    title: "End-to-end encrypted",
    body: "Built on the Noise protocol framework. The relay server cannot read your session or guess the password.",
  },
  {
    icon: "consent",
    title: "Allow once, then remembered",
    body: "The first time someone connects, the person at that computer clicks Allow. Approved viewers connect again with the password without another prompt, and can be removed at any time.",
  },
  {
    icon: "sharp",
    title: "Sharp full-screen picture",
    body: "Quality adapts to the link. Parts that stop changing are resent sharply. Full screen is pixel for pixel when sizes match.",
  },
  {
    icon: "monitors",
    title: "All monitors",
    body: "Every monitor on the remote computer is shared.",
  },
  {
    icon: "box",
    title: "No install, no sign-up",
    body: "One small .exe for Windows 10 and 11. Open it, set your own password, and you are ready. It runs quietly in the tray.",
  },
];

export default function Home() {
  const pro = plans.find((p) => p.id === "pro");
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-x relative grid items-center gap-14 pb-24 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-28">
          <div className="fade-up">
            <p className="eyebrow">Remote desktop for Windows</p>
            <h1 className="mt-4 text-[2.5rem] leading-[1.05] font-extrabold sm:text-6xl">
              Remote desktop that keeps up on slow internet,{" "}
              <span className="text-accent-text">stays private</span>, and stays under your control.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Share a 9-digit ID and your password. They click Allow once. You are in, end-to-end encrypted, with
              a single {site.downloadSizeMB} MB app and no account.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <DownloadButton />
              <Link href="/pricing/" className="btn btn-secondary">
                See pricing
              </Link>
            </div>
            <div className="mt-6">
              <PlatformBadges />
            </div>
          </div>
          <div className="sm:pb-6">
            <AppMock />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-sunk py-20" aria-label="How it works">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Three steps. No accounts." />
          <ol className="mt-10 grid gap-5 md:grid-cols-3" id="how-steps">
            {[
              { t: "Open Sky Bridge", b: `Run ${site.downloadFileName} on both computers. Each one shows its own ID, and you set your own password that stays until you change it.` },
              { t: "Share ID and password", b: "Copy the ID with one click and send it with the password. The other person types them in and presses Connect." },
              { t: "They click Allow, once", b: "Nothing is shared until the person at that computer agrees. Next time, the same viewer connects straight away." },
            ].map((s, i) => (
              <li key={s.t} className="card p-6">
                <span className="font-mono text-sm font-bold text-accent-text">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-muted">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="py-24" aria-labelledby="features-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">Features</p>
              <h2 id="features-title" className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Small app. Careful engineering.
              </h2>
            </div>
            <ArrowLink href="/features/">All features</ArrowLink>
          </div>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <li key={f.title} className="bg-elev p-6">
                <Icon name={f.icon} className="h-7 w-7 text-accent-text" />
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Meeting mode */}
      <section className="relative overflow-hidden border-y border-line bg-sunk py-24" aria-labelledby="meet-title">
        <div className="container-x max-w-2xl">
          <p className="eyebrow">Meeting mode</p>
          <h2 id="meet-title" className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Hear and speak into a meeting that runs on the other computer.
          </h2>
          <p className="mt-4 text-lg text-muted">
            The Zoom, Teams or Meet call is open over there. With Sky Bridge you are in it from here.
          </p>
          <ul className="mt-8 space-y-5">
            <li className="flex gap-4">
              <Icon name="sound" className="mt-0.5 h-6 w-6 shrink-0 text-accent-text" />
              <div>
                <h3 className="font-bold">Hear it</h3>
                <p className="text-muted">The remote computer’s sound plays on your computer.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Icon name="mic" className="mt-0.5 h-6 w-6 shrink-0 text-accent-text" />
              <div>
                <h3 className="font-bold">Speak into it</h3>
                <p className="text-muted">
                  Your microphone, with echo cancellation and noise suppression. Needs the free VB-Cable
                  installed once on the remote computer.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Security */}
      <section className="py-24" aria-labelledby="sec-title">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Security</p>
            <h2 id="sec-title" className="mt-2 text-3xl font-extrabold sm:text-4xl">
              The person at the computer stays in charge.
            </h2>
            <p className="mt-4 text-lg text-muted">
              Sky Bridge is built so that nobody gets in by accident, and nobody stays in unnoticed.
            </p>
            <div className="mt-6">
              <ArrowLink href="/security/">How Sky Bridge protects you</ArrowLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { i: "key" as const, t: "Your own password", b: "Set it once; it stays until you change it. Stored sealed with Windows DPAPI, never sent to a server." },
              { i: "lock" as const, t: "Encrypted end to end", b: "Noise protocol, with the password stretched by Argon2 into the key." },
              { i: "hand" as const, t: "Local input wins", b: "Your own mouse and keyboard always take priority over the remote person." },
              { i: "refresh" as const, t: "Emergency hotkey", b: "Ctrl+Shift+F12 (or a combination you choose) ends every session at once and blocks new ones until you resume." },
            ].map((x) => (
              <li key={x.t} className="card p-5">
                <Icon name={x.i} className="h-6 w-6 text-accent-text" />
                <h3 className="mt-3 font-bold">{x.t}</h3>
                <p className="mt-1 text-sm text-muted">{x.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="pb-24" aria-labelledby="price-title">
        <div className="container-x">
          <div className="card flex flex-col gap-8 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow">Pricing</p>
              <h2 id="price-title" className="mt-2 text-3xl font-extrabold">
                Free for personal use.
                {pro && pro.monthly ? ` Pro from ${formatPrice(pro, "monthly").amount} a month.` : ""}
              </h2>
              <p className="mt-3 text-muted">{pricingNote}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/pricing/" className="btn btn-primary">
                See plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden border-t border-line bg-mock py-24 text-mock-fg">
        <div className="container-x relative text-center">
          <SkyBridgeIcon size={56} className="mx-auto" />
          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold sm:text-5xl">
            Download Sky Bridge. Share an ID. Connect.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[#a6aab2]">
            {site.downloadSizeMB} MB, Windows 10 and 11, version {site.downloadVersion}. No installer, no sign-up.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <DownloadButton />
            <Link href="/download/" className="btn border-[#3a3f48] text-mock-fg hover:border-[#6b707b]">
              Download details
            </Link>
          </div>
          <p className="mt-10 text-sm text-[#a6aab2]">
            Made by{" "}
            <a href={site.companyUrl} className="font-semibold text-[#8fb4ff] underline underline-offset-4">
              {site.company}
            </a>
            . Sky Bridge is our first product.
          </p>
        </div>
      </section>
    </>
  );
}
