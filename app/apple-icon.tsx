import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone and iPad: "dd" in white on the site's dark ink, with the orange mark. */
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
          borderRadius: 0,
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 100,
            fontWeight: 700,
            color: "#fdfbf7",
            fontFamily: "sans-serif",
            letterSpacing: "-0.06em",
            marginTop: -10,
          }}
        >
          dd
        </div>
        <div
          style={{
            position: "absolute",
            right: 18,
            bottom: 18,
            width: 22,
            height: 22,
            background: "#c27854",
          }}
        />
      </div>
    ),
    size,
  );
}
