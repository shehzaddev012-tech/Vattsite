import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

export const dynamic = "force-static";

const routes = [
  { path: "/", priority: 1 },
  { path: "/download/", priority: 0.9 },
  { path: "/features/", priority: 0.8 },
  { path: "/meetings/", priority: 0.8 },
  { path: "/security/", priority: 0.8 },
  { path: "/pricing/", priority: 0.8 },
  { path: "/help/", priority: 0.6 },
  { path: "/privacy/", priority: 0.3 },
  { path: "/terms/", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
