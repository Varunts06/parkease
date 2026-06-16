export default function Slide6TechStack() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0f2744 60%, #0d1b2a 100%)", fontFamily: "var(--font-display-family)" }}>
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)", backgroundSize: "6vw 6vw" }} />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)" }} />
      <div className="absolute left-0 top-0 bottom-0 w-[0.3vw]" style={{ background: "linear-gradient(180deg, #3b82f6 0%, transparent 100%)" }} />

      {/* Header */}
      <div className="absolute top-[7vh] left-[6vw]">
        <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "1.5vh" }}>Technical Architecture</div>
        <h2 style={{ fontSize: "5vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.05, letterSpacing: "-0.03em" }}>Built on Modern Stack</h2>
        <div style={{ width: "8vw", height: "0.4vh", background: "#3b82f6", marginTop: "2.5vh" }} />
      </div>

      {/* Architecture diagram — three layers */}
      <div className="absolute left-[6vw] right-[6vw]" style={{ top: "30vh" }}>
        {/* Frontend */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: "1.2vw", padding: "2.5vh 3vw", marginBottom: "2vh" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "2vw" }}>
            <div style={{ width: "4vw", height: "4vw", borderRadius: "0.8vw", background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "1.5vw", color: "#60a5fa", fontWeight: 600, fontFamily: "var(--font-body-family)", marginBottom: "0.5vh" }}>Frontend</div>
              <div style={{ display: "flex", gap: "1.5vw", flexWrap: "wrap" }}>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>React + Vite</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>Tailwind CSS v4</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>TanStack Query</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>Wouter Routing</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>Recharts</span>
              </div>
            </div>
          </div>
        </div>

        {/* API Layer */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(167,139,250,0.25)", borderRadius: "1.2vw", padding: "2.5vh 3vw", marginBottom: "2vh" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "2vw" }}>
            <div style={{ width: "4vw", height: "4vw", borderRadius: "0.8vw", background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "1.5vw", color: "#a78bfa", fontWeight: 600, fontFamily: "var(--font-body-family)", marginBottom: "0.5vh" }}>API Layer</div>
              <div style={{ display: "flex", gap: "1.5vw", flexWrap: "wrap" }}>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>Express 5</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>Node.js 24</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>OpenAPI + Orval</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>Zod Validation</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>TypeScript 5.9</span>
              </div>
            </div>
          </div>
        </div>

        {/* Data Layer */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(74,222,128,0.25)", borderRadius: "1.2vw", padding: "2.5vh 3vw", marginBottom: "2vh" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "2vw" }}>
            <div style={{ width: "4vw", height: "4vw", borderRadius: "0.8vw", background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "1.5vw", color: "#4ade80", fontWeight: 600, fontFamily: "var(--font-body-family)", marginBottom: "0.5vh" }}>Data Layer</div>
              <div style={{ display: "flex", gap: "1.5vw", flexWrap: "wrap" }}>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>PostgreSQL</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>Drizzle ORM</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>Drizzle-Zod</span>
                <span style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>·</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9" }}>pnpm Workspaces</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key note */}
        <div style={{ padding: "1.8vh 3vw", background: "rgba(59,130,246,0.06)", borderRadius: "1vw", border: "1px solid rgba(59,130,246,0.15)", display: "flex", alignItems: "center", gap: "1.5vw" }}>
          <div style={{ width: "0.5vw", height: "4vh", borderRadius: "1vw", background: "#3b82f6", flexShrink: 0 }} />
          <div style={{ fontSize: "1.6vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>
            Contract-first API design — OpenAPI spec drives both server-side Zod schemas and client-side React Query hooks via Orval codegen
          </div>
        </div>
      </div>

      <div className="absolute bottom-[4vh] right-[6vw]">
        <span style={{ fontSize: "1.3vw", color: "#475569", fontFamily: "var(--font-body-family)" }}>ParkEase — Smart Parking Marketplace</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, transparent)" }} />
    </div>
  );
}
