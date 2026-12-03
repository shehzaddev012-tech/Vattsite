import type { Metadata } from "next";
import { site } from "@/config/site";
import { ogImagePath, ogPages, type OgSlug } from "@/lib/og";

/**
 * Per-page metadata: title, description, canonical URL, Open Graph and
 * Twitter card. The image is the page's PNG from /og/<slug>.png, where the
 * slug is the first path segment ("home" for "/").
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const seg = path.split("/").filter(Boolean)[0] ?? "home";
  const slug: OgSlug = seg in ogPages ? (seg as OgSlug) : "home";
  const image = {
    url: ogImagePath(slug),
    width: 1200,
    height: 630,
    alt: ogPages[slug][0],
    type: "image/png",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} · ${site.name}`,
      description,
      url: path,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
      images: [image.url],
    },
  };
}
