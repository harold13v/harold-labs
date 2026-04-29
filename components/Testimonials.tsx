"use client";
import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LangContext";

interface Testimonial { quote: string; author: string; role: string; result: string; }

const RESULTS_EN = ["0 failures in production", "3 incidents prevented", "Legacy infra modernized"];
const RESULTS_ES = ["0 fallos en producción", "3 incidentes prevenidos", "Infra legacy modernizada"];

function Card({ testimonial, index, inView }: { testimonial: Testimonial; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x:0, y:0 });
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    setTilt({ x:((e.clientY - r.top)/r.height - 0.5)*7, y:((e.clientX - r.left)/r.width - 0.5)*-7 });
  }, []);

  return (
    <motion.div ref={cardRef}
      initial={{ opacity:0, y:28 }} animate={inView ? { opacity:1, y:0 } : {}}
      transition={{ duration:0.6, delay:0.2 + index * 0.12, ease:[0.16,1,0.3,1] }}
      onMouseMove={onMove} onMouseLeave={() => setTilt({ x:0, y:0 })}
      style={{
        display:"flex", flexDirection:"column", gap:"1.25rem",
        padding:"clamp(1.5rem,3vw,2rem)",
        background:"var(--surface-card)", border:"1px solid var(--border-card)",
        cursor:"default",
        transform:`perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition:"transform 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.2s",
      }}>
      <svg aria-hidden width="24" height="20" viewBox="0 0 28 22" fill="var(--crimson)" fillOpacity="0.3">
        <path d="M0 22V13.4C0 9.8 1 6.73 3 4.2 5 1.67 7.8.27 11.4 0L12.6 2.2C10.6 2.73 9 3.8 7.8 5.4 6.6 6.93 6 8.73 6 10.8H11.4V22H0ZM15.6 22V13.4C15.6 9.8 16.6 6.73 18.6 4.2 20.6 1.67 23.4.27 27 0L28 2.2C26 2.73 24.4 3.8 23.2 5.4 22 6.93 21.4 8.73 21.4 10.8H27V22H15.6Z"/>
      </svg>
      <p style={{ fontSize:15, color:"var(--cream2)", lineHeight:1.7, fontStyle:"italic", flex:1 }}>{testimonial.quote}</p>
      <div style={{ width:"100%", height:1, background:"var(--border-card)" }}/>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <div style={{ fontFamily:"var(--font-cond)", fontWeight:700, fontSize:13, color:"var(--cream)", letterSpacing:".05em" }}>{testimonial.author}</div>
          <div style={{ fontSize:11, color:"var(--cream3)", marginTop:2 }}>{testimonial.role}</div>
        </div>
        <div style={{ padding:"4px 10px", fontSize:11, fontWeight:700, color:"var(--crimson)", border:"1px solid rgba(180,30,60,0.3)", background:"rgba(180,30,60,0.07)", whiteSpace:"nowrap" }}>
          {testimonial.result}
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const results = lang === "en" ? RESULTS_EN : RESULTS_ES;
  const testimonials: Testimonial[] = t.testimonials.map((item: { quote: string; author: string; role: string }, i: number) => ({ ...item, result: results[i] }));

  return (
    <section id="testimonials" ref={ref} style={{ padding:"clamp(4rem,8vw,8rem) clamp(1.25rem,4vw,3.5rem)", background:"var(--surface-section)", borderTop:"1px solid var(--border-subtle)", borderBottom:"1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <motion.p
          initial={{ opacity:0, y:16 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ fontFamily:"var(--font-cond)", fontSize:11, fontWeight:700, letterSpacing:".2em", textTransform:"uppercase", color:"var(--crimson3)", marginBottom:"1rem" }}>
          {t.testimonials_label}
        </motion.p>
        <motion.h2
          initial={{ opacity:0, y:24 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6, delay:0.08 }}
          style={{ fontFamily:"var(--font-display)", fontSize:"clamp(1.75rem,3.5vw,3rem)", lineHeight:0.97, color:"var(--cream)", marginBottom:"3.5rem" }}>
          {t.testimonials_h2[0]}<br/>
          <span style={{ color:"var(--cream3)", fontWeight:400 }}>{t.testimonials_h2[1]}</span>
        </motion.h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(300px,100%),1fr))", gap:"1px", background:"var(--border-subtle)" }}>
          {testimonials.map((item, i) => <Card key={i} testimonial={item} index={i} inView={inView}/>)}
        </div>
      </div>
    </section>
  );
}