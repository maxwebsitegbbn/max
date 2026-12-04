import React from "react";

export function PackArt({
  packKey,
  className = "",
  style = {}
}: {
  packKey: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const filename =
    packKey === "2"
      ? "sr-2.webp"
      : packKey === "3"
      ? "sr-3.webp"
      : "sr-1.webp";

  const imgSrc = `/img/${filename}`;

  return (
    <div
      className={`foil-pack-card-box ${className}`}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: "14px",
        background: "linear-gradient(135deg, rgba(0, 132, 255, 0.15) 0%, rgba(4, 20, 43, 0.95) 100%)",
        border: "1px solid rgba(0, 132, 255, 0.35)",
        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px",
        overflow: "hidden",
        ...style
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 20%, rgba(0, 132, 255, 0.25) 0%, transparent 70%)",
          pointerEvents: "none"
        }}
      />
      <img
        src={imgSrc}
        alt={packKey}
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          borderRadius: "8px",
          display: "block",
          filter: "drop-shadow(0 8px 20px rgba(0, 132, 255, 0.5))",
          position: "relative",
          zIndex: 2
        }}
      />
    </div>
  );
}
