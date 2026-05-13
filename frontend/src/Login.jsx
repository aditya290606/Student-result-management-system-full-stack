import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Spinner() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ animation: "spin 0.8s linear infinite" }}>
      <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
      <path d="M8 2 A6 6 0 0 1 14 8" fill="none" stroke="#5eead4" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { document.title = "Admin Login · SRMAP"; }, []);

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setError(""); };

  const login = async () => {
    if (!form.username || !form.password) return setError("All fields required.");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username: form.username, password: form.password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("adminUsername", res.data.username);
      navigate("/admin");
    } catch { setError("Invalid username or password."); }
    finally { setLoading(false); }
  };

  const fields = [
    { k: "username", label: "Username", type: "text", ph: "Enter admin username", icon: "👤" },
    { k: "password", label: "Password", type: "password", ph: "••••••••", icon: "🔑" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem", position: "relative" }}>
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-3" />
      <div style={{ position: "fixed", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(56,189,248,0.06), transparent 70%)", bottom: "5%", left: "-5%", filter: "blur(60px)", pointerEvents: "none", animation: "orbFloat 22s ease-in-out -5s infinite alternate" }} />

      {/* Back button */}
      <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} style={{ position: "fixed", top: "1.5rem", left: "1.5rem", zIndex: 10 }}>
        <Link to="/" className="glass-card" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-2)", fontSize: "0.78rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.08em", textTransform: "uppercase", padding: "0.5rem 1rem", borderRadius: "2rem" }}>
          ← Home
        </Link>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: "420px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ marginBottom: "2.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "1.75rem" }}>
            <div style={{ width: 52, height: 52, borderRadius: "0.85rem", background: "linear-gradient(145deg, rgba(20,184,166,0.14), rgba(20,184,166,0.03))", border: "1px solid rgba(20,184,166,0.3)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 50px rgba(20,184,166,0.1)", overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(20,184,166,0.08), transparent)", animation: "bgShift 6s ease-in-out infinite alternate" }} />
              <img src="/srm-tree.png" alt="SRM AP" style={{ width: 36, height: 36, objectFit: "contain", position: "relative", zIndex: 1 }} />
            </div>
            <div>
              <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", margin: 0 }}><span className="gradient-text">SRMAP</span></p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-3)", margin: "0.15rem 0 0", fontWeight: 500 }}>Admin Portal</p>
            </div>
          </div>
          <h1 className="heading-font" style={{ fontSize: "2rem", fontWeight: 900, color: "var(--text-1)", margin: "0 0 0.4rem" }}>
            Admin Sign In
          </h1>
          <p style={{ color: "var(--text-2)", fontSize: "0.88rem", margin: 0 }}>
            Authorised personnel only
          </p>
        </div>

        {/* Card */}
        <div className="i-card" style={{ borderRadius: "var(--radius-xl)", padding: "2.25rem", position: "relative", overflow: "hidden" }}>
          {/* Decorative corner */}
          <div style={{ position: "absolute", top: -60, right: -60, width: 180, height: 180, background: "radial-gradient(circle, rgba(20,184,166,0.06), transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -40, left: -40, width: 120, height: 120, background: "radial-gradient(circle, rgba(56,189,248,0.04), transparent 70%)", pointerEvents: "none" }} />

          {/* Restricted badge */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.75rem", padding: "0.65rem 0.85rem", borderRadius: "0.6rem", background: "rgba(20,184,166,0.05)", border: "1px solid rgba(20,184,166,0.12)" }}>
            <svg width="14" height="14" fill="none" stroke="var(--accent)" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Single Admin Access Only</span>
          </div>

          {/* Alerts */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div key={error} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="i-badge-red" style={{ borderRadius: "0.6rem", padding: "0.8rem 1rem", fontSize: "0.82rem", marginBottom: "1.25rem" }}
              >{error}</motion.div>
            )}
          </AnimatePresence>

          {/* Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
            {fields.map(({ k, label, type, ph }) => (
              <div key={k}>
                <label className="i-label">{label}</label>
                <input className="i-input" type={type} placeholder={ph}
                  style={{ borderRadius: "0.6rem", padding: "0.85rem 1rem", fontSize: "0.88rem" }}
                  value={form[k]} onChange={e => set(k, e.target.value)}
                  onKeyDown={e => e.key === "Enter" && login()} />
              </div>
            ))}
          </div>

          <motion.button whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}
            className="i-btn-accent" onClick={login} disabled={loading}
            style={{ width: "100%", borderRadius: "0.6rem", padding: "0.95rem", marginTop: "1.85rem", fontSize: "0.88rem", gap: "0.5rem", fontWeight: 800 }}
          >
            {loading
              ? <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Spinner />Signing in…</span>
              : "Sign In →"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
