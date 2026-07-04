import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#211d16",
          color: "#faf8f4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
          fontFamily: "monospace",
          fontWeight: 600,
        }}
      >
        {"//"}
      </div>
    ),
    { ...size },
  );
}
