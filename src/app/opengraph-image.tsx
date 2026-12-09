import { ImageResponse } from "next/og";
import { site } from "../../content/site";
export const size = { width: 1200, height: 630 };
export default function OG() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        width: "100%",
        height: "100%",
        background: "#101612",
        color: "#bdff8b",
        fontSize: 100,
      }}
    >
      {site.name.join(" ")}
      <span style={{ fontSize: 40, color: "white" }}>{site.role}</span>
    </div>,
    size,
  );
}
