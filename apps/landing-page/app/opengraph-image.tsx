import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "../lib/site";

export const alt = `${site.name} · ${site.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// O satori (next/og) não lê woff2 nem fonte variável, por isso as fontes da imagem
// ficam em assets/og/ como woff estáticos
export default async function OpengraphImage() {
  const root = process.cwd();
  const [manrope500, manrope800, logo] = await Promise.all([
    readFile(join(root, "assets/og/manrope-latin-500-normal.woff")),
    readFile(join(root, "assets/og/manrope-latin-800-normal.woff")),
    readFile(join(root, "public/brand/eixo-horizontal-negativo.svg")),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        backgroundColor: "#0a1628",
        backgroundImage:
          "radial-gradient(circle at 85% 20%, #14233a 0%, #0a1628 55%)",
        fontFamily: "Manrope",
      }}
    >
      <img src={logoSrc} width={484} height={89} alt="" />
      <div
        style={{
          width: 56,
          height: 3,
          backgroundColor: "#a86a3d",
          margin: "56px 0 36px",
        }}
      />
      <div
        style={{
          fontSize: 64,
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: -1,
          color: "#ffffff",
          maxWidth: 920,
        }}
      >
        {site.headline}
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 500,
          marginTop: 32,
          color: "#d29a6c",
        }}
      >
        Folha, admissões, rescisões e eSocial · Petrolina e Juazeiro
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Manrope", data: manrope500, weight: 500, style: "normal" },
        { name: "Manrope", data: manrope800, weight: 800, style: "normal" },
      ],
    },
  );
}
