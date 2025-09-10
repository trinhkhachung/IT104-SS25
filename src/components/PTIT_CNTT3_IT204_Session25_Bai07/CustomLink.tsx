import React from "react";
import { Link } from "react-router-dom";

export default function CustomLink() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Link
        to="/home-page"
        style={{
          textDecoration: "none",
          color: "white",
          backgroundColor: "#007bff",
          padding: "8px 15px",
          borderRadius: "4px",
        }}
      >
        Go to HomePage
      </Link>
    </div>
  );
}
