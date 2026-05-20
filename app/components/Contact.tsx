"use client";
import SectionHeader from "./SectionHeader";

const contactItems = [
  { icon: "✉️", label: "Email", val: "durotoyejeremiah@gmail.com", href: "mailto:durotoyejeremiah@gmail.com" },
  { icon: "💻", label: "GitHub", val: "github.com/J-coder003", href: "https://github.com/J-coder003" },
  { icon: "📱", label: "Phone", val: "+234 905 786 5565", href: "tel:+2349057865565" },
  { icon: "📍", label: "Location", val: "Gbagada, Lagos, Nigeria", href: null },
];

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <SectionHeader num="06" title="Get In Touch" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }} className="contact-grid">
        {/* Left */}
        <div>
          {/* Glowing card */}
          <div style={{
            padding: "2.5rem", borderRadius: 20,
            background: "rgba(167,139,250,0.06)",
            border: "1px solid rgba(167,139,250,0.2)",
            backdropFilter: "blur(20px)",
            position: "relative", overflow: "hidden",
            marginBottom: "2rem",
          }}>
            <div style={{
              position: "absolute", top: -60, left: -60, width: 200, height: 200,
              borderRadius: "50%", background: "rgba(167,139,250,0.15)", filter: "blur(50px)",
              pointerEvents: "none",
            }} />
            <h3 style={{
              fontWeight: 800, fontSize: "clamp(1.4rem, 3vw, 2rem)",
              letterSpacing: "-0.03em", marginBottom: "1rem", lineHeight: 1.2,
            }}>
              Let&apos;s build something{" "}
              <span style={{
                background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>secure</span>{" "}together.
            </h3>
            <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "1.8rem" }}>
              Whether you need a secure web app, a penetration test, a mobile app, or a cloud deployment
              — I&apos;m open to freelance projects, full-time roles, and collaborations.
            </p>
            <a href="mailto:durotoyejeremiah@gmail.com" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              fontWeight: 700, fontSize: 14, color: "#000", textDecoration: "none",
              background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
              padding: "13px 30px", borderRadius: 10,
              transition: "opacity 0.2s, transform 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
            >Say Hello ✉️</a>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {contactItems.map((item) => (
            <div key={item.label} style={{
              display: "flex", alignItems: "center", gap: 14, padding: "1rem 1.4rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12, backdropFilter: "blur(12px)",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(167,139,250,0.3)";
                e.currentTarget.style.background = "rgba(167,139,250,0.06)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 10, fontSize: 18,
                background: "rgba(167,139,250,0.12)", border: "1px solid rgba(167,139,250,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>{item.icon}</div>
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--purple)", marginBottom: 3, letterSpacing: "0.08em" }}>{item.label.toUpperCase()}</div>
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer" style={{
                      fontSize: 14, fontWeight: 500, color: "var(--text)", textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "var(--purple-light)"}
                    onMouseLeave={e => e.currentTarget.style.color = "var(--text)"}
                  >{item.val}</a>
                ) : (
                  <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>{item.val}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
