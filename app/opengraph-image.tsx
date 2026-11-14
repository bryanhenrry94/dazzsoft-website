import { ImageResponse } from "next/og";

export const alt = "DAZZSOFT - Desarrollo de Software a Medida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "hsl(210, 22%, 8%)",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, hsla(190, 99%, 45%, 0.28), transparent 45%), radial-gradient(circle at 80% 75%, hsla(190, 70%, 60%, 0.18), transparent 40%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 6,
              backgroundColor: "hsl(190, 99%, 45%)",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: -2,
              color: "#ffffff",
            }}
          >
            <span>DAZZ</span>
            <span style={{ color: "hsl(190, 99%, 45%)" }}>SOFT</span>
          </div>
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 32,
            color: "hsl(215, 15%, 65%)",
          }}
        >
          Software a medida · Automatización RPA · Guayaquil, Ecuador
        </div>
      </div>
    ),
    { ...size }
  );
}
