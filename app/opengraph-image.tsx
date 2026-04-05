import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mother Shipping & Trading Agency — Bangladesh's Trusted Cargo Shipping Since 2001";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          background: "#0A1628",
          position: "relative",
          overflow: "hidden",
          fontFamily: "sans-serif",
        }}
      >
        {/* Background subtle grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Left accent bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "6px",
            background: "linear-gradient(180deg, #C9A84C 0%, #E5C97A 50%, #C9A84C 100%)",
          }}
        />

        {/* Top gold line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: "linear-gradient(90deg, #C9A84C, #E5C97A, #C9A84C)",
          }}
        />

        {/* Bottom gold line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: "linear-gradient(90deg, #C9A84C, #E5C97A, #C9A84C)",
          }}
        />

        {/* Right decorative circle */}
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-120px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            border: "2px solid rgba(201,168,76,0.15)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-60px",
            top: "-60px",
            width: "380px",
            height: "380px",
            borderRadius: "50%",
            border: "2px solid rgba(201,168,76,0.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "20px",
            top: "20px",
            width: "240px",
            height: "240px",
            borderRadius: "50%",
            border: "1px solid rgba(201,168,76,0.12)",
          }}
        />

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            padding: "60px 80px",
            position: "relative",
            zIndex: 10,
          }}
        >
          {/* Top: Logo row */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Anchor SVG */}
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "rgba(201,168,76,0.15)",
                border: "2px solid rgba(201,168,76,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="14" r="5" stroke="#C9A84C" strokeWidth="3" />
                <line x1="32" y1="19" x2="32" y2="50" stroke="#C9A84C" strokeWidth="3" strokeLinecap="round" />
                <line x1="20" y1="26" x2="44" y2="26" stroke="#C9A84C" strokeWidth="3" strokeLinecap="round" />
                <path d="M 32 50 Q 18 50 18 40" stroke="#C9A84C" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M 32 50 Q 46 50 46 40" stroke="#C9A84C" strokeWidth="3" fill="none" strokeLinecap="round" />
                <line x1="18" y1="40" x2="14" y2="43" stroke="#C9A84C" strokeWidth="3" strokeLinecap="round" />
                <line x1="46" y1="40" x2="50" y2="43" stroke="#C9A84C" strokeWidth="3" strokeLinecap="round" />
                <circle cx="20" cy="26" r="2.5" fill="#C9A84C" />
                <circle cx="44" cy="26" r="2.5" fill="#C9A84C" />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  color: "#C9A84C",
                  fontSize: "26px",
                  fontWeight: "800",
                  letterSpacing: "0.12em",
                  lineHeight: 1,
                }}
              >
                MSTA
              </span>
              <span
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "11px",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  marginTop: "3px",
                }}
              >
                Mother Shipping &amp; Trading Agency
              </span>
            </div>

            {/* Established badge */}
            <div
              style={{
                marginLeft: "auto",
                padding: "8px 18px",
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: "4px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <span style={{ color: "#C9A84C", fontSize: "20px", fontWeight: "700" }}>
                2001
              </span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", letterSpacing: "0.15em" }}>
                ESTABLISHED
              </span>
            </div>
          </div>

          {/* Middle: Main headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "4px",
              }}
            >
              <div style={{ width: "32px", height: "2px", background: "#C9A84C" }} />
              <span
                style={{
                  color: "#C9A84C",
                  fontSize: "13px",
                  fontWeight: "600",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                }}
              >
                Trusted for 24 Years
              </span>
            </div>

            <div
              style={{
                fontSize: "64px",
                fontWeight: "800",
                color: "#FFFFFF",
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
              }}
            >
              Bangladesh&apos;s Most{" "}
              <span style={{ color: "#C9A84C" }}>Reliable</span>
              <br />
              Shipping &amp; Cargo Agency
            </div>

            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "20px",
                lineHeight: 1.5,
                maxWidth: "700px",
                margin: 0,
              }}
            >
              Port agency · Freight forwarding · Customs clearance · Vessel operations
            </p>
          </div>

          {/* Bottom: Stats row */}
          <div
            style={{
              display: "flex",
              gap: "0",
              borderTop: "1px solid rgba(201,168,76,0.2)",
              paddingTop: "28px",
            }}
          >
            {[
              { value: "24+", label: "Years of Service" },
              { value: "500+", label: "Clients Served" },
              { value: "8", label: "Ports Covered" },
              { value: "10,000+", label: "Shipments Handled" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  paddingRight: i < 3 ? "40px" : "0",
                  borderRight: i < 3 ? "1px solid rgba(201,168,76,0.15)" : "none",
                  marginRight: i < 3 ? "40px" : "0",
                }}
              >
                <span
                  style={{
                    color: "#C9A84C",
                    fontSize: "30px",
                    fontWeight: "800",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "13px",
                    marginTop: "4px",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}

            {/* URL */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                marginLeft: "auto",
              }}
            >
              <span
                style={{
                  color: "rgba(255,255,255,0.3)",
                  fontSize: "13px",
                  letterSpacing: "0.05em",
                }}
              >
                mothershippingagency.com
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
