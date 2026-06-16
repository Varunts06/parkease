export default function Slide8Team() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0f2744 60%, #0d1b2a 100%)", fontFamily: "var(--font-display-family)" }}>
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)", backgroundSize: "6vw 6vw" }} />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)" }} />
      <div className="absolute left-0 top-0 bottom-0 w-[0.3vw]" style={{ background: "linear-gradient(180deg, #3b82f6 0%, transparent 100%)" }} />

      {/* Left column — thank you */}
      <div className="absolute left-[6vw] top-[50%]" style={{ transform: "translateY(-50%)", width: "46vw" }}>
        <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "2vh" }}>Our Team</div>
        <h2 style={{ fontSize: "7vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.0, letterSpacing: "-0.04em", marginBottom: "1vh" }}>Thank</h2>
        <h2 style={{ fontSize: "7vw", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.04em", marginBottom: "4vh" }}>
          <span style={{ color: "#60a5fa" }}>You.</span>
        </h2>
        <div style={{ width: "8vw", height: "0.4vh", background: "#3b82f6", marginBottom: "3.5vh" }} />
        <p style={{ fontSize: "2.2vw", color: "#94a3b8", lineHeight: 1.6, fontFamily: "var(--font-body-family)", maxWidth: "38vw" }}>ParkEase — where every driver finds their spot, every provider fills every slot, and every city breathes a little easier.</p>
      </div>

      {/* Right column — team members */}
      <div className="absolute right-[6vw] top-[50%]" style={{ transform: "translateY(-50%)", width: "38vw", display: "flex", flexDirection: "column", gap: "2.5vh" }}>
        <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "0.5vh" }}>Developed by</div>

        {/* Team member 1 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: "1.2vw", padding: "2.5vh 2.5vw", display: "flex", alignItems: "center", gap: "2vw" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", borderRadius: "50%", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: "1.8vw", fontWeight: 800, color: "white" }}>V</span>
          </div>
          <div>
            <div style={{ fontSize: "2.2vw", fontWeight: 700, color: "#f1f5f9" }}>Varun TS</div>
          </div>
        </div>

        {/* Team member 2 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(167,139,250,0.25)", borderRadius: "1.2vw", padding: "2.5vh 2.5vw", display: "flex", alignItems: "center", gap: "2vw" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", borderRadius: "50%", background: "linear-gradient(135deg, #a78bfa, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: "1.8vw", fontWeight: 800, color: "white" }}>A</span>
          </div>
          <div>
            <div style={{ fontSize: "2.2vw", fontWeight: 700, color: "#f1f5f9" }}>ADHI M</div>
          </div>
        </div>

        {/* Team member 3 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(74,222,128,0.25)", borderRadius: "1.2vw", padding: "2.5vh 2.5vw", display: "flex", alignItems: "center", gap: "2vw" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", borderRadius: "50%", background: "linear-gradient(135deg, #4ade80, #16a34a)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: "1.8vw", fontWeight: 800, color: "white" }}>A</span>
          </div>
          <div>
            <div style={{ fontSize: "2.2vw", fontWeight: 700, color: "#f1f5f9" }}>AMRUTESH K M</div>
          </div>
        </div>

        {/* Team member 4 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(251,191,36,0.25)", borderRadius: "1.2vw", padding: "2.5vh 2.5vw", display: "flex", alignItems: "center", gap: "2vw" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", borderRadius: "50%", background: "linear-gradient(135deg, #fbbf24, #d97706)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: "1.8vw", fontWeight: 800, color: "white" }}>A</span>
          </div>
          <div>
            <div style={{ fontSize: "2.2vw", fontWeight: 700, color: "#f1f5f9" }}>ABHISHEK H N</div>
          </div>
        </div>
      </div>

      {/* Logo bottom left */}
      <div className="absolute bottom-[4vh] left-[6vw]" style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
        <div style={{ width: "3vw", height: "3vw", borderRadius: "0.6vw", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="55%" height="55%" viewBox="0 0 32 32" fill="none">
            <rect x="4" y="8" width="24" height="4" rx="2" fill="white" opacity="0.9"/>
            <rect x="4" y="15" width="24" height="4" rx="2" fill="white" opacity="0.7"/>
            <rect x="4" y="22" width="16" height="4" rx="2" fill="white" opacity="0.5"/>
          </svg>
        </div>
        <span style={{ fontSize: "1.6vw", fontWeight: 700, color: "#60a5fa" }}>ParkEase</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, transparent)" }} />
    </div>
  );
}
