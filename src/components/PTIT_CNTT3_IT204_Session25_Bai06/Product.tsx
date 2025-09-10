import React from "react";
import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        color: "#444444",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center", 
        fontFamily: "sans-serif",
        marginTop: "200px"
      }}
    >
      <div>
        <NavLink
          to="/"
          style={{
            textDecoration: "none",
            color: "black",
            marginRight: "15px",
            padding: "5px 10px",
          }}
        >
          Home
        </NavLink>
        <NavLink
          to="/product"
          style={{
            textDecoration: "none",
            color: "white",
            marginRight: "15px",
            padding: "5px 10px",
          }}
        >
          Product
        </NavLink>
        <NavLink
          to="/detail"
          style={{
            textDecoration: "none",
            color: "black",
            padding: "5px 10px",
          }}
        >
          Detail
        </NavLink>
      </div>

      <p style={{ marginRight: "110px" }}>Product</p>
    </div>
  );
}
