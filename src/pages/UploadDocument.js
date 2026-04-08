import React, { useState, useEffect, useRef } from "react";
import API from "../services/api";



const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:       #fafbfc;
    --card:     #ffffff;
    --card2:    #f8fafc;
    --border:   #e2e8f0;
    --border2:  #cbd5e1;
    --t1:       #0f172a;
    --t2:       #334155;
    --t3:       #64748b;
    --t4:       #94a3b8;
    --accent:   #4f46e5;
    --accent2:  #7c3aed;
    --a-light:  rgba(79,70,229,0.08);
    --a-border: rgba(79,70,229,0.24);
    --green:    #059669;
    --green-bg: #f0fdf4;
    --green-b:  #6ee7b7;
    --red:      #dc2626;
    --red-bg:   #fef2f2;
    --red-b:    #fca5a5;
    --amber:    #d97706;
    --amber-bg: #fef3c7;
    --amber-b:  #fcd34d;
    --r-sm:  8px;
    --r-md:  12px;
    --r-lg:  16px;
    --r-xl:  24px;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    background: var(--bg);
    color: var(--t1);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #f1f5f9; }
  ::-webkit-scrollbar-thumb {
    background: var(--accent);
    border-radius: 4px;
    border: 1px solid #e2e8f0;
  }
  ::-webkit-scrollbar-thumb:hover { background: #4338ca; }

  @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
  @keyframes fadeUp   { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes toastIn  { from{transform:translateX(32px);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes spin     { to{transform:rotate(360deg)} }
  @keyframes shimmer  { from{background-position:-300% center} to{background-position:300% center} }
  @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }

  /* ── form inputs ── */
  .up-input, .up-textarea, .up-select {
    width: 100%;
    background: var(--card);
    border: 2px solid var(--border);
    border-radius: var(--r-md);
    padding: 14px 16px;
    color: var(--t1);
    font-size: 15px;
    font-family: 'Inter', sans-serif;
    font-weight: 500;
    outline: none;
    transition: all .2s cubic-bezier(0.4, 0, 0.2, 1);
    line-height: 1.5;
  }
  .up-input::placeholder,
  .up-textarea::placeholder { color: var(--t4); font-weight: 400; }
  .up-input:hover,
  .up-textarea:hover,
  .up-select:hover { border-color: var(--border2); }
  .up-input:focus,
  .up-textarea:focus,
  .up-select:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--a-light);
    transform: translateY(-1px);
  }
  .up-input.err, .up-textarea.err, .up-select.err {
    border-color: #f87171;
    box-shadow: 0 0 0 4px rgba(248,113,113,.12);
  }
  .up-textarea { resize: vertical; min-height: 100px; }
  .up-select   { appearance: none; cursor: pointer; }

  .up-select-wrap { position: relative; }
  .up-select-wrap svg {
    position: absolute; right: 14px; top: 50%;
    transform: translateY(-50%);
    pointer-events: none; color: var(--t3);
    transition: all .2s;
  }
  .up-select:focus + svg { color: var(--accent); }

  /* ── label ── */
  .up-label {
    display: flex; align-items: center; gap: 6px;
    font-size: 14px; font-weight: 600;
    color: var(--t2); letter-spacing: -0.01em;
    margin-bottom: 8px;
  }
  .up-label .req {
    color: #ef4444;
    font-size: 16px;
    line-height: 1;
    font-weight: 800;
  }

  /* ── error msg ── */
  .up-err {
    display: flex; align-items: center; gap: 6px;
    font-size: 13px; color: #ef4444; font-weight: 500;
    margin-top: 6px; animation: fadeIn .2s ease;
  }

  /* ── drop zone ── */
  .up-drop {
    border: 2px dashed var(--border2);
    border-radius: var(--r-lg);
    padding: 32px 24px;
    text-align: center;
    cursor: pointer;
    transition: all .25s cubic-bezier(0.4, 0, 0.2, 1);
    background: var(--card2);
    position: relative;
  }
  .up-drop:hover, .up-drop.drag {
    border-color: var(--accent);
    background: var(--a-light);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(79,70,229,.12);
  }
  .up-drop.err  { border-color: #fca5a5; background: #fef2f2; }
  .up-drop.has  {
    border-color: var(--green); border-style: solid;
    background: var(--green-bg);
    animation: float 3s ease-in-out infinite;
  }
  .up-drop input[type="file"] {
    position: absolute; inset: 0; opacity: 0;
    cursor: pointer; width: 100%; height: 100%;
  }

  /* ── submit button ── */
  .up-submit {
    width: 100%; padding: 16px 20px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border: none; border-radius: var(--r-md);
    color: #fff; font-size: 15px; font-weight: 700;
    font-family: 'Inter', sans-serif;
    cursor: pointer; transition: all .25s cubic-bezier(0.4, 0, 0.2, 1);
    letter-spacing: -0.01em;
    box-shadow: 0 8px 25px rgba(79,70,229,.3);
    display: flex; align-items: center; justify-content: center; gap: 10px;
    position: relative; overflow: hidden;
  }
  .up-submit:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(79,70,229,.4);
  }
  .up-submit:active:not(:disabled) { transform: translateY(-1px); }
  .up-submit:disabled { opacity: .6; cursor: not-allowed; transform: none; box-shadow: 0 4px 12px rgba(79,70,229,.2); }
  .up-submit.loading {
    background: linear-gradient(90deg, var(--accent), var(--accent2), var(--accent));
    background-size: 300% auto;
    animation: shimmer 1.8s linear infinite;
  }

  /* ── table ── */
  .up-tr {
    border-bottom: 1px solid var(--border);
    transition: all .15s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .up-tr:last-child { border-bottom: none; }
  .up-tr:hover {
    background: rgba(79,70,229,.04);
    transform: translateX(4px);
  }

  /* ── toast ── */
  .up-toast {
    position: fixed; bottom: 32px; right: 32px;
    background: rgba(15,23,42,0.95);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,.15);
    border-radius: var(--r-md);
    padding: 16px 20px;
    display: flex; align-items: center; gap: 12px;
    font-size: 14px; font-weight: 600; color: #f8fafc;
    z-index: 500; box-shadow: 0 20px 40px rgba(0,0,0,.25);
    animation: toastIn .25s cubic-bezier(0.4, 0, 0.2, 1);
    max-width: 340px;
    pointer-events: none;
  }
`;

/* ── StatusBadge ── */
function StatusBadge({ status }) {
  const map = {
    APPROVED: { label: "Approved", dot: "#059669", bg: "#f0fdf4", border: "#6ee7b7", color: "#065f46" },
    REJECTED: { label: "Rejected", dot: "#dc2626", bg: "#fef2f2", border: "#fca5a5", color: "#991b1b" },
    PENDING:  { label: "Pending",  dot: "#d97706", bg: "#fef3c7", border: "#fcd34d", color: "#92400e", pulse: true },
  };
  const c = map[status] || map.PENDING;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "6px 12px", borderRadius: 9999,
      fontSize: 12.5, fontWeight: 700,
      textTransform: "uppercase", letterSpacing: "0.05em",
      background: c.bg, color: c.color,
      border: `1px solid ${c.border}`,
      whiteSpace: "nowrap",
      boxShadow: "0 2px 8px rgba(0,0,0,.08)",
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: "50%",
        background: c.dot, flexShrink: 0,
        animation: c.pulse ? "blink 1.8s infinite" : "none",
        boxShadow: "0 0 0 2px rgba(255,255,255,.8)",
      }} />
      {c.label}
    </span>
  );
}

/* ── Toast ── */
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="up-toast">
      <span style={{ fontSize: 18, lineHeight: 1 }}>{toast.ico}</span>
      <span>{toast.msg}</span>
    </div>
  );
}

/* ── Field ── */
function Field({ label, required, error, children, style }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", ...style }}>
      <label className="up-label">
        {label} {required && <span className="req">*</span>}
      </label>
      {children}
      {error && (
        <span className="up-err">
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 8v4M12 16h.01"/>
          </svg>
          {error}
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   Main
───────────────────────────────────────── */
export default function UploadDocument({ user }) {
const AUTH = {
  headers: { Authorization: "Basic " + btoa(`${user.username}:${user.password}`) },
};
  const [title,       setTitle]       = useState("");
  const [description, setDescription] = useState("");
  const [file,        setFile]        = useState(null);
  const [priority,    setPriority]    = useState("");
  const [category,    setCategory]    = useState("");
  const [documents,   setDocuments]   = useState([]);
  const [errors,      setErrors]      = useState({});
  const [loading,     setLoading]     = useState(false);
  const [drag,        setDrag]        = useState(false);
  const [toast,       setToast]       = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    if (document.getElementById("uploaddoc-css")) return;
    const el = document.createElement("style");
    el.id = "uploaddoc-css";
    el.innerHTML = STYLES;
    document.head.appendChild(el);
    return () => { try { document.getElementById("uploaddoc-css")?.remove(); } catch (_) {} };
  }, []);

  useEffect(() => { fetchDocuments(); }, []);

  const showToast = (msg, ico) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, ico });
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  };

  const fetchDocuments = async () => {
    try {
const res = await API.get(`/documents/my?uploadedBy=${user.username}`, AUTH);
      setDocuments(res.data);
    } catch (err) { console.error(err); }
  };

  const validate = () => {
    const e = {};
    if (!title.trim())       e.title       = "Title is required";
    if (!description.trim()) e.description = "Description is required";
    if (!priority)           e.priority    = "Select a priority";
    if (!category)           e.category    = "Select a category";
    if (!file)               e.file        = "Please attach a file";
    return e;
  };

  const submitDocument = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) { showToast("Please fill all required fields", "⚠️"); return; }

    setLoading(true);
    const formData = new FormData();
    formData.append("title",       title);
    formData.append("description", description);
    formData.append("file",        file);
   formData.append("uploadedBy", user.username);
    formData.append("priority",    priority);
    formData.append("category",    category);

    try {
      await API.post("/documents/upload", formData, {
        headers: {
           Authorization: "Basic " + btoa(`${user.username}:${user.password}`),
           "Content-Type": "multipart/form-data",
        },
      });
      showToast("Document uploaded successfully! 🎉", "✅");
      setTitle(""); setDescription(""); setFile(null);
      setPriority(""); setCategory(""); setErrors({});
      fetchDocuments();
    } catch (err) {
      console.error(err);
      showToast("Upload failed. Please try again.", "❌");
    } finally { setLoading(false); }
  };

  const handleFile = (f) => {
    if (f) { setFile(f); setErrors((p) => ({ ...p, file: undefined })); }
  };

  const formatSize = (b) =>
    b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(1) + " MB";

  const TH = {
    padding: "14px 20px",
    fontSize: 12.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "#94a3b8",
    textAlign: "left",
    whiteSpace: "nowrap",
    background: "#fafbfc",
    fontFamily: "'Inter', sans-serif",
  };
  const TD = {
    padding: "16px 20px",
    verticalAlign: "middle",
    fontFamily: "'Inter', sans-serif",
  };

  const priorityColor = {
    URGENT: { color: "#991b1b", bg: "#fef2f2", border: "#fca5a5" },
    HIGH:   { color: "#92400e", bg: "#fef3c7", border: "#fcd34d" },
    MEDIUM: { color: "#1e40af", bg: "#eff6ff", border: "#bfdbfe" },
    LOW:    { color: "#475569", bg: "#f1f5f9", border: "#cbd5e1" },
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fafbfc 0%, #f0f2f5 100%)",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      color: "#0f172a",
      padding: "48px 56px 80px",
    }}>

      {/* ── PAGE HEADER ── */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: "linear-gradient(135deg, var(--accent), var(--accent2))",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 8px 28px rgba(79,70,229,.3)", flexShrink: 0,
            animation: "float 4s ease-in-out infinite",
          }}>
            <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="12" y1="18" x2="12" y2="12"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
          </div>
          <h1 style={{ lineHeight: 1.1, display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{
              fontSize: 36,
              fontWeight: 800,
              background: "linear-gradient(135deg, var(--t1), var(--t2))",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.03em",
            }}>Documents</span>
            <span style={{
              fontSize: 38,
              fontWeight: 700,
              background: "linear-gradient(135deg, var(--accent), var(--accent2))",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.02em",
            }}>Portal</span>
          </h1>
        </div>
        <p style={{
          fontSize: 16,
          color: "#94a3b8",
          marginLeft: 62,
          lineHeight: 1.4,
          fontWeight: 400,
        }}>
          Submit documents for review and track their approval status in real-time
        </p>
      </div>

      {/* ── LAYOUT ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "460px 1fr",
        gap: 32,
        alignItems: "start",
      }}>

        {/* ════ UPLOAD CARD ════ */}
        <div style={{
          background: "#fff",
          border: "1px solid #e2e8f0",
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,.06), 0 20px 40px rgba(0,0,0,.04)",
          position: "sticky", top: 32,
          backdropFilter: "blur(20px)",
        }}>

          {/* card header */}
          <div style={{
            padding: "28px 32px",
            borderBottom: "1px solid #f1f5f9",
            background: "linear-gradient(135deg, #ffffff 0%, #fafbff 100%)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <svg width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <span style={{
                fontSize: 20,
                fontWeight: 800,
                color: "#0f172a",
                letterSpacing: "-0.015em",
              }}>
                Upload Document
              </span>
            </div>
            <p style={{ fontSize: 14, color: "#94a3b8", marginLeft: 28 }}>
              Fields marked <span style={{ color: "#ef4444", fontWeight: 700 }}>*</span> are required
            </p>
          </div>

          {/* form */}
          <div style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 20 }}>

            {/* Title */}
            <Field label="Document Title" required error={errors.title}>
              <input
                className={`up-input${errors.title ? " err" : ""}`}
                placeholder="e.g. Q4 Financial Report 2024"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: undefined })); }}
              />
            </Field>

            {/* Description */}
            <Field label="Description" required error={errors.description}>
              <textarea
                className={`up-textarea${errors.description ? " err" : ""}`}
                placeholder="Provide details about this document and its purpose..."
                value={description}
                onChange={(e) => { setDescription(e.target.value); setErrors((p) => ({ ...p, description: undefined })); }}
              />
            </Field>

            {/* Priority + Category */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Field label="Priority Level" required error={errors.priority}>
                <div className="up-select-wrap">
                  <select
                    className={`up-select${errors.priority ? " err" : ""}`}
                    value={priority}
                    onChange={(e) => { setPriority(e.target.value); setErrors((p) => ({ ...p, priority: undefined })); }}
                  >
                    <option value="">Select priority...</option>
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </div>
              </Field>

              <Field label="Category" required error={errors.category}>
                <div className="up-select-wrap">
                  <select
                    className={`up-select${errors.category ? " err" : ""}`}
                    value={category}
                    onChange={(e) => { setCategory(e.target.value); setErrors((p) => ({ ...p, category: undefined })); }}
                  >
                    <option value="">Select category...</option>
                    <option value="Academic">Academic</option>
                    <option value="Projects">Projects</option>
                    <option value="Administrative">Administrative</option>
                    <option value="Examination">Examination</option>
                    <option value="Placement">Placement</option>
                    <option value="OTHER">Other</option>
                  </select>
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </div>
              </Field>
            </div>

            {/* File drop zone */}
            <Field label="Attach Document" required error={errors.file}>
              <div
                className={`up-drop${drag ? " drag" : ""}${errors.file ? " err" : ""}${file ? " has" : ""}`}
                onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); }}
              >
                <input type="file" onChange={(e) => handleFile(e.target.files[0])} />

                {file ? (
                  <div style={{ pointerEvents: "none" }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
                      border: "2px solid var(--green-b)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 12px",
                    }}>
                      <svg width="20" height="20" fill="none" stroke="var(--green)" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                      </svg>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#065f46", marginBottom: 4 }}>
                      {file.name}
                    </div>
                    <div style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>
                      {formatSize(file.size)} · Click to replace
                    </div>
                  </div>
                ) : (
                  <div style={{ pointerEvents: "none" }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: "#f8fafc", border: "2px solid #e2e8f0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 12px",
                    }}>
                      <svg width="20" height="20" fill="none" stroke="#94a3b8" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="17 8 12 3 7 8"/>
                        <line x1="12" y1="3" x2="12" y2="15"/>
                      </svg>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#475569", marginBottom: 4 }}>
                      Drop your file here or{' '}
                      <span style={{ color: "var(--accent)", fontWeight: 700 }}>browse files</span>
                    </div>
                    <div style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>
                      PDF, DOCX, XLSX, PNG — Maximum 20 MB
                    </div>
                  </div>
                )}
              </div>
            </Field>

            {/* Preview tags */}
            {(priority || category) && (
              <div style={{
                display: "flex", flexWrap: "wrap", gap: 8,
                padding: "12px 16px", borderRadius: 12,
                background: "rgba(79,70,229,.04)", border: "1px solid rgba(79,70,229,.12)",
                animation: "fadeUp .25s cubic-bezier(0.4, 0, 0.2, 1)",
              }}>
                {priority && (() => {
                  const pc = priorityColor[priority] || priorityColor.LOW;
                  return (
                    <span style={{
                      fontSize: 12.5, fontWeight: 700, textTransform: "uppercase",
                      letterSpacing: "0.06em", padding: "6px 12px", borderRadius: 9999,
                      background: pc.bg, color: pc.color, border: `1px solid ${pc.border}`,
                      boxShadow: "0 2px 8px rgba(0,0,0,.08)",
                    }}>{priority}</span>
                  );
                })()}
                {category && (
                  <span style={{
                    fontSize: 12.5, fontWeight: 700, textTransform: "uppercase",
                    letterSpacing: "0.06em", padding: "6px 12px", borderRadius: 9999,
                    background: "#eff6ff", color: "#1e40af", border: "1px solid #bfdbfe",
                    boxShadow: "0 2px 8px rgba(0,0,0,.08)",
                  }}>{category}</span>
                )}
              </div>
            )}

            {/* Submit */}
            <button
              className={`up-submit${loading ? " loading" : ""}`}
              onClick={submitDocument}
              disabled={loading}
              style={{ marginTop: 8 }}
            >
              {loading ? (
                <>
                  <svg width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.8" viewBox="0 0 24 24"
                    style={{ animation: "spin 1.2s linear infinite" }}>
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/>
                  </svg>
                  Uploading Document...
                </>
              ) : (
                <>
                  <svg width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.8" viewBox="0 0 24 24">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  Upload Document
                </>
              )}
            </button>

          </div>
        </div>

        {/* ════ MY DOCUMENTS TABLE ════ */}
        <div style={{
          background: "#fff",
          border: "1px solid #e2e8f0",
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,.06), 0 20px 40px rgba(0,0,0,.04)",
          backdropFilter: "blur(20px)",
        }}>

          {/* table header */}
          <div style={{
            padding: "24px 32px",
            borderBottom: "1px solid #f1f5f9",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            background: "linear-gradient(135deg, #ffffff 0%, #fafbff 100%)",
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#0f172a",
                  letterSpacing: "-0.015em",
                }}>My</span>
                <span style={{
                  fontSize: 22,
                  fontWeight: 700,
                  background: "linear-gradient(135deg, var(--accent), var(--accent2))",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>Documents</span>
              </div>
              <p style={{ fontSize: 14, color: "#94a3b8", marginTop: 4, fontWeight: 500 }}>
                {documents.length} document submission{documents.length !== 1 ? "s" : ""}
              </p>
            </div>
            <button
              onClick={fetchDocuments}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "#fff", border: "1px solid #e2e8f0",
                color: "#64748b", fontSize: 14, fontWeight: 600,
                padding: "10px 16px", borderRadius: 10,
                cursor: "pointer", fontFamily: "'Inter', sans-serif",
                boxShadow: "0 2px 8px rgba(0,0,0,.06)",
                transition: "all .2s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "var(--accent)";
                e.target.style.color = "#fff";
                e.target.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "#fff";
                e.target.style.color = "#64748b";
                e.target.style.transform = "none";
              }}
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
                <path d="M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
                <path d="M8 16H3v5"/>
              </svg>
              Refresh
            </button>
          </div>

          <div style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["#", "Title", "Description", "Status", "Remarks"].map((h) => (
                    <th key={h} style={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {documents.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div style={{ padding: "64px 24px", textAlign: "center" }}>
                        <div style={{
                          width: 64, height: 64, borderRadius: 16,
                          background: "linear-gradient(135deg, #f8fafc, #f1f5f9)",
                          border: "2px solid #e2e8f0",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          margin: "0 auto 20px",
                        }}>
                          <svg width="28" height="28" fill="none" stroke="#94a3b8" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                            <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                          </svg>
                        </div>
                        <p style={{ fontSize: 16, fontWeight: 700, color: "#334155", marginBottom: 8 }}>
                          No documents yet
                        </p>
                        <p style={{ fontSize: 14, color: "#94a3b8", fontWeight: 500 }}>
                          Upload your first document using the form on the left to get started
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  documents.map((doc, i) => (
                    <tr key={doc.id} className="up-tr">
                      <td style={{
                        ...TD,
                        width: 56,
                        color: "#94a3b8",
                        fontWeight: 800,
                        fontSize: 14
                      }}>
                        {String(i + 1).padStart(2, "0")}
                      </td>
                      <td style={{ ...TD, maxWidth: 240 }}>
                        <div style={{
                          fontWeight: 700,
                          color: "#0f172a",
                          fontSize: 15,
                          marginBottom: 6,
                          letterSpacing: "-0.01em",
                        }}>
                          {doc.title}
                        </div>

                      </td>
                      <td style={{ ...TD, maxWidth: 260 }}>
                        <span style={{
                          fontSize: 14.5,
                          color: "#64748b",
                          display: "block",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: 260,
                          fontWeight: 500,
                        }}>{doc.description || "—"}</span>
                      </td>
                      <td style={TD}>
                        <StatusBadge status={doc.status} />
                      </td>
                      <td style={TD}>
                        <span style={{
                          fontSize: 14.5,
                          color: doc.remarks ? "#475569" : "#cbd5e1",
                          fontWeight: 500,
                        }}>
                          {doc.remarks || "—"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* footer stats */}
          {documents.length > 0 && (
            <div style={{
              padding: "18px 24px",
              borderTop: "1px solid #f1f5f9",
              display: "flex", alignItems: "center", gap: 20,
              background: "#fafbfc",
            }}>
              {[
                { label: "Approved", count: documents.filter(d => d.status === "APPROVED").length, color: "#059669", bg: "#f0fdf4", border: "#6ee7b7" },
                { label: "Pending",  count: documents.filter(d => !d.status || d.status === "PENDING").length, color: "#d97706", bg: "#fef3c7", border: "#fcd34d" },
                { label: "Rejected", count: documents.filter(d => d.status === "REJECTED").length, color: "#dc2626", bg: "#fef2f2", border: "#fca5a5" },
              ].map((s) => (
                <span key={s.label} style={{
                  fontSize: 13, fontWeight: 700,
                  padding: "6px 14px", borderRadius: 9999,
                  background: s.bg, color: s.color, border: `1px solid ${s.border}`,
                  boxShadow: "0 2px 8px rgba(0,0,0,.08)",
                  letterSpacing: "-0.01em",
                }}>
                  {s.count} {s.label.toLowerCase()}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <Toast toast={toast} />
    </div>
  );
}
