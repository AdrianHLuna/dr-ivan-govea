import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { doctor } from "@/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${doctor.title} ${doctor.name} — ${doctor.specialistTitle}`;

export default function OpengraphImage() {
  const logoData = readFileSync(join(process.cwd(), "public/brand/logo-icon.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "80px",
          background: "#faf9f6",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={340} height={258} alt="" style={{ flexShrink: 0 }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 600, fontStyle: "italic", lineHeight: 1.15, color: "#1f3952" }}>
            {`${doctor.title} ${doctor.name}`}
          </div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 20, color: "#4b708e", fontWeight: 600 }}>{doctor.specialistTitle}</div>
          <div style={{ display: "flex", fontSize: 26, marginTop: 12, color: "#6b6459" }}>{`Alta especialidad en ${doctor.subspecialty}`}</div>
        </div>
      </div>
    ),
    size
  );
}
