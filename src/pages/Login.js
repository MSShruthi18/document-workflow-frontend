import React, { useState } from "react";
import API from "../services/api";

export default function Login({ setUser }) {
  const [tab, setTab] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const reset = () => { setUsername(""); setPassword(""); setConfirm(""); setError(""); };

  const handleLogin = async () => {
    if (!username || !password) { setError("All fields required"); return; }
    setLoading(true); setError("");
    try {
      const res = await API.post("/auth/login", { username, password });
   setUser({ username: res.data.username, role: res.data.role, password: password });
    } catch (err) {
      setError(err?.response?.data || "Invalid credentials");
    } finally { setLoading(false); }
  };

  const handleSignup = async () => {
    if (!username || !password || !confirm) { setError("All fields required"); return; }
    if (password !== confirm) { setError("Passwords do not match"); return; }
    setLoading(true); setError("");
    try {
      await API.post("/auth/register", { username, password, role: "USER" });
      alert("Account created! Please login.");
      setTab("login"); reset();
    } catch (err) {
      setError(err?.response?.data || "Signup failed");
    } finally { setLoading(false); }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Inter', system-ui, sans-serif",
      padding: 16
    }}>
      <div style={{
        width: "100%", maxWidth: 400,
        background: "#ffffff",
        borderRadius: 16,
        padding: "32px 28px",
        boxShadow: "0 25px 50px rgba(0,0,0,0.4)"
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "#f1f5f9", border: "1px solid #e2e8f0",
            borderRadius: 999, padding: "5px 14px",
            fontSize: 12, color: "#64748b", marginBottom: 16
          }}>
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            Document Workflow System
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", margin: "0 0 6px" }}>
            {tab === "login" ? "Welcome back" : "Create account"}
          </h1>
          <p style={{ fontSize: 14, color: "#64748b", margin: 0 }}>
            {tab === "login"
              ? "Sign in to manage your documents"
              : "Join to start submitting documents"}
          </p>
        </div>

        {/* Tabs */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          background: "#f1f5f9", borderRadius: 10,
          padding: 3, marginBottom: 20, gap: 3
        }}>
          {["login", "signup"].map(t => (
            <button key={t} onClick={() => { setTab(t); reset(); }} style={{
              padding: "9px", border: "none", borderRadius: 7,
              fontSize: 14, fontWeight: 600, cursor: "pointer",
              transition: "all .15s",
              background: tab === t ? "#ffffff" : "transparent",
              color: tab === t ? "#4f46e5" : "#64748b",
              boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none"
            }}>
              {t === "login" ? "Login" : "Sign Up"}
            </button>
          ))}
        </div>

        {/* Fields */}
        {[
          { label: "Username", value: username, set: setUsername, type: "text", ph: "Enter your username" },
          { label: "Password", value: password, set: setPassword, type: "password", ph: "Enter your password" },
          ...(tab === "signup" ? [{ label: "Confirm Password", value: confirm, set: setConfirm, type: "password", ph: "Re-enter your password" }] : [])
        ].map(f => (
          <div key={f.label} style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>
              {f.label}
            </label>
            <input
              type={f.type}
              placeholder={f.ph}
              value={f.value}
              onChange={e => { f.set(e.target.value); setError(""); }}
              onKeyDown={e => e.key === "Enter" && (tab === "login" ? handleLogin() : handleSignup())}
              style={{
                width: "100%", padding: "10px 13px",
                border: "1.5px solid #e2e8f0", borderRadius: 8,
                fontSize: 14, outline: "none", color: "#0f172a",
                fontFamily: "inherit", boxSizing: "border-box",
                background: "#fff"
              }}
            />
          </div>
        ))}

        {error && (
          <div style={{
            background: "#fef2f2", border: "1px solid #fecaca",
            borderRadius: 8, padding: "10px 12px",
            fontSize: 13, color: "#dc2626",
            marginBottom: 14, display: "flex", alignItems: "center", gap: 7
          }}>
            <span>⚠</span> {error}
          </div>
        )}

        <button
          onClick={tab === "login" ? handleLogin : handleSignup}
          disabled={loading}
          style={{
            width: "100%", padding: "11px",
            background: loading ? "#818cf8" : "#4f46e5",
            color: "#fff", border: "none", borderRadius: 8,
            fontSize: 14, fontWeight: 600, cursor: "pointer",
            fontFamily: "inherit", transition: "background .2s"
          }}
        >
          {loading ? "Please wait..." : tab === "login" ? "Login" : "Create Account"}
        </button>

        <p style={{ textAlign: "center", fontSize: 13, color: "#64748b", marginTop: 16, marginBottom: 0 }}>
          {tab === "login"
            ? <>No account? <span onClick={() => { setTab("signup"); reset(); }} style={{ color: "#4f46e5", fontWeight: 600, cursor: "pointer" }}>Sign up</span></>
            : <>Have an account? <span onClick={() => { setTab("login"); reset(); }} style={{ color: "#4f46e5", fontWeight: 600, cursor: "pointer" }}>Login</span></>
          }
        </p>
      </div>
    </div>
  );
}