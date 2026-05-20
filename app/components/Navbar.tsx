"use client";
import { useState, useEffect } from "react";
import { navLinks } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.3s ease",
      background: scrolled ? "rgba(8,6,20,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(167,139,250,0.12)" : "1px solid transparent",
      padding: "0 2rem",
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 68,
      }}>
        <a href="#" style={{
          fontFamily: "var(--sans)", fontWeight: 800, fontSize: 18,
          color: "var(--text)", textDecoration: "none", letterSpacing: "-0.03em",
        }}>
          J<span style={{ color: "var(--purple)" }}>D</span>A
        </a>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="desktop-nav">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} style={{
              fontFamily: "var(--sans)", fontWeight: 500, fontSize: 14,
              color: "var(--text-muted)", textDecoration: "none", transition: "color 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--purple-light)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
            >{l.label}</a>
          ))}
          <a href="mailto:durotoyejeremiah@gmail.com" style={{
            fontFamily: "var(--sans)", fontWeight: 600, fontSize: 13,
            color: "var(--purple)", textDecoration: "none",
            border: "1px solid rgba(167,139,250,0.4)",
            padding: "7px 18px", borderRadius: 8,
            background: "rgba(167,139,250,0.08)",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(167,139,250,0.18)";
              e.currentTarget.style.borderColor = "rgba(167,139,250,0.7)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(167,139,250,0.08)";
              e.currentTarget.style.borderColor = "rgba(167,139,250,0.4)";
            }}
          >Hire Me</a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} style={{
          display: "none", background: "none", border: "none",
          color: "var(--text)", cursor: "pointer", fontSize: 22,
        }} className="mobile-toggle">☰</button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: "rgba(8,6,20,0.98)", borderTop: "1px solid rgba(167,139,250,0.12)",
          padding: "1.2rem 2rem", display: "flex", flexDirection: "column", gap: "1rem",
        }}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} style={{
              color: "var(--text-muted)", fontWeight: 500, fontSize: 15, textDecoration: "none",
            }}>{l.label}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
