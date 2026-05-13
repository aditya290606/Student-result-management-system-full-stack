import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const API = "http://localhost:5000/api";

// Attaches admin JWT to every request; redirects to /login on 401
function authAxios() {
  const token = localStorage.getItem("token");
  const instance = axios.create({
    headers: { Authorization: token ? `Bearer ${token}` : "" },
  });
  instance.interceptors.response.use(
    res => res,
    err => {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
      return Promise.reject(err);
    }
  );
  return instance;
}

function Spin() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ animation: "spin 0.8s linear infinite", display: "inline-block" }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(20,184,166,0.2)" strokeWidth="2" />
      <path d="M8 2 A6 6 0 0 1 14 8" fill="none" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SpinDark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ animation: "spin 0.8s linear infinite", display: "inline-block" }}>
      <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="2" />
      <path d="M8 2 A6 6 0 0 1 14 8" fill="none" stroke="#0a0c12" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
        className="i-card" style={{ borderRadius: "0.75rem", padding: "2rem", width: "100%", maxWidth: 460 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h3 style={{ margin: 0, fontWeight: 700, color: "var(--text-1)", fontSize: "1rem" }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-3)", fontSize: "1.2rem", lineHeight: 1 }}>×</button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}

function StatusBadge({ type, text }) {
  if (!text) return null;
  return (
    <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className={type === "success" ? "i-badge-green" : "i-badge-red"}
      style={{ borderRadius: "0.5rem", padding: "0.65rem 1rem", fontSize: "0.82rem", marginBottom: "1rem" }}>
      {text}
    </motion.div>
  );
}

// ── Add Result Tab ─────────────────────────────────────────────────────────────
function AddResultTab() {
  const empty = { rollNumber: "", name: "", subject: "", marks: "", grade: "", semester: "" };
  const [form, setForm]               = useState(empty);
  const [loading, setLoading]         = useState(false);
  const [msg, setMsg]                 = useState({ type: "", text: "" });
  const [students, setStudents]       = useState([]);
  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [pickerOpen, setPickerOpen]   = useState(false);

  useEffect(() => {
    authAxios().get(`${API}/students`).then(r => setStudents(r.data)).catch(() => {});
  }, []);

  const filtered = students.filter(s =>
    !studentSearch ||
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(studentSearch.toLowerCase()) ||
    (s.rollNumber || "").toLowerCase().includes(studentSearch.toLowerCase())
  );

  const pickStudent = (s) => {
    setSelectedStudent(s);
    setForm(p => ({ ...p, rollNumber: s.rollNumber || "", name: `${s.firstName} ${s.lastName}` }));
    setStudentSearch(""); setPickerOpen(false); setMsg({ type: "", text: "" });
  };

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setMsg({ type: "", text: "" }); };

  const submit = async () => {
    if (!selectedStudent) return setMsg({ type: "error", text: "Please select a student first." });
    if (!form.subject.trim() || !form.marks || !form.grade.trim() || !form.semester.trim())
      return setMsg({ type: "error", text: "All result fields are required." });
    setLoading(true);
    try {
      await authAxios().post(`${API}/results/add`, { ...form, marks: Number(form.marks) });
      setMsg({ type: "success", text: `Result saved for ${form.name} (${form.rollNumber}).` });
      setForm(empty); setSelectedStudent(null);
    } catch { setMsg({ type: "error", text: "Failed to save result." }); }
    finally { setLoading(false); }
  };

  const resultFields = [
    { k: "semester", label: "Semester", ph: "1" },
    { k: "subject",  label: "Subject",  ph: "Mathematics" },
    { k: "marks",    label: "Marks",    ph: "0 – 100", type: "number" },
    { k: "grade",    label: "Grade",    ph: "A+", mono: true },
  ];

  return (
    <div>
      <p style={{ margin: "0 0 0.3rem", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.14em", color: "var(--accent)", textTransform: "uppercase" }}>New Entry</p>
      <h1 style={{ margin: "0 0 1.75rem", fontSize: "1.75rem", fontWeight: 800, color: "var(--text-1)" }}>Add Result</h1>
      <div className="i-card" style={{ borderRadius: "0.75rem", padding: "1.75rem" }}>
        <AnimatePresence><StatusBadge type={msg.type} text={msg.text} /></AnimatePresence>

        {/* Student picker */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label className="i-label">Select Student</label>
          <div style={{ position: "relative" }}>
            <button onClick={() => setPickerOpen(p => !p)} style={{
              width: "100%", textAlign: "left", borderRadius: "0.5rem", padding: "0.75rem 1rem",
              cursor: "pointer", background: "var(--card-2)", border: "1px solid var(--border-hi)",
              color: selectedStudent ? "var(--text-1)" : "var(--text-3)",
              fontWeight: selectedStudent ? 700 : 400, fontSize: "0.9rem",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              {selectedStudent
                ? <span>{selectedStudent.firstName} {selectedStudent.lastName}
                    <span className="i-mono" style={{ color: "var(--accent)", marginLeft: "0.75rem", fontSize: "0.8rem" }}>
                      {selectedStudent.rollNumber}
                    </span>
                  </span>
                : "— Choose a registered student —"}
              <span style={{ color: "var(--text-3)", fontSize: "0.7rem" }}>{pickerOpen ? "▲" : "▼"}</span>
            </button>

            <AnimatePresence>
              {pickerOpen && (
                <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                  style={{
                    position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, zIndex: 50,
                    background: "var(--surface)", border: "1px solid var(--border-hi)",
                    borderRadius: "0.6rem", boxShadow: "0 8px 32px rgba(0,0,0,0.4)", overflow: "hidden",
                  }}>
                  <div style={{ padding: "0.6rem" }}>
                    <input className="i-input" placeholder="Search name or roll number…" autoFocus
                      style={{ borderRadius: "0.4rem", padding: "0.6rem 0.9rem", fontSize: "0.85rem" }}
                      value={studentSearch} onChange={e => setStudentSearch(e.target.value)} />
                  </div>
                  <div style={{ maxHeight: 220, overflowY: "auto" }}>
                    {filtered.length === 0
                      ? <p style={{ padding: "1rem", textAlign: "center", color: "var(--text-3)", fontSize: "0.82rem" }}>No students found.</p>
                      : filtered.map(s => (
                        <button key={s._id} onClick={() => pickStudent(s)} style={{
                          display: "flex", justifyContent: "space-between", alignItems: "center",
                          width: "100%", padding: "0.7rem 1rem", border: "none", background: "transparent",
                          cursor: "pointer", borderBottom: "1px solid var(--border)", transition: "background 0.1s",
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(20,184,166,0.02)"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                          <span style={{ color: "var(--text-1)", fontWeight: 600 }}>{s.firstName} {s.lastName}</span>
                          <span className="i-mono" style={{ color: "var(--accent)", fontSize: "0.78rem", fontWeight: 700 }}>{s.rollNumber || "—"}</span>
                        </button>
                      ))
                    }
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Result fields — appear after student is selected */}
        <AnimatePresence>
          {selectedStudent && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.25rem" }}>
                {resultFields.map(({ k, label, ph, type, mono }) => (
                  <div key={k}>
                    <label className="i-label">{label}</label>
                    <input className={`i-input${mono ? " i-mono" : ""}`} type={type || "text"} placeholder={ph}
                      style={{ borderRadius: "0.5rem", padding: "0.75rem 1rem" }}
                      value={form[k]} onChange={e => set(k, e.target.value)} />
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1.75rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border)" }}>
          <motion.button whileHover={{ scale: selectedStudent ? 1.02 : 1 }} whileTap={{ scale: selectedStudent ? 0.98 : 1 }}
            className="i-btn-accent" onClick={submit} disabled={loading || !selectedStudent}
            style={{ borderRadius: "0.5rem", padding: "0.8rem 2rem", gap: "0.5rem", opacity: selectedStudent ? 1 : 0.45 }}>
            {loading ? <><SpinDark />Saving…</> : "Add Result →"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

// ── Results CRUD Tab ───────────────────────────────────────────────────────────
function ResultsTab() {
  const [searchRoll, setSearchRoll] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [editRow, setEditRow] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  const search = async () => {
    if (!searchRoll.trim()) return setMsg({ type: "error", text: "Enter a roll number." });
    setLoading(true); setMsg({ type: "", text: "" }); setResults([]);
    try {
      const { data } = await authAxios().get(`${API}/results/${searchRoll.trim()}`);
      if (!data.length) setMsg({ type: "error", text: "No results found." });
      else setResults(data);
    } catch { setMsg({ type: "error", text: "Fetch failed." }); }
    finally { setLoading(false); }
  };

  const saveEdit = async () => {
    setSaving(true);
    try {
      const { data } = await authAxios().put(`${API}/results/edit/${editRow._id}`, { ...editForm, marks: Number(editForm.marks) });
      setResults(prev => prev.map(r => r._id === data._id ? data : r));
      setEditRow(null); setMsg({ type: "success", text: "Result updated." });
    } catch { setMsg({ type: "error", text: "Update failed." }); }
    finally { setSaving(false); }
  };

  const del = async (id) => {
    if (!window.confirm("Delete this result? This cannot be undone.")) return;
    try {
      await authAxios().delete(`${API}/results/delete/${id}`);
      setResults(prev => prev.filter(r => r._id !== id));
      setMsg({ type: "success", text: "Result deleted." });
    } catch { setMsg({ type: "error", text: "Delete failed." }); }
  };

  return (
    <div>
      <p style={{ margin: "0 0 0.3rem", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.14em", color: "var(--accent)", textTransform: "uppercase" }}>CRUD</p>
      <h1 style={{ margin: "0 0 1.75rem", fontSize: "1.75rem", fontWeight: 800, color: "var(--text-1)" }}>Manage Results</h1>

      <div className="i-card" style={{ borderRadius: "0.75rem", padding: "1.25rem", marginBottom: "1.25rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <input className="i-input i-mono" placeholder="Search by Roll Number…"
          style={{ flex: "1 1 200px", borderRadius: "0.5rem", padding: "0.75rem 1rem" }}
          value={searchRoll} onChange={e => setSearchRoll(e.target.value)} onKeyDown={e => e.key === "Enter" && search()} />
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="i-btn-accent" onClick={search} disabled={loading}
          style={{ borderRadius: "0.5rem", padding: "0.75rem 1.5rem", gap: "0.5rem", flexShrink: 0 }}>
          {loading ? <><SpinDark />Searching…</> : "Search →"}
        </motion.button>
      </div>

      <AnimatePresence><StatusBadge type={msg.type} text={msg.text} /></AnimatePresence>

      {results.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="i-card" style={{ borderRadius: "0.75rem", overflow: "hidden" }}>
          <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ margin: 0, fontWeight: 700, color: "var(--text-1)", fontSize: "0.95rem" }}>{results[0].name}</p>
              <p className="i-mono" style={{ margin: 0, fontSize: "0.75rem", color: "var(--accent)" }}>{results[0].rollNumber}</p>
            </div>
            <span className="i-badge-accent" style={{ borderRadius: "0.3rem", padding: "0.2rem 0.6rem", fontSize: "0.68rem", fontWeight: 700 }}>{results.length} RECORDS</span>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--surface)" }}>
                  {["Subject", "Sem", "Marks", "Grade", "Actions"].map(h => (
                    <th key={h} style={{ padding: "0.7rem 1rem", textAlign: "left", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", color: "var(--text-3)", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((d, i) => (
                  <motion.tr key={d._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    style={{ borderBottom: "1px solid var(--border)" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(20,184,166,0.02)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "0.8rem 1rem", color: "var(--text-1)", fontWeight: 600 }}>{d.subject}</td>
                    <td className="i-mono" style={{ padding: "0.8rem 1rem", color: "var(--text-2)", fontSize: "0.82rem" }}>{d.semester}</td>
                    <td className="i-mono" style={{ padding: "0.8rem 1rem", color: "var(--accent)", fontWeight: 700 }}>{d.marks}<span style={{ color: "var(--text-3)", fontWeight: 400, fontSize: "0.75rem" }}>/100</span></td>
                    <td className="i-mono" style={{ padding: "0.8rem 1rem", fontWeight: 800, color: d.grade === "F" ? "#ef4444" : "#10b981" }}>{d.grade}</td>
                    <td style={{ padding: "0.8rem 1rem" }}>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        <button className="i-btn-blue" onClick={() => { setEditRow(d); setEditForm({ subject: d.subject, marks: d.marks, grade: d.grade, semester: d.semester }); }}
                          style={{ borderRadius: "0.35rem", padding: "0.35rem 0.75rem", fontSize: "0.75rem", gap: "0.3rem" }}>Edit</button>
                        <button className="i-btn-danger" onClick={() => del(d._id)}
                          style={{ borderRadius: "0.35rem", padding: "0.35rem 0.75rem", fontSize: "0.75rem", gap: "0.3rem" }}>Delete</button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {editRow && (
          <Modal title={`Edit — ${editRow.subject}`} onClose={() => setEditRow(null)}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[["subject","Subject"],["marks","Marks"],["grade","Grade"],["semester","Semester"]].map(([k, lbl]) => (
                <div key={k}>
                  <label className="i-label">{lbl}</label>
                  <input className={`i-input${k === "grade" ? " i-mono" : ""}`}
                    style={{ borderRadius: "0.5rem", padding: "0.7rem 1rem" }}
                    value={editForm[k] || ""} onChange={e => setEditForm(p => ({ ...p, [k]: e.target.value }))} />
                </div>
              ))}
              <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                <button className="i-btn-ghost" onClick={() => setEditRow(null)} style={{ flex: 1, borderRadius: "0.5rem", padding: "0.75rem" }}>Cancel</button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="i-btn-accent" onClick={saveEdit} disabled={saving}
                  style={{ flex: 1, borderRadius: "0.5rem", padding: "0.75rem", gap: "0.5rem" }}>
                  {saving ? <><SpinDark />Saving…</> : "Update →"}
                </motion.button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Students CRUD Tab ──────────────────────────────────────────────────────────
function StudentsTab() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [editS, setEditS] = useState(null);
  const [editForm, setEditForm] = useState({ rollNumber: "", username: "", email: "", password: "" });
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (q = "") => {
    setLoading(true);
    try {
      const { data } = await authAxios().get(`${API}/students${q ? `?search=${q}` : ""}`);
      setStudents(data);
    } catch { setMsg({ type: "error", text: "Failed to load students." }); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const saveEdit = async () => {
    setSaving(true);
    try {
      const payload = { rollNumber: editForm.rollNumber, username: editForm.username, email: editForm.email };
      if (editForm.password) payload.password = editForm.password;
      const { data } = await authAxios().put(`${API}/students/${editS._id}`, payload);
      setStudents(prev => prev.map(s => s._id === data._id ? data : s));
      setEditS(null); setMsg({ type: "success", text: "Student updated." });
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.error || "Update failed." });
    } finally { setSaving(false); }
  };

  const del = async (id, name) => {
    if (!window.confirm(`Delete student ${name}?`)) return;
    try {
      await authAxios().delete(`${API}/students/${id}`);
      setStudents(prev => prev.filter(s => s._id !== id));
      setMsg({ type: "success", text: "Student deleted." });
    } catch { setMsg({ type: "error", text: "Delete failed." }); }
  };

  return (
    <div>
      <p style={{ margin: "0 0 0.3rem", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.14em", color: "var(--accent)", textTransform: "uppercase" }}>Registry</p>
      <h1 style={{ margin: "0 0 1.75rem", fontSize: "1.75rem", fontWeight: 800, color: "var(--text-1)" }}>Registered Students</h1>

      <div className="i-card" style={{ borderRadius: "0.75rem", padding: "1.25rem", marginBottom: "1.25rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <input className="i-input" placeholder="Search roll number or email…"
          style={{ flex: "1 1 200px", borderRadius: "0.5rem", padding: "0.75rem 1rem" }}
          value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === "Enter" && load(search)} />
        <button className="i-btn-accent" onClick={() => load(search)}
          style={{ borderRadius: "0.5rem", padding: "0.75rem 1.5rem", flexShrink: 0 }}>Search →</button>
        <button className="i-btn-ghost" onClick={() => { setSearch(""); load(""); }}
          style={{ borderRadius: "0.5rem", padding: "0.75rem 1rem", flexShrink: 0 }}>Reset</button>
      </div>

      <AnimatePresence><StatusBadge type={msg.type} text={msg.text} /></AnimatePresence>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--accent)" }}><Spin /></div>
      ) : students.length === 0 ? (
        <div className="i-card" style={{ borderRadius: "0.75rem", padding: "3rem", textAlign: "center", color: "var(--text-3)" }}>
          No registered students found.
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="i-card" style={{ borderRadius: "0.75rem", overflow: "hidden" }}>
          <div style={{ padding: "0.85rem 1.25rem", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--text-2)", fontWeight: 600 }}>
              {students.length} student{students.length !== 1 ? "s" : ""} registered
            </p>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 480 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--surface)" }}>
                  {["Roll Number", "Username", "Email", "Actions"].map(h => (
                    <th key={h} style={{ padding: "0.7rem 1rem", textAlign: "left", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", color: "var(--text-3)", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <motion.tr key={s._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    style={{ borderBottom: "1px solid var(--border)" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(20,184,166,0.02)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td className="i-mono" style={{ padding: "0.8rem 1rem", color: "var(--accent)", fontWeight: 700, fontSize: "0.82rem" }}>{s.rollNumber || "—"}</td>
                    <td style={{ padding: "0.8rem 1rem", color: "var(--text-1)", fontWeight: 600 }}>{s.username}</td>
                    <td style={{ padding: "0.8rem 1rem", color: "var(--text-2)", fontSize: "0.85rem" }}>{s.email}</td>
                    <td style={{ padding: "0.8rem 1rem" }}>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        <button className="i-btn-blue" onClick={() => { setEditS(s); setEditForm({ rollNumber: s.rollNumber || "", username: s.username, email: s.email, password: "" }); }}
                          style={{ borderRadius: "0.35rem", padding: "0.35rem 0.75rem", fontSize: "0.75rem" }}>Edit</button>
                        <button className="i-btn-danger" onClick={() => del(s._id, s.rollNumber || s.username)}
                          style={{ borderRadius: "0.35rem", padding: "0.35rem 0.75rem", fontSize: "0.75rem" }}>Delete</button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {editS && (
          <Modal title={`Edit — ${editS.rollNumber || editS.username}`} onClose={() => setEditS(null)}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { k: "rollNumber", label: "Roll Number",              type: "text",     mono: true },
                { k: "username",   label: "Username",                 type: "text",     mono: true },
                { k: "email",      label: "Email",                    type: "email" },
                { k: "password",   label: "New Password (blank = keep)", type: "password" },
              ].map(({ k, label, type, mono }) => (
                <div key={k}>
                  <label className="i-label">{label}</label>
                  <input className={`i-input${mono ? " i-mono" : ""}`} type={type}
                    style={{ borderRadius: "0.5rem", padding: "0.7rem 1rem" }}
                    value={editForm[k] ?? ""} onChange={e => setEditForm(p => ({ ...p, [k]: e.target.value }))} />
                </div>
              ))}
              <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                <button className="i-btn-ghost" onClick={() => setEditS(null)} style={{ flex: 1, borderRadius: "0.5rem", padding: "0.75rem" }}>Cancel</button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="i-btn-accent" onClick={saveEdit} disabled={saving}
                  style={{ flex: 1, borderRadius: "0.5rem", padding: "0.75rem", gap: "0.5rem" }}>
                  {saving ? <><SpinDark />Saving…</> : "Update →"}
                </motion.button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main Admin Shell ───────────────────────────────────────────────────────────
const NAV = [
  { id: "add",      label: "Add Result",       tag: "CREATE" },
  { id: "results",  label: "Manage Results",   tag: "CRUD" },
  { id: "students", label: "Student Registry", tag: "CRUD" },
];

export default function Admin() {
  const [tab, setTab] = useState("add");
  const [adminName, setAdminName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Admin Panel · SRMAP";
    // Decode username from JWT
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setAdminName(payload.username || localStorage.getItem("adminUsername") || "");
      }
    } catch { /* ignore */ }
  }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex" }}>
      {/* Sidebar */}
      <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
        style={{ width: 240, background: "var(--surface)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh", flexShrink: 0 }}>
        {/* Brand */}
        <div style={{ padding: "1.5rem 1.25rem", borderBottom: "1px solid var(--border)" }}>
          <p style={{ margin: "0 0 0.15rem", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", color: "var(--accent)", textTransform: "uppercase" }}>SRMAP</p>
          <p style={{ margin: 0, fontSize: "1rem", fontWeight: 800, color: "var(--text-1)" }}>Admin Panel</p>
          <p style={{ margin: "0.1rem 0 0", fontSize: "0.72rem", color: "var(--text-3)" }}>Result Management System</p>
          {adminName && (
            <div style={{ marginTop: "0.85rem", paddingTop: "0.85rem", borderTop: "1px solid var(--border)" }}>
              <p style={{ margin: 0, fontSize: "0.68rem", color: "var(--text-3)", fontWeight: 500 }}>Welcome back,</p>
              <p style={{ margin: "0.1rem 0 0", fontSize: "0.88rem", fontWeight: 800, color: "var(--accent)" }}>{adminName}</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "1rem 0.75rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          {NAV.map(({ id, label }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`i-nav-item${tab === id ? " active" : ""}`}
              style={{ border: "none", background: "none", width: "100%", textAlign: "left" }}>
              <div style={{ flex: 1 }}>{label}</div>
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: "0.75rem", borderTop: "1px solid var(--border)" }}>
          <button className="i-nav-item" onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}
            style={{ border: "none", background: "none", width: "100%", textAlign: "left", color: "var(--text-3)" }}>
            Sign Out
          </button>
        </div>
      </motion.div>

      {/* Content */}
      <div style={{ flex: 1, padding: "2.5rem 2rem", overflowY: "auto" }}>
        <AnimatePresence mode="wait">
          {tab === "add"      && <motion.div key="add"      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><AddResultTab /></motion.div>}
          {tab === "results"  && <motion.div key="results"  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><ResultsTab /></motion.div>}
          {tab === "students" && <motion.div key="students" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><StudentsTab /></motion.div>}
        </AnimatePresence>
      </div>
    </div>
  );
}
