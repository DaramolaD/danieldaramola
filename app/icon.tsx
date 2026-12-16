import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Browser-tab icon: "dd" in white on the site's dark ink, with the orange mark. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#181716",
          borderRadius: 12,
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: "#fdfbf7",
            fontFamily: "sans-serif",
            letterSpacing: "-0.06em",
            marginTop: -4,
          }}
        >
          dd
        </div>
        <div
          style={{
            position: "absolute",
            right: 4,
            bottom: 4,
            width: 7,
            height: 7,
            background: "#c27854",
          }}
        />
      </div>
    ),
    size,
  );
}
