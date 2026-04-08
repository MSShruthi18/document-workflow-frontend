import React, { useEffect, useRef, useState } from "react";
import API from "../services/api";

const AUTH = {
  headers: {
    Authorization: "Basic " + btoa("admin:admin123"),
  },
};

const initials = (name) =>
  (name || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');

*, *::before, *::after {
  box-sizing: border-box;
}

:root {
  --bg: #f8fafc;
  --card: #ffffff;
  --card-2: #f1f5f9;
  --border: #e2e8f0;
  --text: #0f172a;
  --muted: #64748b;
  --accent: #6366f1;
  --accent-soft: #eef2ff;
  --green: #10b981;
  --green-soft: #ecfdf5;
  --amber: #f59e0b;
  --amber-soft: #fffbeb;
  --red: #ef4444;
  --red-soft: #fef2f2;
}

body {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
}

.da-page {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.da-topbar {
  height: 64px;
  background: #111827;
  color: #fff;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.da-brand {
  font-size: 16px;
  font-weight: 600;
}

.da-topbar-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.da-admin-tag {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.da-logout {
  border: none;
  background: #f43f5e;
  color: #fff;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 600;
}

.da-wrap {
  max-width: 1440px;
  margin: 0 auto;
  padding: 36px 32px 64px;
}

.da-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
}

.da-title {
  font-family: 'Syne', sans-serif;
  font-size: 30px;
  line-height: 1.2;
  letter-spacing: 0.01em;
  margin: 0 0 8px;
  color: #0f172a;
}

.da-sub {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
}

.da-refresh {
  border: none;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: #fff;
  border-radius: 12px;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.18);
}

.da-refresh:hover {
  transform: translateY(-1px);
}

.da-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 22px;
}

.da-stat {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px 20px;
  min-height: 92px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
}

.da-stat-label {
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 10px;
  font-weight: 600;
}

.da-stat-value {
  font-size: 32px;
  line-height: 1;
  font-weight: 800;
  color: var(--text);
}

.da-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.da-tabs {
  display: flex;
  gap: 8px;
  background: transparent;
}

.da-tab {
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--muted);
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.18s ease;
}

.da-tab:hover {
  border-color: #c7d2fe;
  background: var(--accent-soft);
  color: var(--accent);
}

.da-tab.on {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.da-search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 260px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 12px;
}

.da-search input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text);
  font-size: 14px;
  font-family: 'DM Sans', sans-serif;
}

.da-table-wrap {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
}

.da-table {
  width: 100%;
  border-collapse: collapse;
}

.da-th {
  background: #f8fafc;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 12px;
  font-weight: 700;
  text-align: left;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
}

.da-td {
  padding: 16px 18px;
  border-bottom: 1px solid #eef2f7;
  vertical-align: middle;
}

.da-row:hover {
  background: #fafcff;
}

.da-doc-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 4px;
}

.da-doc-desc {
  font-size: 12px;
  color: var(--muted);
}

.da-user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.da-avatar {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.da-badge {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.da-actions {
  display: flex;
  gap: 8px;
}

.da-btn {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: #fff;
  cursor: pointer;
  font-size: 14px;
  transition: 0.18s ease;
}

.da-btn:hover {
  transform: translateY(-1px);
}

.da-btn.approve:hover {
  background: var(--green-soft);
  border-color: #a7f3d0;
}

.da-btn.reject:hover {
  background: var(--red-soft);
  border-color: #fecaca;
}

.da-btn.delete:hover {
  background: #fff1f2;
  border-color: #fda4af;
}

.da-link {
  color: var(--accent);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
}

.da-link:hover {
  text-decoration: underline;
}

.da-empty {
  padding: 56px 20px;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
}

.da-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  color: var(--muted);
  font-size: 13px;
}

.da-clear {
  border: none;
  background: transparent;
  color: var(--accent);
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 1024px) {
  .da-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .da-wrap {
    padding: 24px 16px 40px;
  }

  .da-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .da-stats {
    grid-template-columns: 1fr;
  }

  .da-search {
    width: 100%;
  }

  .da-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .da-tabs {
    flex-wrap: wrap;
  }
}
`;

function StatusBadge({ status }) {
  const s = status || "PENDING";

  const map = {
    PENDING: {
      label: "Pending",
      color: "#b45309",
      bg: "#fffbeb",
      border: "#fde68a",
    },
    APPROVED: {
      label: "Approved",
      color: "#047857",
      bg: "#ecfdf5",
      border: "#a7f3d0",
    },
    REJECTED: {
      label: "Rejected",
      color: "#b91c1c",
      bg: "#fef2f2",
      border: "#fecaca",
    },
  };

  const item = map[s] || map.PENDING;

  return (
    <span
      className="da-badge"
      style={{
        color: item.color,
        background: item.bg,
        border: `1px solid ${item.border}`,
      }}
    >
      {item.label}
    </span>
  );
}

export default function AdminDocuments() {
  const [documents, setDocuments] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    if (!document.getElementById("admin-docs-styles")) {
      const style = document.createElement("style");
      style.id = "admin-docs-styles";
      style.innerHTML = STYLES;
      document.head.appendChild(style);
    }
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const res = await API.get("/documents", AUTH);
      setDocuments(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load failed:", err);
      alert(err?.response?.data?.message || "Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      fetchDocuments();
    }
  }, []);

  const approveDoc = async (id) => {
    try {
      await API.put(`/documents/${id}/approve?remarks=Approved`, {}, AUTH);
      setDocuments((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: "APPROVED" } : d))
      );
    } catch (err) {
      console.error("Approve failed:", err);
      alert(err?.response?.data?.message || "Approve failed");
    }
  };

  const rejectDoc = async (id) => {
    try {
      await API.put(`/documents/${id}/reject?remarks=Rejected`, {}, AUTH);
      setDocuments((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: "REJECTED" } : d))
      );
    } catch (err) {
      console.error("Reject failed:", err);
      alert(err?.response?.data?.message || "Reject failed");
    }
  };

 const deleteDoc = async (id) => {

   if (!window.confirm("Delete this document?")) return;

   try {

     await API.delete(`/documents/${id}`, AUTH);

     setDocuments(prev =>
       prev.filter(d => d.id !== id)
     );

     alert("Document deleted");

   } catch (err) {

     console.error(err);
     alert("Delete failed");

   }
 };

  const counts = {
    ALL: documents.length,
    PENDING: documents.filter((d) => !d.status || d.status === "PENDING").length,
    APPROVED: documents.filter((d) => d.status === "APPROVED").length,
    REJECTED: documents.filter((d) => d.status === "REJECTED").length,
  };

  const FILTERS = ["ALL", "PENDING", "APPROVED", "REJECTED"];

  const filtered = documents.filter((d) => {
    const matchesStatus =
      filter === "ALL" ||
      d.status === filter ||
      (filter === "PENDING" && !d.status);

    const q = search.trim().toLowerCase();

    const matchesSearch =
      !q ||
      d.title?.toLowerCase().includes(q) ||
      d.description?.toLowerCase().includes(q) ||
      d.uploadedBy?.toLowerCase().includes(q);

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="da-page">


      <div className="da-wrap">
        <div className="da-head">
          <div>
            <h1 className="da-title">Document Approvals</h1>
            <p className="da-sub">
              {documents.length} total document{documents.length !== 1 ? "s" : ""}
            </p>
          </div>

          <button className="da-refresh" onClick={fetchDocuments}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        <div className="da-stats">
          <div className="da-stat">
            <div className="da-stat-label">Total</div>
            <div className="da-stat-value">{counts.ALL}</div>
          </div>
          <div className="da-stat">
            <div className="da-stat-label">Pending</div>
            <div className="da-stat-value">{counts.PENDING}</div>
          </div>
          <div className="da-stat">
            <div className="da-stat-label">Approved</div>
            <div className="da-stat-value">{counts.APPROVED}</div>
          </div>
          <div className="da-stat">
            <div className="da-stat-label">Rejected</div>
            <div className="da-stat-value">{counts.REJECTED}</div>
          </div>
        </div>

        <div className="da-toolbar">
          <div className="da-tabs">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`da-tab ${filter === f ? "on" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0) + f.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          <div className="da-search">
            <input
              type="text"
              placeholder="Search title, description, or user"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="da-table-wrap">
          <table className="da-table">
            <thead>
              <tr>
                <th className="da-th">#</th>
                <th className="da-th">Document</th>
                <th className="da-th">Uploaded By</th>
                <th className="da-th">Status</th>
                <th className="da-th">File</th>
                <th className="da-th">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td className="da-empty" colSpan={6}>
                    No documents found.
                  </td>
                </tr>
              ) : (
                filtered.map((doc, i) => (
                  <tr key={doc.id} className="da-row">
                    <td className="da-td">{i + 1}</td>

                    <td className="da-td">
                      <div className="da-doc-title">{doc.title || "Untitled"}</div>
                      <div className="da-doc-desc">{doc.description || "No description"}</div>
                    </td>

                    <td className="da-td">
                      <div className="da-user">
                        <div className="da-avatar">{initials(doc.uploadedBy)}</div>
                        <span>{doc.uploadedBy || "Unknown"}</span>
                      </div>
                    </td>

                    <td className="da-td">
                      <StatusBadge status={doc.status} />
                    </td>

                    <td className="da-td">
                      {doc.fileName ? (
                        <a
                          className="da-link"
                          href={`http://localhost:8080/documents/download/${doc.fileName}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Download
                        </a>
                      ) : (
                        <span style={{ color: "#94a3b8" }}>—</span>
                      )}
                    </td>

                    <td className="da-td">
                      <div className="da-actions">
                        <button
                          className="da-btn approve"
                          onClick={() => approveDoc(doc.id)}
                          title="Approve"
                        >
                          ✓
                        </button>
                        <button
                          className="da-btn reject"
                          onClick={() => rejectDoc(doc.id)}
                          title="Reject"
                        >
                          ✕
                        </button>
                        <button
                          className="da-btn delete"
                          onClick={() => deleteDoc(doc.id)}
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div className="da-footer">
            <span>
              Showing {filtered.length} of {documents.length} documents
            </span>

            {(filter !== "ALL" || search) && (
              <button
                className="da-clear"
                onClick={() => {
                  setFilter("ALL");
                  setSearch("");
                }}
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}