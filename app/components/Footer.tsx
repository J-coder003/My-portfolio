"use client";
export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(167,139,250,0.1)",
      padding: "2rem",
      textAlign: "center",
      position: "relative",
      zIndex: 1,
    }}>
      <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--text-faint)" }}>
        Designed & Built by{" "}
        <span style={{ color: "var(--purple)" }}>Jeremiah Durotoye Adeniyi</span>
        {" · "}
        <a href="https://github.com/J-coder003" target="_blank" rel="noopener noreferrer"
          style={{ color: "var(--text-faint)", textDecoration: "none", transition: "color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--text)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--text-faint)"}
        >@J-coder003</a>
      </p>
    </footer>
  );
}
