import { ImageResponse } from "next/og";
import { bridgeGlyph } from "@/components/Logo";

export const dynamic = "force-static";
export const dynamicParams = false;

/** PNG icons for iOS and the web manifest, rendered at build time. */
const sizes: Record<string, number> = {
  "apple-touch-icon.png": 180,
  "icon-192.png": 192,
  "icon-512.png": 512,
};

export function generateStaticParams() {
  return Object.keys(sizes).map((icon) => ({ icon }));
}

export async function GET(_req: Request, ctx: { params: Promise<{ icon: string }> }) {
  const { icon } = await ctx.params;
  const size = sizes[icon];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#2f6fed" }}>
        <svg width={size} height={size} viewBox="0 0 32 32">
          {bridgeGlyph()}
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
