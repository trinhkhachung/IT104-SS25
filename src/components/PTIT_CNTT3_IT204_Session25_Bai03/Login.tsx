import React from "react";

export default function Login() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        margin: 0,
        padding: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "400px"
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          width: "350px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "20px" }}>
          Login account
        </h2>

        <div style={{ textAlign: "left", marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", color: "#333", fontWeight: "bold" }}>
            Your email
          </label>
          <input
            type="email"
            placeholder="name@company.com"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              background: "#f5f7fa",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          />
        </div>

        <div style={{ textAlign: "left", marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", color: "#333", fontWeight: "bold" }}>
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              background: "#f5f7fa",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          />
        </div>

        <button
          style={{
            width: "106%",
            padding: "10px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: 500,
          }}
        >
          Login an account
        </button>

        <p style={{ marginTop: "15px", fontSize: "14px", color: "#666" }}>
          Already have an account?{" "}
          <a href="#" style={{ color: "#2563eb", fontWeight: 500, textDecoration: "none" }}>
            Login here here
          </a>
        </p>
      </div>
    </div>
  );
}
