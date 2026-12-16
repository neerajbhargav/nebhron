import { ImageResponse } from "next/og";
import { getCatalogStats } from "@/lib/catalog";

export const alt = "Nebhron · Harness";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const stats = getCatalogStats();
  const cells = [
    [String(stats.resourceCount), "RESOURCES"],
    [String(stats.mcpCount), "MCPS"],
    [String(stats.bundleCount), "BUNDLES"],
    [String(stats.verifiedCount), "VERIFIED"],
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          backgroundImage:
            "linear-gradient(#161616 1px, transparent 1px), linear-gradient(90deg, #161616 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          padding: "72px 80px",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#5a5a55",
            fontSize: 22,
            letterSpacing: 4,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#ff6b35",
            }}
          />
          AGENT MARKETPLACE · V0.1
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 110,
              fontWeight: 700,
              color: "#ff6b35",
              letterSpacing: 18,
            }}
          >
            NEBHRON
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#f5f5f0",
              letterSpacing: 8,
              marginTop: 12,
            }}
          >
            HARNESS · THE AGENT MARKETPLACE
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#8a8a85",
              marginTop: 24,
            }}
          >
            $ npx nebhron install fullstack-web-dev
          </div>
        </div>

        <div
          style={{
            display: "flex",
            border: "1px solid #2a2a2a",
          }}
        >
          {cells.map(([num, label], i) => (
            <div
              key={label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "24px 0",
                borderRight: i < cells.length - 1 ? "1px solid #2a2a2a" : "none",
              }}
            >
              <div style={{ fontSize: 44, color: "#f5f5f0" }}>{num}</div>
              <div
                style={{
                  fontSize: 16,
                  color: "#5a5a55",
                  letterSpacing: 3,
                  marginTop: 6,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
