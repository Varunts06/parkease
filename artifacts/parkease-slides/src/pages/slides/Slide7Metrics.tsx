export default function Slide7Metrics() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0f2744 60%, #0d1b2a 100%)", fontFamily: "var(--font-display-family)" }}>
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)", backgroundSize: "6vw 6vw" }} />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)" }} />
      <div className="absolute left-0 top-0 bottom-0 w-[0.3vw]" style={{ background: "linear-gradient(180deg, #3b82f6 0%, transparent 100%)" }} />

      {/* Header */}
      <div className="absolute top-[7vh] left-[6vw]">
        <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "1.5vh" }}>Platform Scope</div>
        <h2 style={{ fontSize: "5vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.05, letterSpacing: "-0.03em" }}>Scope at Launch</h2>
        <div style={{ width: "8vw", height: "0.4vh", background: "#3b82f6", marginTop: "2.5vh" }} />
      </div>

      {/* Big stats row */}
      <div className="absolute left-[6vw] right-[6vw]" style={{ top: "30vh", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2.5vw" }}>
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.2vw", padding: "3.5vh 2vw", textAlign: "center" }}>
          <div style={{ fontSize: "9vw", fontWeight: 800, color: "#60a5fa", lineHeight: 1, letterSpacing: "-0.04em" }}>8</div>
          <div style={{ height: "0.3vh", width: "3vw", background: "#3b82f6", margin: "1.5vh auto" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", fontFamily: "var(--font-body-family)", lineHeight: 1.4 }}>Parking Locations seeded across Bangalore</div>
        </div>
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(167,139,250,0.2)", borderRadius: "1.2vw", padding: "3.5vh 2vw", textAlign: "center" }}>
          <div style={{ fontSize: "9vw", fontWeight: 800, color: "#a78bfa", lineHeight: 1, letterSpacing: "-0.04em" }}>5</div>
          <div style={{ height: "0.3vh", width: "3vw", background: "#a78bfa", margin: "1.5vh auto" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", fontFamily: "var(--font-body-family)", lineHeight: 1.4 }}>Vehicle types — bike, car, EV, VIP, accessible</div>
        </div>
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(251,191,36,0.2)", borderRadius: "1.2vw", padding: "3.5vh 2vw", textAlign: "center" }}>
          <div style={{ fontSize: "9vw", fontWeight: 800, color: "#fbbf24", lineHeight: 1, letterSpacing: "-0.04em" }}>3</div>
          <div style={{ height: "0.3vh", width: "3vw", background: "#fbbf24", margin: "1.5vh auto" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", fontFamily: "var(--font-body-family)", lineHeight: 1.4 }}>User roles — driver, provider, administrator</div>
        </div>
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(74,222,128,0.2)", borderRadius: "1.2vw", padding: "3.5vh 2vw", textAlign: "center" }}>
          <div style={{ fontSize: "9vw", fontWeight: 800, color: "#4ade80", lineHeight: 1, letterSpacing: "-0.04em" }}>20</div>
          <div style={{ height: "0.3vh", width: "3vw", background: "#4ade80", margin: "1.5vh auto" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", fontFamily: "var(--font-body-family)", lineHeight: 1.4 }}>Frontend pages built and fully functional</div>
        </div>
      </div>

      {/* Feature rows */}
      <div className="absolute left-[6vw] right-[6vw]" style={{ top: "70vh", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2vw" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.2vw", padding: "1.5vh 2vw", background: "rgba(59,130,246,0.06)", borderRadius: "0.8vw", border: "1px solid rgba(59,130,246,0.15)" }}>
          <div style={{ width: "0.5vw", height: "3vh", borderRadius: "1vw", background: "#3b82f6", flexShrink: 0 }} />
          <span style={{ fontSize: "1.5vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>Loyalty points & milestone rewards</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1.2vw", padding: "1.5vh 2vw", background: "rgba(167,139,250,0.06)", borderRadius: "0.8vw", border: "1px solid rgba(167,139,250,0.15)" }}>
          <div style={{ width: "0.5vw", height: "3vh", borderRadius: "1vw", background: "#a78bfa", flexShrink: 0 }} />
          <span style={{ fontSize: "1.5vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>Membership plans — Basic, Premium, VIP</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1.2vw", padding: "1.5vh 2vw", background: "rgba(251,191,36,0.06)", borderRadius: "0.8vw", border: "1px solid rgba(251,191,36,0.15)" }}>
          <div style={{ width: "0.5vw", height: "3vh", borderRadius: "1vw", background: "#fbbf24", flexShrink: 0 }} />
          <span style={{ fontSize: "1.5vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>Real-time notifications & review system</span>
        </div>
      </div>

      <div className="absolute bottom-[4vh] right-[6vw]">
        <span style={{ fontSize: "1.3vw", color: "#475569", fontFamily: "var(--font-body-family)" }}>ParkEase — Smart Parking Marketplace</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, transparent)" }} />
    </div>
  );
}
