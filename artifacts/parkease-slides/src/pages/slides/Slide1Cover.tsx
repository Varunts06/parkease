export default function Slide1Cover() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0f2744 60%, #0d1b2a 100%)", fontFamily: "var(--font-display-family)" }}>
      {/* Grid texture */}
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)", backgroundSize: "6vw 6vw" }} />

      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)" }} />

      {/* Left accent stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-[0.3vw]" style={{ background: "linear-gradient(180deg, #3b82f6 0%, transparent 100%)" }} />

      {/* Logo mark top-left */}
      <div className="absolute top-[6vh] left-[6vw] flex items-center gap-[1.2vw]">
        <div className="w-[5vw] h-[5vw] rounded-[1.2vw] flex items-center justify-center" style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}>
          <svg width="60%" height="60%" viewBox="0 0 32 32" fill="none">
            <rect x="4" y="8" width="24" height="4" rx="2" fill="white" opacity="0.9"/>
            <rect x="4" y="15" width="24" height="4" rx="2" fill="white" opacity="0.7"/>
            <rect x="4" y="22" width="16" height="4" rx="2" fill="white" opacity="0.5"/>
          </svg>
        </div>
        <span style={{ fontSize: "2.4vw", fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>ParkEase</span>
      </div>

      {/* Main content — left aligned */}
      <div className="absolute left-[6vw] top-[22vh]">
        <div className="mb-[2vh]">
          <span style={{ fontSize: "1.4vw", fontWeight: 600, color: "#60a5fa", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)" }}>Smart Parking Marketplace</span>
        </div>

        <h1 style={{ fontSize: "8vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.0, letterSpacing: "-0.04em", textWrap: "balance", maxWidth: "55vw" }}>
          Park
          <span style={{ color: "#60a5fa" }}> Smarter.</span>
        </h1>
        <h1 style={{ fontSize: "8vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.0, letterSpacing: "-0.04em", marginTop: "0.5vh" }}>
          Drive Faster.
        </h1>

        {/* Blue rule */}
        <div style={{ width: "8vw", height: "0.4vh", background: "#3b82f6", marginTop: "3.5vh", marginBottom: "3vh" }} />

        <p style={{ fontSize: "2.4vw", color: "#94a3b8", fontWeight: 400, fontFamily: "var(--font-body-family)", maxWidth: "44vw", lineHeight: 1.5 }}>
          A full-stack reservation platform connecting drivers, parking providers, and administrators across Bangalore.
        </p>
      </div>

      {/* Right side — decorative parking grid visual */}
      <div className="absolute right-[5vw] top-[12vh]" style={{ width: "34vw", height: "76vh" }}>
        <div className="w-full h-full rounded-[2vw]" style={{ background: "linear-gradient(145deg, #152236 0%, #1a2d4a 100%)", border: "1px solid rgba(59,130,246,0.2)", padding: "3vh 2.5vw" }}>
          <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, marginBottom: "2vh", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-body-family)" }}>Live Parking Status</div>

          {/* Slot grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.2vh" }}>
            <div style={{ height: "8vh", borderRadius: "0.8vw", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "1.6vw", color: "#4ade80", fontWeight: 700 }}>A1</span>
            </div>
            <div style={{ height: "8vh", borderRadius: "0.8vw", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "1.6vw", color: "#4ade80", fontWeight: 700 }}>A2</span>
            </div>
            <div style={{ height: "8vh", borderRadius: "0.8vw", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "1.6vw", color: "#f87171", fontWeight: 700 }}>A3</span>
            </div>
            <div style={{ height: "8vh", borderRadius: "0.8vw", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "1.6vw", color: "#4ade80", fontWeight: 700 }}>A4</span>
            </div>
            <div style={{ height: "8vh", borderRadius: "0.8vw", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "1.6vw", color: "#f87171", fontWeight: 700 }}>B1</span>
            </div>
            <div style={{ height: "8vh", borderRadius: "0.8vw", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "1.6vw", color: "#4ade80", fontWeight: 700 }}>B2</span>
            </div>
            <div style={{ height: "8vh", borderRadius: "0.8vw", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "1.6vw", color: "#4ade80", fontWeight: 700 }}>B3</span>
            </div>
            <div style={{ height: "8vh", borderRadius: "0.8vw", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "1.6vw", color: "#f87171", fontWeight: 700 }}>B4</span>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(59,130,246,0.2)", margin: "2.5vh 0" }} />

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2vh" }}>
            <div>
              <div style={{ fontSize: "3.5vw", fontWeight: 800, color: "#4ade80", lineHeight: 1 }}>6</div>
              <div style={{ fontSize: "1.3vw", color: "#94a3b8", fontWeight: 500, marginTop: "0.5vh", fontFamily: "var(--font-body-family)" }}>Available</div>
            </div>
            <div>
              <div style={{ fontSize: "3.5vw", fontWeight: 800, color: "#f87171", lineHeight: 1 }}>2</div>
              <div style={{ fontSize: "1.3vw", color: "#94a3b8", fontWeight: 500, marginTop: "0.5vh", fontFamily: "var(--font-body-family)" }}>Occupied</div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(59,130,246,0.2)", margin: "2.5vh 0" }} />

          {/* Location card */}
          <div style={{ background: "rgba(59,130,246,0.1)", borderRadius: "1vw", padding: "2vh 2vw", border: "1px solid rgba(59,130,246,0.25)" }}>
            <div style={{ fontSize: "1.6vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "0.8vh" }}>Phoenix Mall Parking</div>
            <div style={{ fontSize: "1.2vw", color: "#94a3b8", fontFamily: "var(--font-body-family)" }}>Whitefield, Bangalore · ₹60/hr</div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5vw", marginTop: "1.2vh" }}>
              <div style={{ width: "0.7vw", height: "0.7vw", borderRadius: "50%", background: "#4ade80" }} />
              <span style={{ fontSize: "1.2vw", color: "#4ade80", fontFamily: "var(--font-body-family)" }}>45 slots available now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Team names — bottom left */}
      <div className="absolute bottom-[4vh] left-[6vw]">
        <div style={{ height: "1px", width: "8vw", background: "rgba(59,130,246,0.4)", marginBottom: "1.5vh" }} />
        <div style={{ fontSize: "1.5vw", color: "#64748b", fontFamily: "var(--font-body-family)", fontWeight: 500, lineHeight: 1.7 }}>
          <span style={{ color: "#94a3b8" }}>Varun TS</span>
          <span style={{ color: "#475569", margin: "0 0.8vw" }}>·</span>
          <span style={{ color: "#94a3b8" }}>ADHI M</span>
          <span style={{ color: "#475569", margin: "0 0.8vw" }}>·</span>
          <span style={{ color: "#94a3b8" }}>AMRUTESH K M</span>
          <span style={{ color: "#475569", margin: "0 0.8vw" }}>·</span>
          <span style={{ color: "#94a3b8" }}>ABHISHEK H N</span>
        </div>
      </div>

      {/* Bottom accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, transparent)" }} />
    </div>
  );
}
