import { ImageResponse } from "next/og";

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
  const inner = Math.round(size * 0.72);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0c0e",
        }}
      >
        <svg width={inner} height={inner} viewBox="0 0 32 32">
          <path
            d="M7.5 8.5 L16 24 L24.5 8.5"
            fill="none"
            stroke="#ffb224"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
