"use client";
import SectionHeader from "./SectionHeader";

const highlights = [
  { icon: "🎓", label: "Education", val: "B.Sc. Cybersecurity — Mountain Top University (2023–2027 Expected)" },
  { icon: "🛡️", label: "Security", val: "11+ authorized pen tests, OWASP Top 10, full vulnerability reports delivered" },
  { icon: "💻", label: "Development", val: "Full-stack, mobile & API engineer — Next.js, NestJS, FastAPI, React Native" },
  { icon: "☁️", label: "Cloud & AI", val: "Oracle Cloud, AWS S3/IAM, Docker, AI systems, n8n automation workflows" },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <SectionHeader num="01" title="About Me" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }} className="about-grid">
        <div>
          <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1.2rem" }}>
            I&apos;m a cybersecurity professional and full-stack engineer based in Lagos, Nigeria —
            currently pursuing my B.Sc. in Cybersecurity at Mountain Top University while simultaneously
            running a tech company, leading IT at a global firm, and interning at a cybersecurity consultancy.
          </p>
          <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1.2rem" }}>
            As <strong style={{ color: "var(--text)" }}>CEO of Dravyn Tech</strong>, I build AI-powered
            and secure web/mobile products. As <strong style={{ color: "var(--text)" }}>Head of IT at
            Darlyn-Alt Global</strong>, I designed the full software architecture and ran authorized
            penetration tests on 11 live systems. At <strong style={{ color: "var(--text)" }}>SabreCWA</strong>,
            I deepen enterprise security expertise under professional mentorship.
          </p>
          <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.8 }}>
            I live at the intersection of offensive security and clean engineering — building things right,
            then breaking them to make them stronger.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {highlights.map((h) => (
            <div key={h.label} style={{
              display: "flex", gap: 14, padding: "1rem 1.2rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(167,139,250,0.12)",
              borderRadius: 12, backdropFilter: "blur(12px)",
              transition: "border-color 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(167,139,250,0.3)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(167,139,250,0.12)")}
            >
              <div style={{ fontSize: 22, flexShrink: 0 }}>{h.icon}</div>
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--purple)", letterSpacing: "0.1em", marginBottom: 4 }}>{h.label.toUpperCase()}</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5 }}>{h.val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
