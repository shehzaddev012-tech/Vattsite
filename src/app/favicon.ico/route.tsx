import { ImageResponse } from "next/og";

export const dynamic = "force-static";

/**
 * /favicon.ico for browsers and tools that ask for it directly.
 * A 32x32 PNG rendered at build time, wrapped in an ICO container.
 */
export async function GET() {
  const png = new Uint8Array(
    await new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0b0c0e",
            borderRadius: 7,
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32">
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
      { width: 32, height: 32 },
    ).arrayBuffer(),
  );

  const header = new Uint8Array(22);
  const view = new DataView(header.buffer);
  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type: icon
  view.setUint16(4, 1, true); // one image
  header[6] = 32; // width
  header[7] = 32; // height
  header[8] = 0; // palette
  header[9] = 0; // reserved
  view.setUint16(10, 1, true); // colour planes
  view.setUint16(12, 32, true); // bits per pixel
  view.setUint32(14, png.length, true); // image size
  view.setUint32(18, 22, true); // offset

  const ico = new Uint8Array(header.length + png.length);
  ico.set(header, 0);
  ico.set(png, header.length);
  return new Response(ico, { headers: { "Content-Type": "image/x-icon" } });
}
