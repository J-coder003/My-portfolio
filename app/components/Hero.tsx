"use client";
import { useEffect, useState } from "react";
import { stats } from "../data";

const ROLES = [
  "Cybersecurity Engineer",
  "Full-Stack Developer",
  "Mobile Developer",
  "Cloud Engineer",
  "Penetration Tester",
  "CEO @ Dravyn Tech",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = ROLES[idx];
    let t: ReturnType<typeof setTimeout>;
    if (typing) {
      if (text.length < target.length) {
        t = setTimeout(() => setText(target.slice(0, text.length + 1)), 65);
      } else {
        t = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (text.length > 0) {
        t = setTimeout(() => setText(text.slice(0, -1)), 32);
      } else {
        setIdx((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(t);
  }, [text, typing, idx]);

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "7rem 2rem 4rem",
      maxWidth: 1100, margin: "0 auto", position: "relative",
    }}>
      {/* Status pill */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8, width: "fit-content",
        background: "rgba(167,139,250,0.10)", border: "1px solid rgba(167,139,250,0.25)",
        borderRadius: 30, padding: "6px 16px", marginBottom: "2rem",
        fontFamily: "var(--mono)", fontSize: 11, color: "var(--purple-light)",
        letterSpacing: "0.08em",
      }}>
        <span style={{
          width: 7, height: 7, borderRadius: "50%", background: "var(--purple)",
          boxShadow: "0 0 8px var(--purple)",
          animation: "pulse 2s infinite",
        }} />
        AVAILABLE FOR OPPORTUNITIES
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "3rem", alignItems: "center" }}>
        <div>
          <h1 style={{
            fontFamily: "var(--sans)", fontWeight: 800, lineHeight: 1,
            fontSize: "clamp(3rem, 8vw, 5.5rem)", letterSpacing: "-0.04em",
            marginBottom: "1.2rem",
          }}>
            <span style={{ color: "var(--text)" }}>Jeremiah</span><br />
            <span style={{
              background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Durotoye</span>
          </h1>

          {/* Typewriter */}
          <div style={{
            fontFamily: "var(--mono)", fontSize: "clamp(0.85rem, 2vw, 1.05rem)",
            color: "var(--blue)", marginBottom: "1.5rem", minHeight: "1.6em",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            {text}
            <span style={{
              display: "inline-block", width: 2, height: "1.1em",
              background: "var(--blue)", borderRadius: 1,
              animation: "blink 1s step-end infinite",
            }} />
          </div>

          <p style={{
            fontSize: 16, color: "var(--text-muted)", lineHeight: 1.75,
            maxWidth: 520, marginBottom: "2rem",
          }}>
            B.Sc. Cybersecurity student at Mountain Top University. Building secure systems,
            leading engineering teams, and breaking things responsibly — from Lagos, Nigeria.
          </p>

          {/* Role chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: "2.5rem" }}>
            {[
              { label: "CEO · Dravyn Tech", color: "var(--purple)" },
              { label: "Head of IT · Darlyn-Alt", color: "var(--blue)" },
              { label: "Intern · SabreCWA", color: "#2dd4bf" },
            ].map((r) => (
              <span key={r.label} style={{
                fontFamily: "var(--mono)", fontSize: 11,
                color: r.color, background: `${r.color}14`,
                border: `1px solid ${r.color}33`,
                borderRadius: 6, padding: "5px 12px", letterSpacing: "0.04em",
              }}>{r.label}</span>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#projects" style={{
              fontFamily: "var(--sans)", fontWeight: 700, fontSize: 14,
              color: "#000", textDecoration: "none",
              background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
              padding: "12px 28px", borderRadius: 10,
              transition: "opacity 0.2s, transform 0.2s",
              display: "inline-flex", alignItems: "center", gap: 8,
            }}
              onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
            >View Projects →</a>
            <a href="#contact" style={{
              fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14,
              color: "var(--text)", textDecoration: "none",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)",
              padding: "12px 28px", borderRadius: 10, backdropFilter: "blur(8px)",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(167,139,250,0.1)"; e.currentTarget.style.borderColor = "rgba(167,139,250,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
            >Get In Touch</a>
            <a href="https://github.com/J-coder003" target="_blank" rel="noopener noreferrer" style={{
              fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14,
              color: "var(--text-muted)", textDecoration: "none",
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              padding: "12px 20px", borderRadius: 10, transition: "all 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--text)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
            >GitHub ↗</a>
          </div>
        </div>

        {/* Avatar / ID card */}
        <div style={{
          width: 280, flexShrink: 0,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(167,139,250,0.2)",
          borderRadius: 20, padding: "2rem", backdropFilter: "blur(20px)",
          display: "flex", flexDirection: "column", gap: "1.2rem",
        }} className="hide-mobile">
          {/* Avatar circle */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              background: "linear-gradient(135deg, #7c3aed, #2563eb)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--sans)", fontWeight: 800, fontSize: 26, color: "#fff",
              border: "3px solid rgba(167,139,250,0.3)",
            }}>JD</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Jeremiah Durotoye</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>Gbagada, Lagos · Nigeria</div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Education", val: "B.Sc. Cybersecurity — MTU" },
              { label: "Stack", val: "Next.js · Node · FastAPI · RN" },
              { label: "Security", val: "Pen Test · OWASP · Kali" },
              { label: "Cloud", val: "Oracle · AWS · Docker" },
            ].map((r) => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--purple)", letterSpacing: "0.06em" }}>{r.label}</span>
                <span style={{ fontSize: 11, color: "var(--text-muted)", textAlign: "right" }}>{r.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        gap: 1, marginTop: "3.5rem",
        background: "rgba(167,139,250,0.08)",
        border: "1px solid rgba(167,139,250,0.15)", borderRadius: 14, overflow: "hidden",
      }} className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} style={{
            background: "rgba(8,6,20,0.6)", backdropFilter: "blur(12px)",
            padding: "1.4rem 1rem", display: "flex", flexDirection: "column",
            alignItems: "center", gap: 6,
          }}>
            <span style={{
              fontFamily: "var(--sans)", fontWeight: 800, fontSize: "2rem",
              letterSpacing: "-0.04em",
              background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>{s.num}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-faint)", letterSpacing: "0.07em", textAlign: "center" }}>{s.label.toUpperCase()}</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.75)} }
        @keyframes blink { 50%{opacity:0} }
        @media(max-width:768px){
          .hide-mobile{display:none!important;}
          .stats-grid{grid-template-columns:repeat(2,1fr)!important;}
        }
      `}</style>
    </section>
  );
}
