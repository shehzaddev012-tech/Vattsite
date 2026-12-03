import { ogPages, renderOg, type OgSlug } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ogPages).map((slug) => ({ image: `${slug}.png` }));
}

export async function GET(_req: Request, ctx: { params: Promise<{ image: string }> }) {
  const { image } = await ctx.params;
  const slug = image.replace(/\.png$/, "") as OgSlug;
  const [title, subtitle] = ogPages[slug];
  return renderOg(title, subtitle);
}
