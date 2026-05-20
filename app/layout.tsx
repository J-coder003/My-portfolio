import type { Metadata } from "next";
import { Space_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Jeremiah Durotoye — Cybersecurity & Full-Stack Engineer",
  description: "CEO of Dravyn Tech · Head of IT at Darlyn-Alt · Security Intern at SabreCWA. Full-Stack, Mobile & Cloud Engineer. Lagos, Nigeria.",
  keywords: ["cybersecurity", "full-stack developer", "React", "Next.js", "penetration testing", "Lagos Nigeria", "Dravyn Tech"],
  authors: [{ name: "Jeremiah Durotoye Adeniyi" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
