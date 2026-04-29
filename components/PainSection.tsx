"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LangContext";

export default function PainSection() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="proof" ref={ref} style={{ padding:"clamp(4rem,8vw,8rem) clamp(1.25rem,4vw,3.5rem)", background:"var(--surface-section)", borderTop:"1px solid var(--border-subtle)", borderBottom:"1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <motion.p
          initial={{ opacity:0, y:16 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ fontFamily:"var(--font-cond)", fontSize:11, fontWeight:700, letterSpacing:".2em", textTransform:"uppercase", color:"var(--crimson3)", marginBottom:"1rem" }}>
          {t.pain_label}
        </motion.p>

        <motion.h2
          initial={{ opacity:0, y:24 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.08 }}
          style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2rem,5vw,4.5rem)", lineHeight:0.95, color:"var(--cream)", marginBottom:"3rem" }}>
          {t.pain_h2[0]}<br/>
          {t.pain_h2[1]}<br/>
          <span style={{ color:"var(--crimson)" }}>{t.pain_h2[2]}</span>{" "}
          {t.pain_h2[3]}
        </motion.h2>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(280px,100%),1fr))", gap:"1px", background:"var(--border-subtle)" }}>
          {t.pain_items.map((item: string, i: number) => (
            <motion.div key={i}
              initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ duration:0.5, delay:0.15 + i * 0.1 }}
              style={{ background:"var(--bg)", padding:"2rem", display:"flex", flexDirection:"column", gap:"1rem" }}>
              <div style={{ fontFamily:"var(--font-display)", fontSize:32, color:"var(--crimson)", lineHeight:1, opacity:0.4 }}>0{i+1}</div>
              <p style={{ fontSize:15, color:"var(--cream3)", lineHeight:1.7 }}>{item}</p>
            </motion.div>
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity:0, y:16 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.6 }}
          style={{ marginTop:"3rem", padding:"1.5rem 2rem", borderLeft:"3px solid var(--crimson)", background:"var(--surface-card)" }}>
          <p style={{ fontSize:16, color:"var(--cream2)", lineHeight:1.7, fontStyle:"italic" }}>{t.pain_quote}</p>
        </motion.blockquote>
      </div>
    </section>
  );
}