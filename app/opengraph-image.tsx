import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Talita F. Nolasco, psicóloga online para ansiedade, depressão e autoestima";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "app/og-portrait.jpg"));
  const src = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f7f5f1" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 680,
            padding: "0 64px",
            color: "#292633",
          }}
        >
          <div style={{ fontSize: 24, color: "#7a5800", letterSpacing: 2, textTransform: "uppercase" }}>
            Talita F. Nolasco · Psicóloga
          </div>
          <div style={{ fontSize: 64, lineHeight: 1.05, marginTop: 24, color: "#342f48" }}>
            Psicoterapia online para ansiedade, depressão e autoestima
          </div>
          <div style={{ fontSize: 28, marginTop: 28, color: "#5c5765" }}>
            No Brasil e no exterior, em português
          </div>
        </div>
        <img alt="" height={630} src={src} style={{ objectFit: "cover" }} width={520} />
      </div>
    ),
    size,
  );
}
