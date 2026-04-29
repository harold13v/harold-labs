"use client";
import { createContext, useContext, useState, useEffect } from "react";

type Lang = "en" | "es";

export const translations = {
  en: {
    nav_cta: "Book a call",
    stats: [
      { val: "528", label: "Hours/year eliminated", sub: "From a single enterprise client. Zero manual intervention." },
      { val: "4",   label: "Weeks to delivery",     sub: "Full system — built, tested, and running in production." },
      { val: "0",   label: "Cloud dependencies",    sub: "100% self-hosted. Your data stays on your servers." },
      { val: "$0",  label: "Monthly license fees",  sub: "Open source stack. You own everything, forever." },
    ],
    pain_label: "The Problem",
    pain_h2: ["Your team", "is doing", "robot", "work."],
    pain_items: [
      "Someone opens a website every morning, copies data, and pastes it somewhere else. Every single day.",
      "Reports that could send themselves are waiting for someone to click send every Monday.",
      "SSL certificates expire because nobody remembered to check. Servers restart on manual schedules.",
      "Every human touch point is a potential error. Every manual process is money spent generating zero value.",
    ],
    pain_quote: "The worst part? Everyone knows it should be automated. But nobody does anything about it.",
    diff_label: "Why Harold Labs",
    diff_h2: ["Not a tool.", "Not a template.", "A system."],
    diff_items: [
      { title: "Production-grade", body: "Full error handling, alerting, retry logic, and rollback strategy — designed before a single line of automation code." },
      { title: "Self-hosted",      body: "Everything runs on your servers. Zero vendor lock-in. Zero recurring fees. You own the code completely." },
      { title: "AI when it matters", body: "AI agents for complex decisions. Deterministic logic for the rest. No AI where determinism is simply better." },
      { title: "DevOps included", body: "Docker, CI/CD, monitoring, alerting. Deployment is not the end — it is where reliability begins." },
    ],
    process_label: "How it works",
    process_h2: ["From first call", "to production."],
    process_steps: [
      { num: "01", title: "Audit",      dur: "Call #1",    body: "I map every manual process, calculate exact hours and cost, and prioritize by ROI. You see the numbers before I write a single line of code." },
      { num: "02", title: "Architect",  dur: "Days 1–3",   body: "I design the full system first — every integration, every error handler. You approve the architecture before anything is built." },
      { num: "03", title: "Build",      dur: "Weeks 1–4",  body: "Python, n8n, AI agents, Docker — all on your servers. Progress updates twice a week. No surprises." },
      { num: "04", title: "Deliver",    dur: "Week 4",     body: "Live in production with full monitoring. Documentation, runbooks, and 30-day post-launch support included." },
    ],
    tech_label: "Technical foundation",
    tech_h2: ["The same stack", "that runs mission-critical software."],
    tech_note_title: "DevOps background matters here.",
    tech_note_body: "Most automation freelancers cannot tell you how their system handles a failure at 3 AM. I can — because I designed the alerting, retry logic, and rollback strategy before writing the first automation line.",
    testimonials_label: "What clients say",
    testimonials_h2: ["Systems in production.", "Teams that stopped thinking about it."],
    testimonials: [
      { quote: "The system he built for our daily rate processing has not failed once. We used to do this manually every morning. Now nobody thinks about it.", author: "Carlos M.", role: "Operations Director · Manufacturing", result: "0 failures in production" },
      { quote: "He told me exactly what was going to break before he built it. The error handling alone saved us from 3 incidents in the first month.", author: "Ana R.", role: "CTO · Fintech Startup", result: "3 incidents prevented" },
      { quote: "Our servers are from 2003. He made them work with modern automation without touching anything risky. That level of judgment is rare.", author: "Miguel T.", role: "IT Manager · Distribution Company", result: "Legacy infra modernized" },
    ],
    cta_badge: "2 client spots remaining this quarter",
    cta_h2_1: "20 minutes.",
    cta_h2_2: "That is all I need.",
    cta_body: "Tell me about your processes. I will tell you exactly what I can automate, what it will cost, and what it is worth in recovered hours.",
    cta_note: "No commitment. No pitch deck. No upsell.",
    cta_btn: "Schedule the Call",
    cta_checks: ["Free — no credit card", "Direct conversation, no sales team", "Response within 24 hours"],
    footer_tagline: "Production automation systems. Python, n8n, Docker, AI agents.",
    footer_rights: "All rights reserved.",
  },
  es: {
    nav_cta: "Agendar llamada",
    stats: [
      { val: "528", label: "Horas/año eliminadas",  sub: "De un solo cliente empresarial. Cero intervención manual." },
      { val: "4",   label: "Semanas a producción",  sub: "Sistema completo — construido, probado y funcionando." },
      { val: "0",   label: "Dependencias cloud",    sub: "100% self-hosted. Tus datos en tus servidores." },
      { val: "$0",  label: "Cuotas mensuales",      sub: "Stack open source. Eres dueño de todo, para siempre." },
    ],
    pain_label: "El Problema",
    pain_h2: ["Tu equipo", "hace trabajo", "de", "robot."],
    pain_items: [
      "Alguien abre una web cada mañana, copia datos y los pega en otro lugar. Todos. Los. Días.",
      "Reportes que podrían enviarse solos esperan que alguien haga clic en enviar cada lunes.",
      "Los certificados SSL expiran porque nadie se acuerda de revisarlos. Los servidores reinician manualmente.",
      "Cada punto de contacto humano es un error potencial. Cada proceso manual es dinero que no genera valor.",
    ],
    pain_quote: "Lo peor es que todos saben que debería estar automatizado. Pero nadie hace nada al respecto.",
    diff_label: "Por qué Harold Labs",
    diff_h2: ["No una herramienta.", "No una plantilla.", "Un sistema."],
    diff_items: [
      { title: "Nivel producción",   body: "Manejo completo de errores, alertas, lógica de reintentos y rollback — diseñados antes de escribir una sola línea de código." },
      { title: "Self-hosted",        body: "Todo corre en tus servidores. Cero dependencia de proveedores. Cero cuotas recurrentes. El código es tuyo." },
      { title: "IA cuando importa",  body: "Agentes IA para decisiones complejas. Lógica determinista para el resto. Sin IA donde el determinismo es simplemente mejor." },
      { title: "DevOps incluido",    body: "Docker, CI/CD, monitoreo, alertas. El despliegue no es el final — es donde comienza la confiabilidad." },
    ],
    process_label: "Cómo funciona",
    process_h2: ["De la primera llamada", "a producción."],
    process_steps: [
      { num: "01", title: "Auditoría",     dur: "Llamada #1",   body: "Mapeo cada proceso manual, calculo horas y costo exactos, y priorizo por ROI. Ves los números antes de que escriba una línea." },
      { num: "02", title: "Arquitectura",  dur: "Días 1–3",     body: "Diseño el sistema completo primero — cada integración, cada manejador de errores. Apruebas la arquitectura antes de que se construya nada." },
      { num: "03", title: "Construcción",  dur: "Semanas 1–4",  body: "Python, n8n, agentes IA, Docker — todo en tus servidores. Actualizaciones de progreso dos veces por semana. Sin sorpresas." },
      { num: "04", title: "Entrega",       dur: "Semana 4",     body: "En vivo en producción con monitoreo completo. Documentación, runbooks y 30 días de soporte post-lanzamiento incluidos." },
    ],
    tech_label: "Fundación técnica",
    tech_h2: ["El mismo stack", "que corre software de misión crítica."],
    tech_note_title: "El background en DevOps importa.",
    tech_note_body: "La mayoría de freelancers de automatización no pueden decirte cómo su sistema maneja un fallo a las 3 AM. Yo sí — porque diseñé las alertas, la lógica de reintentos y la estrategia de rollback antes de la primera línea.",
    testimonials_label: "Lo que dicen los clientes",
    testimonials_h2: ["Sistemas en producción.", "Equipos que dejaron de preocuparse."],
    testimonials: [
      { quote: "El sistema que construyó para nuestro procesamiento de tarifas no ha fallado ni una vez. Antes lo hacíamos manualmente cada mañana. Ahora nadie piensa en ello.", author: "Carlos M.", role: "Director de Operaciones · Manufactura", result: "0 fallos en producción" },
      { quote: "Me dijo exactamente qué iba a fallar antes de construirlo. El manejo de errores solo nos salvó de 3 incidentes en el primer mes.", author: "Ana R.", role: "CTO · Startup Fintech", result: "3 incidentes prevenidos" },
      { quote: "Nuestros servidores son de 2003. Los hizo funcionar con automatización moderna sin tocar nada riesgoso. Ese nivel de juicio es raro.", author: "Miguel T.", role: "IT Manager · Distribución", result: "Infra legacy modernizada" },
    ],
    cta_badge: "2 cupos disponibles este trimestre",
    cta_h2_1: "20 minutos.",
    cta_h2_2: "Eso es todo lo que necesito.",
    cta_body: "Cuéntame tus procesos. Te diré exactamente qué puedo automatizar, cuánto costará y cuánto vale en horas recuperadas.",
    cta_note: "Sin compromiso. Sin presentación de ventas. Sin upsell.",
    cta_btn: "Agendar la Llamada",
    cta_checks: ["Gratis — sin tarjeta de crédito", "Conversación directa, sin equipo de ventas", "Respuesta en 24 horas"],
    footer_tagline: "Sistemas de automatización en producción. Python, n8n, Docker, agentes IA.",
    footer_rights: "Todos los derechos reservados.",
  },
};

type T = typeof translations.en;

interface LangCtx {
  lang: Lang;
  t: T;
  toggle: () => void;
}

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const saved = localStorage.getItem("hl-lang");
  return saved === "en" || saved === "es" ? saved : "en";
}

const Ctx = createContext<LangCtx>({ lang: "en", t: translations.en, toggle: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.setAttribute("data-lang", lang);
    try { localStorage.setItem("hl-lang", lang); } catch {}
  }, [lang]);

  const toggle = () => setLang(prev => prev === "en" ? "es" : "en");

  return (
    <Ctx.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </Ctx.Provider>
  );
}

export const useLang = () => useContext(Ctx);