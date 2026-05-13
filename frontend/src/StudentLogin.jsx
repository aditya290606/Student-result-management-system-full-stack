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

export default function StudentLogin() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ firstName: "", lastName: "", username: "", email: "", password: "" });
  const [nameErrors, setNameErrors] = useState({ firstName: "", lastName: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { document.title = mode === "login" ? "Student Login · SRMAP" : "Student Register · SRMAP"; }, [mode]);

  const nameRegex = /^[A-Za-z\s'-]*$/;

  const set = (k, v) => {
    setForm(prev => ({ ...prev, [k]: v }));
    setError(""); setSuccess("");
    if (k === "firstName" || k === "lastName") {
      setNameErrors(prev => ({ ...prev, [k]: v && !nameRegex.test(v) ? "Letters only — no numbers or special characters." : "" }));
    }
  };

  const switchMode = m => {
    setMode(m); setError(""); setSuccess("");
    setNameErrors({ firstName: "", lastName: "" });
    setForm({ firstName: "", lastName: "", username: "", email: "", password: "" });
  };

  const login = async () => {
    if (!form.username || !form.password) return setError("Username and password required.");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/student/login", { username: form.username, password: form.password });
      localStorage.setItem("studentToken", res.data.token);
      localStorage.setItem("studentUsername", res.data.username);
      localStorage.setItem("studentRoll", res.data.rollNumber);
      navigate("/student-dashboard");
    } catch (err) { setError(err.response?.data?.message || "Login failed."); }
    finally { setLoading(false); }
  };

  const register = async () => {
    if (!form.firstName || !form.lastName || !form.username || !form.email || !form.password)
      return setError("All fields are required.");
    if (!nameRegex.test(form.firstName.trim())) return setError("First name must contain only letters.");
    if (!nameRegex.test(form.lastName.trim())) return setError("Last name must contain only letters.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/student/register", {
        firstName: form.firstName, lastName: form.lastName,
        username: form.username, email: form.email, password: form.password,
      });
      setSuccess(`✅ Account created!  Roll No: ${res.data.rollNumber}  •  Username: ${res.data.username}`);
    } catch (err) { setError(err.response?.data?.message || "Registration failed."); }
    finally { setLoading(false); }
  };

  const submit = mode === "login" ? login : register;

  const fields = mode === "login"
    ? [{ k: "username", label: "Username", type: "text", ph: "Enter your username", mono: true },
       { k: "password", label: "Password", type: "password", ph: "Enter your password" }]
    : [{ k: "firstName", label: "First Name", type: "text", ph: "e.g. Molakapuri" },
       { k: "lastName",  label: "Last Name",  type: "text", ph: "e.g. Leethesh" },
       { k: "username",  label: "Username",   type: "text", ph: "Choose a username", mono: true },
       { k: "email",     label: "Email",       type: "email", ph: "you@srmap.edu.in" },
       { k: "password",  label: "Password",   type: "password", ph: "Min 6 characters" }];

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem", position: "relative" }}>
      <div className="orb orb-1" />
      <div className="orb orb-3" />
      <div style={{ position: "fixed", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(56,189,248,0.05), transparent 70%)", bottom: "10%", right: "-5%", filter: "blur(60px)", pointerEvents: "none", animation: "orbFloat 18s ease-in-out -6s infinite alternate" }} />

      <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} style={{ position: "fixed", top: "1.5rem", left: "1.5rem", zIndex: 10 }}>
        <Link to="/" className="glass-card" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-2)", fontSize: "0.78rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.08em", textTransform: "uppercase", padding: "0.5rem 1rem", borderRadius: "2rem" }}>
          ← Home
        </Link>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: "450px", position: "relative", zIndex: 1 }}>

        <div style={{ marginBottom: "2.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "1.75rem" }}>
            <div style={{ width: 52, height: 52, borderRadius: "0.85rem", background: "linear-gradient(145deg, rgba(20,184,166,0.14), rgba(20,184,166,0.03))", border: "1px solid rgba(20,184,166,0.3)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 50px rgba(20,184,166,0.1)", overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(20,184,166,0.08), transparent)", animation: "bgShift 6s ease-in-out infinite alternate" }} />
              <img src="/srm-tree.png" alt="SRM AP" style={{ width: 36, height: 36, objectFit: "contain", position: "relative", zIndex: 1 }} />
            </div>
            <div>
              <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", margin: 0 }}><span className="gradient-text">SRMAP</span></p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-3)", margin: "0.15rem 0 0", fontWeight: 500 }}>Student Portal</p>
            </div>
          </div>
          <h1 className="heading-font" style={{ fontSize: "2rem", fontWeight: 900, color: "var(--text-1)", margin: "0 0 0.4rem" }}>
            {mode === "login" ? "Student Sign In" : "Create Account"}
          </h1>
          <p style={{ color: "var(--text-2)", fontSize: "0.88rem", margin: 0 }}>
            {mode === "login" ? "Access your academic records" : "Register with your credentials"}
          </p>
        </div>

        <div className="i-card" style={{ borderRadius: "var(--radius-xl)", padding: "2.25rem", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -50, left: -50, width: 160, height: 160, background: "radial-gradient(circle, rgba(20,184,166,0.05), transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -30, right: -30, width: 120, height: 120, background: "radial-gradient(circle, rgba(56,189,248,0.04), transparent 70%)", pointerEvents: "none" }} />

          {/* Tabs */}
          <div style={{ display: "flex", borderRadius: "0.65rem", padding: "4px", marginBottom: "1.85rem", background: "rgba(10,15,30,0.7)", border: "1px solid var(--border)" }}>
            {["login", "register"].map(m => (
              <button key={m} onClick={() => switchMode(m)} style={{
                flex: 1, padding: "0.65rem", border: "none", borderRadius: "0.5rem", cursor: "pointer",
                fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
                transition: "all 0.25s",
                background: mode === m ? "linear-gradient(135deg, var(--card-2), var(--card-3))" : "transparent",
                color: mode === m ? "var(--accent)" : "var(--text-3)",
                boxShadow: mode === m ? "0 2px 12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)" : "none",
              }}>{m === "login" ? "Sign In" : "Register"}</button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {(error || success) && (
              <motion.div key={error || success} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={error ? "i-badge-red" : "i-badge-green"}
                style={{ borderRadius: "0.6rem", padding: "0.8rem 1rem", fontSize: "0.82rem", marginBottom: "1.25rem" }}
              >{error || success}</motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div key={mode} initial={{ opacity: 0, x: mode === "login" ? -14 : 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
              style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
              {mode === "register" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {fields.slice(0, 2).map(({ k, label, type, ph }) => (
                    <div key={k}>
                      <label className="i-label">{label}</label>
                      <input className={`i-input${nameErrors[k] ? " name-error" : ""}`} type={type} placeholder={ph}
                        style={{ borderRadius: "0.6rem", padding: "0.85rem 1rem", ...(nameErrors[k] ? { borderColor: "var(--red)", boxShadow: "0 0 0 3px rgba(251,113,133,0.1)" } : {}) }}
                        value={form[k]} onChange={e => set(k, e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} />
                      {nameErrors[k] && <p style={{ margin: "0.3rem 0 0", fontSize: "0.7rem", color: "var(--red)", fontWeight: 600 }}>⚠ {nameErrors[k]}</p>}
                    </div>
                  ))}
                </div>
              )}
              {(mode === "login" ? fields : fields.slice(2)).map(({ k, label, type, ph, mono }) => (
                <div key={k}>
                  <label className="i-label">{label}</label>
                  <input className={`i-input${mono ? " i-mono" : ""}`} type={type} placeholder={ph}
                    style={{ borderRadius: "0.6rem", padding: "0.85rem 1rem", fontSize: "0.88rem" }}
                    value={form[k]} onChange={e => set(k, e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <motion.button whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}
            className="i-btn-accent" onClick={submit} disabled={loading}
            style={{ width: "100%", borderRadius: "0.6rem", padding: "0.95rem", marginTop: "1.85rem", fontSize: "0.88rem", gap: "0.5rem", fontWeight: 800 }}>
            {loading ? <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Spinner />Processing…</span>
              : mode === "login" ? "Sign In →" : "Create Account →"}
          </motion.button>
        </div>

        <p style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--text-3)", marginTop: "1.5rem" }}>
          {mode === "login" ? "No account? " : "Already registered? "}
          <button onClick={() => switchMode(mode === "login" ? "register" : "login")}
            style={{ background: "none", border: "none", color: "var(--accent)", fontWeight: 700, cursor: "pointer", fontSize: "0.8rem", textDecoration: "underline", textUnderlineOffset: "3px" }}>
            {mode === "login" ? "Register here" : "Sign In"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
