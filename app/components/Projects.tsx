"use client";
import { projects } from "../data";
import SectionHeader from "./SectionHeader";

const COLORS: Record<string, { main: string; dim: string }> = {
  purple: { main: "#a78bfa", dim: "rgba(167,139,250,0.10)" },
  blue:   { main: "#60a5fa", dim: "rgba(96,165,250,0.10)" },
  teal:   { main: "#2dd4bf", dim: "rgba(45,212,191,0.10)" },
  red:    { main: "#f87171", dim: "rgba(248,113,113,0.10)" },
};

const STATUS: Record<string, { label: string; color: string; bg: string; border: string }> = {
  live:     { label: "LIVE",     color: "#2dd4bf", bg: "rgba(45,212,191,0.1)",  border: "rgba(45,212,191,0.3)" },
  dev:      { label: "IN DEV",   color: "#a78bfa", bg: "rgba(167,139,250,0.1)", border: "rgba(167,139,250,0.3)" },
  complete: { label: "COMPLETE", color: "#94a3b8", bg: "rgba(148,163,184,0.08)", border: "rgba(148,163,184,0.2)" },
};

const ICONS: Record<string, string> = {
  building: "🏢", robot: "🤖", school: "🎓",
  shield: "🛡️", cloud: "☁️", bolt: "⚡",
};

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <SectionHeader num="03" title="Projects" sub="Things I've built, secured, and shipped." />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.2rem" }} className="proj-grid">
        {projects.map((p) => {
          const c = COLORS[p.color];
          const s = STATUS[p.status];
          return (
            <div key={p.name} style={{
              display: "flex", flexDirection: "column", padding: "1.5rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16, backdropFilter: "blur(16px)",
              transition: "all 0.25s ease", cursor: "default", position: "relative", overflow: "hidden",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = c.main + "55";
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = `0 20px 40px ${c.main}18`;
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              }}
            >
              {/* Ambient glow */}
              <div style={{
                position: "absolute", top: -40, right: -40, width: 120, height: 120,
                borderRadius: "50%", background: c.main,
                opacity: 0.06, filter: "blur(30px)", pointerEvents: "none",
              }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <div style={{
                  width: 46, height: 46, borderRadius: 12, fontSize: 22,
                  background: c.dim, border: `1px solid ${c.main}33`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>{ICONS[p.icon]}</div>
                <span style={{
                  fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.07em",
                  color: s.color, background: s.bg, border: `1px solid ${s.border}`,
                  padding: "4px 10px", borderRadius: 20,
                }}>{s.label}</span>
              </div>

              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, letterSpacing: "-0.01em" }}>{p.name}</h3>
              <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.65, flex: 1, marginBottom: "1.2rem" }}>{p.desc}</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                {p.tags.map((t) => (
                  <span key={t} style={{
                    fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-faint)",
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
                    padding: "3px 9px", borderRadius: 5,
                  }}>{t}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @media(max-width:900px){.proj-grid{grid-template-columns:repeat(2,1fr)!important;}}
        @media(max-width:600px){.proj-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </section>
  );
}
