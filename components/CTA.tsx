"use client";
import { useRef, useCallback, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LangContext";

export default function CTA() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x:0, y:0 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!btnRef.current) return;
    const r = btnRef.current.getBoundingClientRect();
    setOffset({ x:(e.clientX - r.left - r.width/2)*0.3, y:(e.clientY - r.top - r.height/2)*0.3 });
  }, []);

  return (
    <section id="cta" ref={ref} style={{ padding:"clamp(5rem,10vw,9rem) clamp(1.25rem,4vw,3.5rem)", textAlign:"center", position:"relative", overflow:"hidden" }}>
      <div aria-hidden style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:400, pointerEvents:"none", background:"radial-gradient(ellipse at center, rgba(180,30,60,0.07) 0%, transparent 65%)" }}/>
      <div style={{ position:"relative", zIndex:1, maxWidth:680, margin:"0 auto" }}>

        <motion.div
          initial={{ opacity:0, y:16 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 14px", marginBottom:"2rem", border:"1px solid rgba(180,30,60,0.3)", background:"rgba(180,30,60,0.07)", fontSize:11, fontWeight:700, letterSpacing:".12em", textTransform:"uppercase", color:"#ff8c8c" }}>
          <span style={{ width:6, height:6, borderRadius:"50%", background:"#ff6b6b", animation:"pulse 2s infinite" }}/>
          {t.cta_badge}
        </motion.div>

        <motion.h2
          initial={{ opacity:0, y:24 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.08 }}
          style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2rem,5vw,4rem)", lineHeight:0.97, color:"var(--cream)", marginBottom:"1.25rem" }}>
          {t.cta_h2_1}<br/>
          <span style={{ color:"var(--crimson)" }}>{t.cta_h2_2}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.15 }}
          style={{ fontSize:16, color:"var(--cream3)", lineHeight:1.7, maxWidth:480, margin:"0 auto 0.75rem" }}>
          {t.cta_body}
        </motion.p>
        <motion.p
          initial={{ opacity:0 }} animate={inView ? { opacity:1 } : {}}
          transition={{ duration:0.5, delay:0.2 }}
          style={{ fontSize:13, color:"var(--cream3)", marginBottom:"2.5rem" }}>
          {t.cta_note}
        </motion.p>

        <motion.div
          initial={{ opacity:0, scale:0.94 }} animate={inView ? { opacity:1, scale:1 } : {}}
          transition={{ duration:0.5, delay:0.26 }}
          onMouseMove={onMove} onMouseLeave={() => setOffset({ x:0, y:0 })}
          style={{ display:"inline-block", marginBottom:"2rem" }}>
          <a ref={btnRef}
            href="https://cal.com/haroldlabs" target="_blank" rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize:15, padding:"18px 44px", letterSpacing:".14em", display:"inline-flex", alignItems:"center", gap:12, transform:`translate(${offset.x}px,${offset.y}px)`, transition:"transform 0.3s cubic-bezier(0.16,1,0.3,1)" }}>
            {t.cta_btn}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity:0 }} animate={inView ? { opacity:1 } : {}}
          transition={{ duration:0.5, delay:0.4 }}
          style={{ display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center", gap:"1.5rem" }}>
          {(t.cta_checks as string[]).map((item: string) => (
            <div key={item} style={{ display:"flex", alignItems:"center", gap:6, color:"var(--cream3)", fontSize:12 }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1.5 6.5L4.5 9.5L10.5 3.5" stroke="var(--crimson)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              {item}
            </div>
          ))}
        </motion.div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
    </section>
  );
}