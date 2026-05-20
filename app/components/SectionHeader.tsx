"use client";
interface Props { num: string; title: string; sub?: string; }

export default function SectionHeader({ num, title, sub }: Props) {
  return (
    <div style={{ marginBottom: "3rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "0.5rem" }}>
        <span style={{
          fontFamily: "var(--mono)", fontSize: 11, color: "var(--purple)",
          letterSpacing: "0.12em",
        }}>{num}</span>
        <div style={{ flex: 1, height: 1, background: "rgba(167,139,250,0.15)" }} />
      </div>
      <h2 style={{
        fontFamily: "var(--sans)", fontWeight: 800,
        fontSize: "clamp(1.8rem, 4vw, 2.6rem)", letterSpacing: "-0.03em",
        background: "linear-gradient(135deg, #f0eeff 0%, #a78bfa 100%)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        lineHeight: 1.1,
      }}>{title}</h2>
      {sub && <p style={{ fontSize: 15, color: "var(--text-muted)", marginTop: "0.5rem", lineHeight: 1.6 }}>{sub}</p>}
    </div>
  );
}
