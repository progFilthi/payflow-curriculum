import { ImageResponse } from "next/og";

export const alt =
  "PayFlow Masterclass — build a distributed payment system with Spring Boot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STATS = ["23 HOURS", "15 MODULES", "12 SERVICES"];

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
          backgroundColor: "#09090b",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            backgroundColor: "#f59e0b",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 40,
              height: 40,
              borderRadius: 9,
              border: "1px solid #3f3f46",
              backgroundColor: "#151519",
              color: "#f59e0b",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            P
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 22, color: "#fafafa", fontWeight: 600 }}>
              PayFlow
            </div>
            <div
              style={{
                fontSize: 11,
                color: "#71717a",
                letterSpacing: "0.22em",
              }}
            >
              MASTERCLASS
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: 15,
              letterSpacing: "0.18em",
              color: "#f59e0b",
            }}
          >
            ADVANCED SPRING BOOT &amp; SPRING CLOUD
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 66,
              lineHeight: 1.05,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#fafafa",
              maxWidth: 980,
            }}
          >
            Build a Real Payment System.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.35,
              color: "#a1a1aa",
              maxWidth: 900,
            }}
          >
            Microservices, Saga orchestration, idempotency, financial ledgers and
            distributed observability.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272a",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex", gap: 34 }}>
            {STATS.map((stat) => (
              <div
                key={stat}
                style={{
                  display: "flex",
                  fontSize: 15,
                  letterSpacing: "0.14em",
                  color: "#a1a1aa",
                }}
              >
                {stat}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 15, color: "#52525b" }}>
            payflow / curriculum
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
