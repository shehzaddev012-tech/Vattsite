/**
 * Every domain, URL, email and download detail for the site lives here.
 * Change values in this file only; components read from it.
 */
export const site = {
  /** Product name. */
  name: "Vatt",
  /** Company that makes Vatt. */
  company: "Reborn",
  /** Company website ("made by Reborn" links go here). */
  companyUrl: "https://reborn.trademint.online",
  /** Where this site is served. Used for canonical URLs, sitemap and OG tags. */
  productUrl: "https://vatt.trademint.online",

  /**
   * Download link for the Windows app. Relative: the file is uploaded to the
   * same server, next to the built site, at /download/vatt.exe.
   */
  downloadUrl: "/download/vatt.exe",
  downloadFileName: "vatt.exe",
  downloadVersion: "0.1.0",
  downloadSizeMB: 4,
  /** SHA-256 of the current vatt.exe. "TODO" hides the value on the download page. */
  downloadSha256: "a3ecd1d42bc46a4ed9b638b910addde655d469f13df657ab03b70dc788f9a287",

  // TODO(owner): replace with the real contact address before launch.
  contactEmail: "hello@trademint.online",

  /**
   * Form endpoint for the waitlist and "Notify me" forms, for example
   * https://formspree.io/f/xxxx or a Getform URL. The form is POSTed as JSON.
   * Empty string = no endpoint; the form opens the visitor's email app
   * (mailto: contactEmail) instead.
   */
  waitlistEndpoint: "",

  /**
   * Privacy-friendly analytics, off by default. Set plausibleDomain to the
   * site's domain (e.g. "vatt.trademint.online") to load Plausible.
   */
  analytics: {
    plausibleDomain: "",
    plausibleScript: "https://plausible.io/js/script.js",
  },

  /** External links. */
  vbCableUrl: "https://vb-audio.com/Cable/",

  /** Short descriptions reused in metadata. */
  tagline: "Remote desktop that stays quick on slow internet, stays private, and joins your meetings.",
  description:
    "Vatt is a small, end-to-end encrypted remote desktop app for Windows. No installer, no sign-up. Responsive on slow internet, and it can bring your sound, microphone and camera into a meeting running on the other computer.",
} as const;

export type Site = typeof site;

/** Whether the SHA-256 in config is a real value. */
export const hasChecksum = /^[a-fA-F0-9]{64}$/.test(site.downloadSha256);

/** Absolute URL for a path on this site. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, site.productUrl).toString();
}
