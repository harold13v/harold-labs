"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LangContext";

const STACK = [
  { name: "Python", cat: "Core Language" },
  { name: "n8n", cat: "Orchestration" },
  { name: "Docker", cat: "Infrastructure" },
  { name: "AI Agents", cat: "Intelligence" },
  { name: "PostgreSQL", cat: "Data" },
  { name: "Redis", cat: "Queue / Cache" },
  { name: "GitHub Actions", cat: "CI/CD" },
  { name: "Grafana", cat: "Monitoring" },
  { name: "FastAPI", cat: "APIs" },
  { name: "Celery", cat: "Task Queue" },
  { name: "Pydantic", cat: "Validation" },
  { name: "Prometheus", cat: "Observability" },
];

export default function TechStack() {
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
          {t.tech_label}
        </motion.p>

        <motion.h2
          initial={{ opacity:0, y:24 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.08 }}
          style={{ fontFamily:"var(--font-display)", fontSize:"clamp(1.75rem,3.5vw,3rem)", lineHeight:0.97, color:"var(--cream)", marginBottom:"3rem" }}>
          {t.tech_h2[0]}<br/>
          <span style={{ color:"var(--cream3)", fontWeight:400 }}>{t.tech_h2[1]}</span>
        </motion.h2>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(160px,100%),1fr))", gap:1, background:"var(--border-subtle)" }}>
          {STACK.map((tech, i) => (
            <motion.div key={tech.name}
              initial={{ opacity:0, scale:0.95 }} animate={inView ? { opacity:1, scale:1 } : {}}
              transition={{ duration:0.4, delay:0.15 + i * 0.04 }}
              style={{ background:"var(--bg)", padding:"1.25rem 1.5rem", cursor:"default", transition:"background 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--surface-card)")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--bg)")}>
              <div style={{ fontFamily:"var(--font-cond)", fontWeight:700, fontSize:14, color:"var(--cream)", letterSpacing:".05em", marginBottom:4 }}>{tech.name}</div>
              <div style={{ fontSize:11, color:"var(--cream3)" }}>{tech.cat}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity:0, y:16 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.7 }}
          style={{ marginTop:"2rem", padding:"1.25rem 1.75rem", borderLeft:"3px solid var(--crimson)", background:"var(--surface-card)", border:"1px solid var(--border-card)" }}>
          <p style={{ fontSize:14, color:"var(--cream3)", lineHeight:1.75 }}>
            <strong style={{ color:"var(--cream)" }}>{t.tech_note_title}</strong>{" "}{t.tech_note_body}
          </p>
        </motion.div>
      </div>
    </section>
  );
}