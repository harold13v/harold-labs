"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/context/LangContext";

export default function Process() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end","end start"] });
  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ["0%","100%"]);

  return (
    <section id="process" ref={ref} style={{ padding:"clamp(4rem,8vw,8rem) clamp(1.25rem,4vw,3.5rem)", background:"var(--surface-section)", borderTop:"1px solid var(--border-subtle)", borderBottom:"1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <motion.p
          initial={{ opacity:0, y:16 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ fontFamily:"var(--font-cond)", fontSize:11, fontWeight:700, letterSpacing:".2em", textTransform:"uppercase", color:"var(--crimson3)", marginBottom:"1rem" }}>
          {t.process_label}
        </motion.p>

        <motion.h2
          initial={{ opacity:0, y:24 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.08 }}
          style={{ fontFamily:"var(--font-display)", fontSize:"clamp(1.75rem,3.5vw,3rem)", lineHeight:0.97, color:"var(--cream)", marginBottom:"3.5rem" }}>
          {t.process_h2[0]}<br/>
          <span style={{ color:"var(--cream3)", fontWeight:400 }}>{t.process_h2[1]}</span>
        </motion.h2>

        <div style={{ position:"relative", display:"flex", flexDirection:"column", gap:0 }}>
          {/* Línea de progreso */}
          <div style={{ position:"absolute", left:27, top:0, bottom:0, width:1, background:"var(--border-card)", overflow:"hidden" }} className="hl-desk">
            <motion.div style={{ width:"100%", background:"linear-gradient(to bottom, var(--crimson), var(--crimson2))", height:lineH, originY:0 }}/>
          </div>

          {t.process_steps.map((step: { num: string; title: string; dur: string; body: string }, i: number) => (
            <motion.div key={step.num}
              initial={{ opacity:0, x:-24 }} animate={inView ? { opacity:1, x:0 } : {}}
              transition={{ duration:0.6, delay:0.2 + i * 0.15, ease:[0.16,1,0.3,1] }}
              style={{ display:"flex", gap:"2.5rem", paddingBottom:"3rem", position:"relative" }}>
              <div style={{ flexShrink:0, zIndex:1 }}>
                <div style={{
                  width:56, height:56, borderRadius:"50%",
                  background:"var(--surface-card)", border:"1px solid var(--border-card)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}>
                  <span style={{ fontFamily:"var(--font-display)", fontWeight:700, color:"var(--crimson)", fontSize:13 }}>{step.num}</span>
                </div>
              </div>
              <div style={{ paddingTop:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
                  <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:20, color:"var(--cream)" }}>{step.title}</h3>
                  <span style={{ padding:"2px 10px", fontSize:11, fontWeight:700, color:"var(--crimson)", border:"1px solid rgba(180,30,60,0.3)", background:"rgba(180,30,60,0.07)" }}>{step.dur}</span>
                </div>
                <p style={{ fontSize:15, color:"var(--cream3)", lineHeight:1.75, maxWidth:520 }}>{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`.hl-desk{display:block}.@media(max-width:768px){.hl-desk{display:none}}`}</style>
    </section>
  );
}