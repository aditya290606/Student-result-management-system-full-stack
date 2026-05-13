import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Particles() {
  const [dots] = useState(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 3 + 0.8, dur: Math.random() * 25 + 12,
      delay: Math.random() * -25, opacity: Math.random() * 0.25 + 0.05,
    }))
  );
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      {dots.map(d => (
        <div key={d.id} style={{
          position: "absolute", left: `${d.x}%`, top: `${d.y}%`,
          width: d.size, height: d.size, borderRadius: "50%",
          background: d.id % 4 === 0 ? "#14b8a6" : d.id % 4 === 1 ? "#38bdf8" : d.id % 4 === 2 ? "#22d3ee" : "#5eead4",
          opacity: d.opacity,
          animation: `particleFloat ${d.dur}s ease-in-out ${d.delay}s infinite alternate`,
        }} />
      ))}
      <style>{`@keyframes particleFloat { 0%{transform:translate(0,0)} 33%{transform:translate(25px,-18px)} 66%{transform:translate(-12px,22px)} 100%{transform:translate(18px,10px)} }`}</style>
    </div>
  );
}

function StudentIcon() {
  return <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zM12 14v7M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>;
}
function ShieldIcon() {
  return <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
}

function HexGrid() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden", opacity: 0.03 }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hex" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
            <path d="M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100" fill="none" stroke="#14b8a6" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>
    </div>
  );
}

export default function Home() {
  useEffect(() => { document.title = "SRMAP · Result Management System"; }, []);

  const cards = [
    { to: "/student-login", icon: <StudentIcon />, tag: "STUDENTS", tagColor: "var(--accent)", title: "Student Portal",
      desc: "Sign in with your credentials to view academic results, grades, and semester-wise performance analytics.",
      cta: "Access Portal →", glowColor: "rgba(20,184,166,0.12)", iconBg: "rgba(20,184,166,0.08)", iconBorder: "rgba(20,184,166,0.2)", borderHover: "rgba(20,184,166,0.35)",
      gradStart: "rgba(20,184,166,0.06)", gradEnd: "transparent" },
    { to: "/login", icon: <ShieldIcon />, tag: "ADMINISTRATION", tagColor: "var(--blue)", title: "Admin Panel",
      desc: "Manage student records — add, edit, and delete results. Restricted access for authorised administrators only.",
      cta: "Sign In →", glowColor: "rgba(56,189,248,0.12)", iconBg: "rgba(56,189,248,0.08)", iconBorder: "rgba(56,189,248,0.2)", borderHover: "rgba(56,189,248,0.35)",
      gradStart: "rgba(56,189,248,0.06)", gradEnd: "transparent" },
  ];

  const stats = [
    { l: "Students", v: "2,400+", e: "👨‍🎓", color: "var(--accent)" },
    { l: "Results", v: "18,000+", e: "📊", color: "var(--blue)" },
    { l: "Departments", v: "12", e: "🏛️", color: "var(--cyan)" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem 1.25rem", textAlign: "center", position: "relative" }}>
      <Particles />
      <HexGrid />
      <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-4" />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 680, width: "100%" }}>
        {/* Logo */}
        <motion.div initial={{ opacity: 0, y: -25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
          <div style={{ width: 80, height: 80, borderRadius: "1.5rem", margin: "0 auto 2rem", background: "linear-gradient(145deg, rgba(20,184,166,0.15), rgba(20,184,166,0.03))", border: "1px solid rgba(20,184,166,0.3)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 80px rgba(20,184,166,0.12), inset 0 1px 0 rgba(255,255,255,0.05)", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(20,184,166,0.1), transparent 60%)", animation: "bgShift 8s ease-in-out infinite alternate" }} />
            <img src="/srm-tree.png" alt="SRM AP" style={{ width: 56, height: 56, objectFit: "contain", position: "relative", zIndex: 1 }} />
          </div>

          <p style={{ margin: "0 0 0.6rem", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase" }}>
            <span className="gradient-text">SRM University AP — Amaravati</span>
          </p>
          <h1 className="heading-font" style={{ margin: "0 0 0.85rem", fontSize: "clamp(2.4rem, 6vw, 3.6rem)", fontWeight: 900, lineHeight: 1.05 }}>
            <span className="gradient-text">Result Management</span><br />
            <span style={{ color: "var(--text-1)" }}>System</span>
          </h1>
          <p style={{ margin: "0 auto 1.25rem", fontSize: "0.95rem", color: "var(--text-2)", lineHeight: 1.75, maxWidth: 460 }}>
            Secure, real-time access to academic records.<br />Sign in to view or manage student results.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}
          style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}>
          {stats.map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="glass-card" style={{ display: "flex", alignItems: "center", gap: "0.65rem", padding: "0.55rem 1.15rem", borderRadius: "2.5rem", cursor: "default" }}>
              <span style={{ fontSize: "1rem" }}>{s.e}</span>
              <span className="i-mono" style={{ fontWeight: 700, color: s.color, fontSize: "0.85rem" }}>{s.v}</span>
              <span style={{ color: "var(--text-3)", fontSize: "0.72rem", fontWeight: 500 }}>{s.l}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Portal cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
          {cards.map((c, i) => (
            <Link key={c.to} to={c.to} style={{ textDecoration: "none" }}>
              <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.12 }}
                whileHover={{ y: -8, borderColor: c.borderHover, boxShadow: `0 16px 48px ${c.glowColor}, 0 0 0 1px ${c.borderHover}` }}
                whileTap={{ scale: 0.98 }} className="i-card"
                style={{ borderRadius: "var(--radius-xl)", padding: "2.25rem 1.75rem", cursor: "pointer", textAlign: "left", position: "relative", overflow: "hidden" }}>
                {/* Corner glow */}
                <div style={{ position: "absolute", top: -30, right: -30, width: 200, height: 200, background: `radial-gradient(circle, ${c.gradStart}, ${c.gradEnd} 65%)`, pointerEvents: "none" }} />
                <div style={{ position: "absolute", bottom: -60, left: -30, width: 150, height: 150, background: `radial-gradient(circle, ${c.glowColor}, transparent 70%)`, pointerEvents: "none", opacity: 0.3 }} />

                {/* Icon */}
                <div style={{ width: 52, height: 52, borderRadius: "0.85rem", marginBottom: "1.35rem", background: c.iconBg, border: `1px solid ${c.iconBorder}`, display: "flex", alignItems: "center", justifyContent: "center", color: c.tagColor, boxShadow: `0 0 30px ${c.glowColor}` }}>
                  {c.icon}
                </div>

                <p style={{ margin: "0 0 0.35rem", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.16em", color: c.tagColor, textTransform: "uppercase" }}>{c.tag}</p>
                <p className="heading-font" style={{ margin: "0 0 0.7rem", fontSize: "1.15rem", fontWeight: 800, color: "var(--text-1)" }}>{c.title}</p>
                <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--text-2)", lineHeight: 1.65 }}>{c.desc}</p>

                <div style={{ marginTop: "1.75rem", paddingTop: "1rem", borderTop: `1px solid var(--border)`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "0.82rem", fontWeight: 700, color: c.tagColor }}>{c.cta}</span>
                  <div style={{ width: 30, height: 30, borderRadius: "50%", background: c.iconBg, border: `1px solid ${c.iconBorder}`, display: "flex", alignItems: "center", justifyContent: "center", color: c.tagColor, fontSize: "0.85rem" }}>→</div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          style={{ marginTop: "3.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div className="pulse-dot" />
            <span style={{ fontSize: "0.7rem", color: "var(--text-3)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>System Online</span>
          </div>
          <p style={{ fontSize: "0.68rem", color: "var(--text-3)" }}>All result data is restricted. Unauthorised access is prohibited.</p>
        </motion.div>
      </div>
    </div>
  );
}
