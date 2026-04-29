"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { useLang } from "@/context/LangContext";

export default function Navbar() {
  const { theme, toggle: toggleTheme } = useTheme();
  const { lang, toggle: toggleLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 400, damping: 50 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const labels = lang === "en"
    ? { results: "Results", process: "Process", clients: "Clients", cta: "Book a call" }
    : { results: "Resultados", process: "Proceso", clients: "Clientes", cta: "Agendar llamada" };

  const links = [
    { href: "#proof", label: labels.results },
    { href: "#process", label: labels.process },
    { href: "#testimonials", label: labels.clients },
  ];

  const navBg = scrolled ? "rgba(10,10,10,0.97)" : "transparent";

  return (
    <>
      <motion.div style={{
        scaleX, transformOrigin: "left",
        background: "var(--crimson)", height: 2,
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      }} />

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 clamp(1.25rem,4vw,3.5rem)",
        background: navBg,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,240,232,0.07)" : "none",
        transition: "background 0.3s",
      }}>
        <a href="#" style={{
          fontFamily: "var(--font-cond)", fontSize: 18, fontWeight: 700,
          letterSpacing: ".15em", textTransform: "uppercase",
          color: "var(--cream)", textDecoration: "none",
        }}>
          Harold<span style={{ color: "var(--crimson)" }}>.</span>Labs
        </a>

        <div className="hl-desk" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          {links.map(({ href, label }) => (
            <a key={href} href={href} style={{
              fontFamily: "var(--font-cond)", fontSize: 12, fontWeight: 700,
              letterSpacing: ".15em", textTransform: "uppercase",
              color: "var(--cream3)", textDecoration: "none", transition: "color .2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--cream)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--cream3)")}>
              {label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          {/* Lang */}
          <button onClick={toggleLang} aria-label="Toggle language" style={{
            fontFamily: "var(--font-cond)", fontSize: 11, fontWeight: 700,
            letterSpacing: ".1em", background: "rgba(245,240,232,0.07)",
            border: "1px solid rgba(245,240,232,0.15)", color: "var(--cream3)",
            padding: "5px 10px", cursor: "pointer", transition: "all .2s",
          }}>
            {lang === "en" ? "ES" : "EN"}
          </button>

          {/* Theme */}
          <button onClick={toggleTheme} aria-label="Toggle theme" style={{
            width: 34, height: 34, background: "rgba(245,240,232,0.07)",
            border: "1px solid rgba(245,240,232,0.15)", color: "var(--cream3)",
            cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", transition: "all .2s",
          }}>
            {theme === "dark"
              ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
          </button>

          <a href="https://cal.com/haroldlabs" target="_blank" rel="noopener noreferrer"
            className="btn-primary hl-desk" style={{ fontSize: 12, padding: "10px 18px" }}>
            {labels.cta}
          </a>

          <button className="hl-mob" onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu" style={{
              width: 34, height: 34, background: "rgba(245,240,232,0.07)",
              border: "1px solid rgba(245,240,232,0.15)", color: "var(--cream)",
              cursor: "pointer", display: "none", alignItems: "center", justifyContent: "center",
            }}>
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
              {menuOpen
                ? <path d="M3 3l16 16M19 3L3 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                : <path d="M3 5h16M3 11h16M3 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div style={{
          position: "fixed", top: 64, left: 0, right: 0, zIndex: 99,
          background: "rgba(10,10,10,0.98)", backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(245,240,232,0.08)",
          padding: "1.5rem clamp(1.25rem,4vw,3.5rem)",
          display: "flex", flexDirection: "column", gap: "1rem",
        }}>
          {links.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} style={{
              fontFamily: "var(--font-cond)", fontSize: 16, fontWeight: 700,
              letterSpacing: ".12em", textTransform: "uppercase",
              color: "var(--cream)", textDecoration: "none",
            }}>{label}</a>
          ))}
          <a href="https://cal.com/haroldlabs" target="_blank" rel="noopener noreferrer"
            className="btn-primary" style={{ fontSize: 12, marginTop: 8, alignSelf: "flex-start" }}
            onClick={() => setMenuOpen(false)}>
            {labels.cta}
          </a>
        </div>
      )}

      <style>{`
        .hl-desk { display: flex !important; }
        .hl-mob  { display: none !important; }
        @media(max-width:768px){
          .hl-desk { display: none !important; }
          .hl-mob  { display: flex !important; }
        }
      `}</style>
    </>
  );
}