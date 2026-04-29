"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LangContext";

export default function DifferentiatorSection() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} style={{ padding:"clamp(4rem,8vw,8rem) clamp(1.25rem,4vw,3.5rem)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <motion.p
          initial={{ opacity:0, y:16 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ fontFamily:"var(--font-cond)", fontSize:11, fontWeight:700, letterSpacing:".2em", textTransform:"uppercase", color:"var(--crimson3)", marginBottom:"1rem" }}>
          {t.diff_label}
        </motion.p>

        <motion.h2
          initial={{ opacity:0, y:24 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.08 }}
          style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2rem,5vw,4rem)", lineHeight:0.97, color:"var(--cream)", marginBottom:"3.5rem" }}>
          {t.diff_h2[0]}<br/>
          {t.diff_h2[1]}<br/>
          <span style={{ color:"var(--crimson)" }}>{t.diff_h2[2]}</span>
        </motion.h2>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(260px,100%),1fr))", gap:"1px", background:"var(--border-subtle)" }}>
          {t.diff_items.map((item: { title: string; body: string }, i: number) => (
            <motion.div key={i}
              initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ duration:0.5, delay:0.15 + i * 0.1 }}
              style={{ background:"var(--bg)", padding:"2rem 2rem 2.5rem", display:"flex", flexDirection:"column", gap:"1rem", cursor:"default", transition:"background 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--surface-card)")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--bg)")}>
              <div style={{ width:32, height:2, background:"var(--crimson)" }}/>
              <h3 style={{ fontFamily:"var(--font-display)", fontSize:22, color:"var(--cream)", fontWeight:700 }}>{item.title}</h3>
              <p style={{ fontSize:14, color:"var(--cream3)", lineHeight:1.75 }}>{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}