import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "180px",
          height: "180px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A1628",
          borderRadius: "40px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle radial glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 50%, rgba(201,168,76,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Gold ring border */}
        <div
          style={{
            position: "absolute",
            inset: "8px",
            borderRadius: "32px",
            border: "2px solid rgba(201,168,76,0.25)",
          }}
        />

        {/* Anchor SVG */}
        <svg
          width="90"
          height="90"
          viewBox="0 0 64 64"
          fill="none"
          style={{ position: "relative", zIndex: 10 }}
        >
          <circle cx="32" cy="14" r="5" stroke="#C9A84C" strokeWidth="3" />
          <line
            x1="32"
            y1="19"
            x2="32"
            y2="50"
            stroke="#C9A84C"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="20"
            y1="26"
            x2="44"
            y2="26"
            stroke="#C9A84C"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 32 50 Q 18 50 18 40"
            stroke="#C9A84C"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 32 50 Q 46 50 46 40"
            stroke="#C9A84C"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <line
            x1="18"
            y1="40"
            x2="14"
            y2="43"
            stroke="#C9A84C"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="46"
            y1="40"
            x2="50"
            y2="43"
            stroke="#C9A84C"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="20" cy="26" r="2.5" fill="#C9A84C" />
          <circle cx="44" cy="26" r="2.5" fill="#C9A84C" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
