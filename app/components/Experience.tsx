"use client";
import { useState } from "react";
import { experiences } from "../data";
import SectionHeader from "./SectionHeader";

const COLORS: Record<string, { main: string; dim: string }> = {
  purple: { main: "#a78bfa", dim: "rgba(167,139,250,0.12)" },
  blue:   { main: "#60a5fa", dim: "rgba(96,165,250,0.12)" },
  teal:   { main: "#2dd4bf", dim: "rgba(45,212,191,0.12)" },
};

export default function Experience() {
  const [active, setActive] = useState(0);
  const exp = experiences[active];
  const c = COLORS[exp.color];

  return (
    <section id="experience" style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <SectionHeader num="02" title="Experience" sub="Where I've worked and what I've built." />

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "1.5rem", alignItems: "start" }} className="exp-grid">
        {/* Tab list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {experiences.map((e, i) => {
            const ec = COLORS[e.color];
            const isActive = i === active;
            return (
              <button key={e.company} onClick={() => setActive(i)} style={{
                textAlign: "left", padding: "1rem 1.2rem",
                background: isActive ? ec.dim : "rgba(255,255,255,0.03)",
                border: `1px solid ${isActive ? ec.main + "55" : "rgba(255,255,255,0.07)"}`,
                borderLeft: `3px solid ${isActive ? ec.main : "transparent"}`,
                borderRadius: 10, cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={el => { if (!isActive) el.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                onMouseLeave={el => { if (!isActive) el.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
              >
                <div style={{ fontWeight: 700, fontSize: 14, color: isActive ? "var(--text)" : "var(--text-muted)" }}>{e.role}</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, marginTop: 3, color: isActive ? ec.main : "var(--text-faint)" }}>{e.company}</div>
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        <div style={{
          padding: "2rem", borderRadius: 16,
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${c.main}33`,
          backdropFilter: "blur(20px)",
          borderLeft: `3px solid ${c.main}`,
        }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", marginBottom: "1.2rem" }}>
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em" }}>{exp.role}</h3>
              <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: c.main, marginTop: 4 }}>@ {exp.company}</div>
            </div>
            <span style={{
              fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-faint)",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
              padding: "5px 12px", borderRadius: 6, alignSelf: "flex-start", whiteSpace: "nowrap",
            }}>{exp.period}</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1.5rem" }}>{exp.desc}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: "1.2rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            {exp.tags.map((t) => (
              <span key={t} style={{
                fontFamily: "var(--mono)", fontSize: 11,
                color: c.main, background: c.dim,
                border: `1px solid ${c.main}33`,
                padding: "4px 11px", borderRadius: 6,
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){.exp-grid{grid-template-columns:1fr!important;} .exp-grid>div:first-child{flex-direction:row!important;overflow-x:auto;}}`}</style>
    </section>
  );
}
