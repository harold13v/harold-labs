"use client";
import { useLang } from "@/context/LangContext";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer style={{ borderTop:"1px solid var(--border-subtle)", background:"var(--surface-section)" }}>
      <div style={{ maxWidth:960, margin:"0 auto", padding:"2.5rem clamp(1.25rem,4vw,3.5rem)", display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:"1rem" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <svg viewBox="0 0 32 32" fill="none" width={22} height={22} aria-label="Harold Labs logo">
            <rect width="32" height="32" rx="6" fill="var(--crimson)" fillOpacity="0.15"/>
            <path d="M8 8h4v7h8V8h4v16h-4v-6H12v6H8V8z" fill="var(--crimson)"/>
          </svg>
          <span style={{ fontFamily:"var(--font-cond)", fontWeight:700, fontSize:14, letterSpacing:".12em", textTransform:"uppercase", color:"var(--cream)" }}>
            Harold<span style={{ color:"var(--crimson)" }}>Labs</span>
          </span>
        </div>
        <p style={{ color:"var(--cream3)", fontSize:12, textAlign:"center" }}>{t.footer_tagline}</p>
        <p style={{ color:"var(--cream3)", fontSize:12 }}>&copy; {new Date().getFullYear()} Harold Labs. {t.footer_rights}</p>
      </div>
    </footer>
  );
}