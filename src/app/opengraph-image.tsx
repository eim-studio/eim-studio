import { ImageResponse } from "next/og";

export const alt = "eim studio — software · interfaces · small tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const G1_PATH =
  "M25.800 2.000 L38.200 2.000 L38.200 21.261 L54.881 11.630 L61.081 22.369 L44.400 32.000 L61.081 41.631 L54.881 52.370 L38.200 42.739 L38.200 62.000 L25.800 62.000 L25.800 42.739 L9.119 52.370 L2.919 41.631 L19.600 32.000 L2.919 22.369 L9.119 11.630 L25.800 21.261 Z";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f5f5f4",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}>
        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}>
          <div
            style={{
              fontSize: 22,
              color: "#767d82",
              letterSpacing: "0.02em",
            }}>
            seattle · est. 2026
          </div>
          <svg
            width='40'
            height='40'
            viewBox='0 0 64 64'
            fill='none'>
            <path d={G1_PATH} fill='#ff7759' />
          </svg>
        </div>

        {/* Center-left wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
          }}>
          <svg
            width='72'
            height='72'
            viewBox='0 0 64 64'
            fill='none'>
            <path d={G1_PATH} fill='#ff7759' />
          </svg>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 108,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}>
            <span style={{ fontWeight: 700, color: "#0b0c0b" }}>eim</span>
            <span
              style={{
                fontWeight: 300,
                color: "#4a5054",
                marginLeft: "24px",
              }}>
              studio
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            fontSize: 24,
          }}>
          <span style={{ color: "#4a5054" }}>
            software · interfaces · small tools
          </span>
          <span style={{ color: "#ff7759", fontWeight: 500 }}>eim.studio</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
