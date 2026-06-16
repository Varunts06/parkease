export default function Slide3Solution() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0f2744 60%, #0d1b2a 100%)", fontFamily: "var(--font-display-family)" }}>
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)", backgroundSize: "6vw 6vw" }} />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)" }} />
      <div className="absolute left-0 top-0 bottom-0 w-[0.3vw]" style={{ background: "linear-gradient(180deg, #3b82f6 0%, transparent 100%)" }} />

      {/* Left: header + description */}
      <div className="absolute left-[6vw] top-[7vh]" style={{ width: "42vw" }}>
        <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "1.5vh" }}>Our Solution</div>
        <h2 style={{ fontSize: "5vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.05, letterSpacing: "-0.03em" }}>One Platform, Three User Roles</h2>
        <div style={{ width: "8vw", height: "0.4vh", background: "#3b82f6", marginTop: "2.5vh", marginBottom: "3.5vh" }} />
        <p style={{ fontSize: "2.2vw", color: "#94a3b8", lineHeight: 1.6, fontFamily: "var(--font-body-family)" }}>ParkEase connects drivers, parking providers, and platform administrators through a unified reservation marketplace — with real-time availability, smart recommendations, and integrated payments.</p>
      </div>

      {/* Right: role cards stacked */}
      <div className="absolute right-[5vw] top-[7vh]" style={{ width: "42vw", display: "flex", flexDirection: "column", gap: "2.5vh" }}>
        {/* Driver */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: "1.2vw", padding: "2.5vh 2.5vw", display: "flex", alignItems: "flex-start", gap: "2vw" }}>
          <div style={{ width: "5vw", height: "5vw", borderRadius: "1vw", background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="45%" height="45%" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v4l3 3"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "0.8vh" }}>Driver</div>
            <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Search, reserve, and pay for parking slots · AI slot recommendations · loyalty rewards · booking history</div>
          </div>
        </div>

        {/* Provider */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(168,85,247,0.25)", borderRadius: "1.2vw", padding: "2.5vh 2.5vw", display: "flex", alignItems: "flex-start", gap: "2vw" }}>
          <div style={{ width: "5vw", height: "5vw", borderRadius: "1vw", background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="45%" height="45%" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <path d="M3 9h18M9 21V9"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "0.8vh" }}>Provider</div>
            <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Manage locations and slots · view occupancy · track revenue · configure pricing by vehicle type</div>
          </div>
        </div>

        {/* Admin */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(251,191,36,0.25)", borderRadius: "1.2vw", padding: "2.5vh 2.5vw", display: "flex", alignItems: "flex-start", gap: "2vw" }}>
          <div style={{ width: "5vw", height: "5vw", borderRadius: "1vw", background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="45%" height="45%" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "0.8vh" }}>Administrator</div>
            <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Platform-wide analytics · user management · location verification · system health dashboard</div>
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
