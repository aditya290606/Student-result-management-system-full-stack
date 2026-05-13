import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const API = "http://localhost:5000/api";

function Spin() {
  return (
    <svg width="22" height="22" viewBox="0 0 16 16" style={{ animation: "spin 0.8s linear infinite", display: "inline-block" }}>
      <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(20,184,166,0.15)" strokeWidth="2" />
      <path d="M8 2 A6 6 0 0 1 14 8" fill="none" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const gradeColor = g => {
  if (g === "O" || g === "A+" || g === "A") return "#34d399";
  if (g === "B+" || g === "B") return "#38bdf8";
  if (g === "C") return "#fbbf24";
  if (g === "F") return "#fb7185";
  return "var(--text-2)";
};

export default function StudentDashboard() {
  const [results, setResults] = useState([]);
  const [semester, setSemester] = useState("");
  const [gpa, setGpa] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [info, setInfo] = useState({ username: "", rollNumber: "", email: "" });
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "My Results · SRMAP";
    const token = localStorage.getItem("studentToken");
    if (!token) { navigate("/student-login"); return; }
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      localStorage.setItem("studentUsername", payload.username);
      localStorage.setItem("studentRoll", payload.rollNumber || "");
      setInfo({ username: payload.username, rollNumber: payload.rollNumber || "", email: payload.email || "" });
    } catch { navigate("/student-login"); return; }
    loadResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadResults = async (sem = "") => {
    setLoading(true); setError("");
    const token = localStorage.getItem("studentToken");
    try {
      const { data } = await axios.get(`${API}/results/my${sem ? `?semester=${sem}` : ""}`, { headers: { Authorization: `Bearer ${token}` } });
      setResults(data);
      if (data.length > 0) setGpa((data.reduce((a, b) => a + Number(b.marks), 0) / (data.length * 10)).toFixed(2));
      else { setGpa(null); setError(sem ? `No results found for Semester ${sem}.` : "No results published yet."); }
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) { localStorage.removeItem("studentToken"); navigate("/student-login"); }
      else setError("Failed to load results.");
    } finally { setLoading(false); }
  };

  const applyFilter = () => loadResults(semester);
  const clearFilter = () => { setSemester(""); loadResults(); };
  const logout = () => { localStorage.removeItem("studentToken"); localStorage.removeItem("studentUsername"); navigate("/student-login"); };

  const totalMarks = results.reduce((a, b) => a + Number(b.marks), 0);
  const avgMarks = results.length > 0 ? (totalMarks / results.length).toFixed(1) : 0;

  const stats = results.length > 0 ? [
    { label: "GPA", value: gpa, color: "var(--accent)", icon: "🎯", bg: "rgba(20,184,166,0.06)" },
    { label: "Average", value: `${avgMarks}%`, color: "var(--blue)", icon: "📊", bg: "rgba(56,189,248,0.06)" },
    { label: "Highest", value: `${Math.max(...results.map(r => Number(r.marks)))}`, color: "var(--green)", icon: "🏆", bg: "rgba(52,211,153,0.06)" },
    { label: "Lowest", value: `${Math.min(...results.map(r => Number(r.marks)))}`, color: "var(--red)", icon: "📉", bg: "rgba(251,113,133,0.06)" },
  ] : [];

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      <div className="orb orb-1" /><div className="orb orb-3" />
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "2.25rem 1.75rem", position: "relative", zIndex: 1 }}>

        {/* Top bar */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2.75rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.5rem" }}>
              <div className="pulse-dot" />
              <p style={{ margin: 0, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                <span className="gradient-text">Student Portal · SRMAP</span>
              </p>
            </div>
            <h1 className="heading-font" style={{ margin: "0 0 0.5rem", fontSize: "2.2rem", fontWeight: 900, color: "var(--text-1)" }}>My Results</h1>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
              <div className="glass-card" style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.4rem 0.85rem", borderRadius: "2rem" }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: "var(--accent-grad)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.65rem", fontWeight: 800 }}>
                  {info.username.charAt(0).toUpperCase()}
                </div>
                <span className="i-mono" style={{ color: "var(--accent)", fontWeight: 700, fontSize: "0.82rem" }}>{info.username}</span>
              </div>
              {info.rollNumber && <span className="i-badge-accent" style={{ borderRadius: "2rem", padding: "0.25rem 0.65rem", fontSize: "0.68rem", fontWeight: 700 }}>{info.rollNumber}</span>}
              {info.email && <span style={{ color: "var(--text-3)", fontSize: "0.75rem" }}>· {info.email}</span>}
            </div>
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="i-btn-ghost" onClick={logout}
            style={{ borderRadius: "2rem", padding: "0.6rem 1.25rem", fontSize: "0.78rem", gap: "0.4rem" }}>Sign Out</motion.button>
        </motion.div>

        {/* Stats */}
        <AnimatePresence>
          {stats.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "1rem", marginBottom: "1.85rem" }}>
              {stats.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -3 }} className="i-card" style={{ borderRadius: "var(--radius)", padding: "1.3rem", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: `radial-gradient(circle, ${s.bg}, transparent 70%)`, pointerEvents: "none" }} />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <p style={{ margin: 0, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-3)", textTransform: "uppercase" }}>{s.label}</p>
                    <span style={{ fontSize: "1rem" }}>{s.icon}</span>
                  </div>
                  <p className="i-mono" style={{ margin: 0, fontSize: "1.75rem", fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filter */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="i-card" style={{ borderRadius: "var(--radius)", padding: "1rem 1.25rem", marginBottom: "1.5rem", display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
          <input className="i-input i-mono" placeholder="Semester (1, 2, 3…)"
            style={{ flex: "1 1 200px", borderRadius: "0.5rem", padding: "0.65rem 1rem", fontSize: "0.85rem" }}
            value={semester} onChange={e => setSemester(e.target.value)} onKeyDown={e => e.key === "Enter" && applyFilter()} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="i-btn-accent" onClick={applyFilter} disabled={loading}
            style={{ borderRadius: "0.5rem", padding: "0.65rem 1.25rem", flexShrink: 0, fontSize: "0.82rem" }}>Filter</motion.button>
          {semester && <button className="i-btn-ghost" onClick={clearFilter} style={{ borderRadius: "0.5rem", padding: "0.65rem 1rem", flexShrink: 0, fontSize: "0.8rem" }}>All Semesters</button>}
        </motion.div>

        {/* Error */}
        <AnimatePresence>
          {error && <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="i-badge-red" style={{ borderRadius: "0.6rem", padding: "0.8rem 1rem", fontSize: "0.82rem", marginBottom: "1.25rem" }}>{error}</motion.div>}
        </AnimatePresence>

        {loading && <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}><Spin /></div>}

        {/* Results table */}
        <AnimatePresence>
          {!loading && results.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="i-card" style={{ borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
              <div style={{ padding: "1.1rem 1.5rem", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(10,15,30,0.4)" }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, color: "var(--text-1)", fontSize: "0.95rem" }}>{results[0].name}</p>
                  <p className="i-mono" style={{ margin: "0.15rem 0 0", fontSize: "0.75rem", color: "var(--accent)" }}>{results[0].rollNumber}</p>
                </div>
                <span className="i-badge-accent" style={{ borderRadius: "2rem", padding: "0.3rem 0.75rem", fontSize: "0.68rem", fontWeight: 700 }}>
                  {results.length} SUBJECT{results.length !== 1 ? "S" : ""}{semester ? ` · SEM ${semester}` : ""}
                </span>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
                  <thead><tr>
                    {["Subject", "Semester", "Marks", "Grade"].map(h => (
                      <th key={h} style={{ padding: "0.85rem 1.5rem", textAlign: "left", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-3)", textTransform: "uppercase", borderBottom: "1px solid var(--border)", background: "rgba(10,15,30,0.3)" }}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {results.map((d, i) => (
                      <motion.tr key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                        style={{ borderBottom: "1px solid var(--border)", transition: "background 0.15s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(20,184,166,0.02)"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <td style={{ padding: "1rem 1.5rem", fontWeight: 600, color: "var(--text-1)", fontSize: "0.9rem" }}>{d.subject}</td>
                        <td style={{ padding: "1rem 1.5rem" }}><span className="i-mono" style={{ color: "var(--text-2)", fontSize: "0.8rem", padding: "0.2rem 0.5rem", borderRadius: "0.3rem", background: "rgba(56,189,248,0.06)", border: "1px solid rgba(56,189,248,0.1)" }}>SEM {d.semester}</span></td>
                        <td style={{ padding: "1rem 1.5rem" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                            <div style={{ width: 80, height: 5, background: "rgba(255,255,255,0.04)", borderRadius: 10, overflow: "hidden" }}>
                              <motion.div initial={{ width: 0 }} animate={{ width: `${d.marks}%` }} transition={{ delay: 0.2 + i * 0.05, duration: 0.6 }}
                                style={{ height: "100%", borderRadius: 10, background: d.marks >= 80 ? "var(--accent-grad)" : d.marks >= 50 ? "linear-gradient(135deg, var(--blue), var(--blue-d))" : "linear-gradient(135deg, var(--red), var(--red-d))" }} />
                            </div>
                            <span className="i-mono" style={{ fontWeight: 700, color: "var(--accent)", fontSize: "0.88rem" }}>{d.marks}</span>
                            <span style={{ color: "var(--text-3)", fontSize: "0.7rem" }}>/100</span>
                          </div>
                        </td>
                        <td style={{ padding: "1rem 1.5rem" }}><span className="i-mono" style={{ fontWeight: 800, fontSize: "0.95rem", color: gradeColor(d.grade) }}>{d.grade}</span></td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", background: "rgba(20,184,166,0.02)" }}>
                <span style={{ fontSize: "0.78rem", color: "var(--text-2)", fontWeight: 600 }}>Total: <span className="i-mono" style={{ color: "var(--accent)", fontWeight: 700 }}>{totalMarks}</span> / {results.length * 100}</span>
                <span style={{ fontSize: "0.78rem", color: "var(--text-2)", fontWeight: 600 }}>Average: <span className="i-mono" style={{ color: "var(--accent)", fontWeight: 700 }}>{avgMarks}%</span></span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && results.length === 0 && !error && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="i-card"
            style={{ borderRadius: "var(--radius-xl)", padding: "4rem 2rem", textAlign: "center" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📋</div>
            <p className="heading-font" style={{ margin: "0 0 0.5rem", fontWeight: 700, color: "var(--text-1)", fontSize: "1.1rem" }}>No results yet</p>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--text-3)" }}>Your results will appear here once published by the admin.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
