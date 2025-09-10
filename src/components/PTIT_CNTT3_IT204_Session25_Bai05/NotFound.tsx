import React from "react";

export default function NotFound() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#444444",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "60px", margin: "0" }}>404</h1>
      <strong style={{ fontSize: "20px", margin: "5px 0 0 0" }}>Not Found</strong>
    </div>
  );
}
