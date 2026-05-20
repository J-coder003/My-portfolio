"use client";
import { certifications } from "../data";
import SectionHeader from "./SectionHeader";

export default function Certifications() {
  return (
    <section id="certs" style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <SectionHeader num="05" title="Certifications" sub="Credentials I've earned across cybersecurity and development." />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }} className="certs-grid">
        {certifications.map((c) => (
          <div key={c.name} style={{
            display: "flex", gap: 14, padding: "1.2rem 1.4rem",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14, backdropFilter: "blur(12px)",
            transition: "all 0.2s", cursor: "default",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(167,139,250,0.3)";
              e.currentTarget.style.background = "rgba(255,255,255,0.06)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
            }}
          >
            {/* Logo circle */}
            <div style={{
              width: 44, height: 44, borderRadius: 10, flexShrink: 0,
              background: c.color, display: "flex", alignItems: "center",
              justifyContent: "center", fontWeight: 800, fontSize: 10,
              color: "#fff", letterSpacing: "0.04em", textAlign: "center",
              lineHeight: 1.2,
            }}>{c.abbr}</div>

            <div style={{ overflow: "hidden" }}>
              <div style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.35, marginBottom: 4, color: "var(--text)" }}>
                {c.name}
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--purple)", marginBottom: 3 }}>
                {c.issuer}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-faint)" }}>
                {c.year} · {c.note}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media(max-width:900px){.certs-grid{grid-template-columns:repeat(2,1fr)!important;}}
        @media(max-width:600px){.certs-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </section>
  );
}
