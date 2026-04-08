import React from "react";

function Navbar({ user, logout }) {
  return (
    <nav style={{
      height: 56,
      background: "#0f172a",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      borderBottom: "1px solid rgba(255,255,255,0.06)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 28, height: 28,
          background: "#4f46e5",
          borderRadius: 6,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <svg width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.2" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
        </div>
        <span style={{ color: "#f8fafc", fontSize: 15, fontWeight: 500, letterSpacing: "-0.01em" }}>
          DocFlow
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 999,
          padding: "5px 12px"
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: "50%",
            background: user.role === "ADMIN" ? "#10b981" : "#6366f1",
            flexShrink: 0
          }} />
          <span style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 500 }}>
            {user.username}
          </span>
          <span style={{
            fontSize: 10, fontWeight: 600,
            padding: "2px 7px", borderRadius: 999,
            letterSpacing: "0.05em",
            background: user.role === "ADMIN"
              ? "rgba(99,102,241,0.25)" : "rgba(16,185,129,0.2)",
            color: user.role === "ADMIN" ? "#a5b4fc" : "#6ee7b7"
          }}>
            {user.role}
          </span>
        </div>

        <button
          onClick={logout}
          style={{
            background: "#ef4444", border: "none",
            color: "#fff", borderRadius: 8,
            padding: "7px 14px", fontSize: 13,
            fontWeight: 500, cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;