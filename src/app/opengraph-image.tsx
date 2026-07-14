import { ImageResponse } from "next/og";

export const alt =
  "Fine Shoe Sales & Repair — Expert Shoe & Boot Repair on the Danforth, Toronto";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #7b2c26 0%, #5e211c 55%, #3a1512 100%)",
          color: "#f4ebdd",
          fontFamily: "sans-serif",
        }}
      >
        {/* top row */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 16,
              background: "#f4ebdd",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7b2c26"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 17c0-1 .5-2 2-2 2 0 3-2 5-2s3 2 6 2c2.5 0 5 .8 7 2H2z" />
              <path d="M2 17v2h20v-1" />
              <path d="M4 15V7c0-1 1-2 2-2s2 1 2 2v6" />
            </svg>
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#e6b88a",
              fontWeight: 600,
            }}
          >
            Master Cobbler · Toronto
          </div>
        </div>

        {/* title */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 92,
              lineHeight: 1.02,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: -1,
            }}
          >
            <span>Fine Shoe Sales&nbsp;</span>
            <span style={{ color: "#e6b88a" }}>&amp;&nbsp;</span>
            <span>Repair</span>
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 34,
              color: "rgba(244,235,221,0.85)",
            }}
          >
            Expert shoe &amp; boot repair on the Danforth — crafted by hand.
          </div>
        </div>

        {/* bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            color: "rgba(244,235,221,0.9)",
          }}
        >
          <div>845 Danforth Ave, Toronto</div>
          <div style={{ fontWeight: 700, color: "#f4ebdd" }}>
            (416) 463-5085
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
