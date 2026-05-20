"use client";
import { skillGroups } from "../data";
import SectionHeader from "./SectionHeader";

const COLORS: Record<string, { main: string; dim: string }> = {
  purple: { main: "#a78bfa", dim: "rgba(167,139,250,0.10)" },
  blue:   { main: "#60a5fa", dim: "rgba(96,165,250,0.10)" },
  teal:   { main: "#2dd4bf", dim: "rgba(45,212,191,0.10)" },
  red:    { main: "#f87171", dim: "rgba(248,113,113,0.10)" },
};

const ICONS: Record<string, string> = {
  "layout": "⬡", "server": "◈", "database": "◉",
  "shield-lock": "⬢", "terminal": "▸", "cpu": "✦",
};

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <SectionHeader num="04" title="Skills & Tools" sub="Technologies I work with day-to-day." />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.2rem" }} className="skills-grid">
        {skillGroups.map((g) => {
          const c = COLORS[g.color];
          return (
            <div key={g.title} style={{
              padding: "1.5rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16, backdropFilter: "blur(16px)",
              transition: "border-color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = c.main + "44"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.2rem" }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 8, fontSize: 16,
                  background: c.dim, border: `1px solid ${c.main}33`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: c.main, fontWeight: 700,
                }}>{ICONS[g.icon]}</div>
                <span style={{
                  fontFamily: "var(--mono)", fontSize: 11, color: c.main,
                  letterSpacing: "0.1em", textTransform: "uppercase" as const,
                }}>{g.title}</span>
              </div>

              {/* Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {g.skills.map((s) => (
                  <span key={s} style={{
                    fontFamily: "var(--mono)", fontSize: 11, padding: "5px 11px",
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 7, color: "var(--text-muted)", transition: "all 0.15s", cursor: "default",
                  }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = c.dim;
                      e.currentTarget.style.borderColor = c.main + "55";
                      e.currentTarget.style.color = c.main;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                      e.currentTarget.style.color = "var(--text-muted)";
                    }}
                  >{s}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @media(max-width:900px){.skills-grid{grid-template-columns:repeat(2,1fr)!important;}}
        @media(max-width:600px){.skills-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </section>
  );
}
