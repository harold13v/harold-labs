export default function Ticker() {
  const items = ["n8n Self-Hosted","Python Automation","AI Agents","RAG Pipelines","Web Scraping","Docker Production","FastAPI Middleware","Ansible","Legacy Integration","Playwright"];
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow:"hidden", background:"var(--crimson)", padding:"8px 0", position:"relative", zIndex:1 }}>
      <div style={{ display:"flex", animation:"ticker 22s linear infinite", whiteSpace:"nowrap" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily:"var(--font-cond)", fontSize:12, fontWeight:700, letterSpacing:".15em",
            textTransform:"uppercase", color:"rgba(245,240,232,.9)", padding:"0 3rem",
            display:"flex", alignItems:"center", gap:"1rem",
          }}>
            {item}
            <span style={{ fontSize:8, opacity:.5 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}