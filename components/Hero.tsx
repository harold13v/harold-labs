"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";

const WORDS: Record<string, string[]> = {
  en: ["rate processing","invoice reconciliation","client onboarding","data pipelines","reporting workflows","SSL certificates","server restarts"],
  es: ["procesamiento de tarifas","conciliación de facturas","onboarding de clientes","pipelines de datos","flujos de reportes","certificados SSL","reinicios de servidor"],
};

export default function Hero() {
  const { lang, t } = useLang();
  const words = WORDS[lang];

  const [wordIdx, setWordIdx]   = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase]       = useState<"typing"|"pause"|"deleting">("typing");
  const [prevLang, setPrevLang] = useState(lang);

  // Patrón correcto: actualizar estado derivado durante el render, NO en un effect
  if (prevLang !== lang) {
    setPrevLang(lang);
    setWordIdx(0);
    setDisplayed("");
    setPhase("typing");
  }

  // Typewriter — useEffect solo para timers (side effects reales, no setState derivado)
  useState(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[wordIdx];
      if (phase === "typing") {
        if (displayed.length < word.length) {
          setDisplayed(word.slice(0, displayed.length + 1));
          timer = setTimeout(tick, 55);
        } else {
          timer = setTimeout(() => setPhase("pause"), 1800);
        }
      } else if (phase === "pause") {
        timer = setTimeout(() => setPhase("deleting"), 600);
      } else {
        if (displayed.length > 0) {
          setDisplayed(d => d.slice(0, -1));
          timer = setTimeout(tick, 28);
        } else {
          setWordIdx(i => (i + 1) % words.length);
          setPhase("typing");
        }
      }
    };
    timer = setTimeout(tick, 55);
    return () => clearTimeout(timer);
  });

  return (
    <section style={{
      minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr",
      alignItems: "center", position: "relative", overflow: "hidden", padding: "0 4rem",
    }}>
      <div aria-hidden style={{
        position:"absolute", top:"-10%", right:"-5%", width:"55%", height:"130%",
        background:"linear-gradient(135deg, var(--crimson2) 0%, var(--crimson) 50%, transparent 100%)",
        transform:"skewX(-8deg)", zIndex:0, opacity:.07,
      }}/>
      <div aria-hidden style={{
        position:"absolute", inset:0, zIndex:0,
        backgroundImage:"linear-gradient(var(--border-subtle) 1px,transparent 1px),linear-gradient(90deg,var(--border-subtle) 1px,transparent 1px)",
        backgroundSize:"60px 60px",
      }}/>

      {/* LEFT */}
      <div style={{ position:"relative", zIndex:1, paddingTop:"6rem", paddingBottom:"4rem", paddingLeft:"clamp(3rem,7vw,7rem)" }}>
        <motion.div
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay:0.1 }}
          style={{ fontFamily:"var(--font-cond)", fontSize:12, fontWeight:500, letterSpacing:".25em", textTransform:"uppercase", color:"var(--crimson3)", display:"flex", alignItems:"center", gap:12, marginBottom:"1.5rem" }}>
          <span style={{ width:32, height:1, background:"var(--crimson)", display:"inline-block" }}/>
          {lang === "en" ? "AI Automation Engineer" : "Ingeniero de Automatización IA"}
        </motion.div>

        <motion.h1
          initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.2 }}
          style={{ fontFamily:"var(--font-display)", fontSize:"clamp(64px,7vw,110px)", lineHeight:.95, color:"var(--cream)", marginBottom:".5rem" }}>
          {lang === "en" ? (
            <>I Kill<br/><span style={{color:"var(--crimson)"}}>Manual</span><br/><span style={{WebkitTextStroke:"1px var(--cream2)",color:"transparent"}}>Work.</span></>
          ) : (
            <>Elimino<br/><span style={{color:"var(--crimson)"}}>El Trabajo</span><br/><span style={{WebkitTextStroke:"1px var(--cream2)",color:"transparent"}}>Manual.</span></>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.35 }}
          style={{ fontSize:16, fontWeight:300, lineHeight:1.7, color:"var(--cream3)", maxWidth:480, margin:"1.75rem 0 2.5rem" }}>
          {lang === "en" ? "Your team spends hundreds of hours a year on" : "Tu equipo gasta cientos de horas al año en"}{" "}
          <strong style={{ color:"var(--cream)", fontWeight:500 }}>
            {displayed}<span style={{ borderRight:"2px solid var(--crimson)", marginLeft:2, animation:"blink 1s step-end infinite" }}/>
          </strong>{" "}
          {lang === "en"
            ? <><strong style={{color:"var(--cream)",fontWeight:500}}>that should run automatically.</strong> I build the systems — Python, n8n, AI agents, Docker. <strong style={{color:"var(--cream)",fontWeight:500}}>Deployed. In production. In 4 weeks.</strong></>
            : <><strong style={{color:"var(--cream)",fontWeight:500}}>que debería correr automáticamente.</strong> Construyo los sistemas — Python, n8n, agentes IA, Docker. <strong style={{color:"var(--cream)",fontWeight:500}}>Desplegado. En producción. En 4 semanas.</strong></>
          }
        </motion.p>

        <motion.div
          initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.45 }}
          style={{ display:"flex", alignItems:"center", gap:"1.5rem", flexWrap:"wrap" }}>
          <a href="https://cal.com/haroldlabs" target="_blank" rel="noopener noreferrer" className="btn-primary">
            {lang === "en" ? "Book 20-min call" : "Agendar llamada 20 min"}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="#proof" className="btn-secondary">
            {lang === "en" ? "See real results" : "Ver resultados reales"}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </motion.div>
      </div>

      {/* RIGHT */}
      <motion.div
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.8, delay:0.6 }}
        style={{ position:"relative", zIndex:1, display:"flex", flexDirection:"column", gap:1, paddingTop:"6rem", paddingLeft:"3rem" }}>
        {t.stats.map((s) => (
          <div key={s.label} style={{
            background:"var(--surface-card)",
            borderTop:"1px solid var(--border-card)", borderRight:"1px solid var(--border-card)",
            borderBottom:"1px solid var(--border-card)", borderLeft:"3px solid var(--crimson)",
            padding:"1.25rem 1.5rem", display:"grid", gridTemplateColumns:"80px 1fr",
            alignItems:"center", gap:"1rem", transition:"background .2s", cursor:"default",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--black3)")}
            onMouseLeave={e => (e.currentTarget.style.background = "var(--surface-card)")}>
            <div style={{ fontFamily:"var(--font-display)", fontSize:42, color:"var(--crimson)", lineHeight:1 }}>{s.val}</div>
            <div style={{ fontSize:13, fontWeight:300, color:"var(--cream3)", lineHeight:1.5 }}>
              <strong style={{ display:"block", fontSize:15, fontWeight:500, color:"var(--cream)", marginBottom:2 }}>{s.label}</strong>
              {s.sub}
            </div>
          </div>
        ))}
      </motion.div>

      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
      <style>{`
        @media(max-width:900px){
          section{grid-template-columns:1fr!important;padding:5rem 1.5rem 4rem!important;}
          section>div:first-of-type{padding-left:0!important;}
          section>div:last-of-type{padding-left:0!important;padding-top:2rem!important;}
        }
      `}</style>
    </section>
  );
}