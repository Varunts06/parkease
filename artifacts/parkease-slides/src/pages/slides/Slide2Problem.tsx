export default function Slide2Problem() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0f2744 60%, #0d1b2a 100%)", fontFamily: "var(--font-display-family)" }}>
      {/* Grid texture */}
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)", backgroundSize: "6vw 6vw" }} />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)" }} />
      <div className="absolute left-0 top-0 bottom-0 w-[0.3vw]" style={{ background: "linear-gradient(180deg, #3b82f6 0%, transparent 100%)" }} />

      {/* Slide header */}
      <div className="absolute top-[7vh] left-[6vw] right-[6vw]">
        <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "1.5vh" }}>The Problem</div>
        <h2 style={{ fontSize: "5.5vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.05, letterSpacing: "-0.03em" }}>Urban Parking Is Broken</h2>
        <div style={{ width: "8vw", height: "0.4vh", background: "#3b82f6", marginTop: "2.5vh" }} />
      </div>

      {/* Three stat cards */}
      <div className="absolute left-[6vw] right-[6vw]" style={{ top: "32vh", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2.5vw" }}>
        {/* Stat 1 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.5vw", padding: "4vh 3vw" }}>
          <div style={{ fontSize: "1.1vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "2vh" }}>Time Wasted</div>
          <div style={{ fontSize: "10vw", fontWeight: 800, color: "#f87171", lineHeight: 1, letterSpacing: "-0.04em" }}>30</div>
          <div style={{ fontSize: "2.8vw", fontWeight: 600, color: "#f87171", marginTop: "0.5vh" }}>min avg</div>
          <div style={{ height: "1px", background: "rgba(59,130,246,0.15)", margin: "2.5vh 0" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Drivers circle looking for parking before finding a spot in Indian metros</div>
        </div>

        {/* Stat 2 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.5vw", padding: "4vh 3vw" }}>
          <div style={{ fontSize: "1.1vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "2vh" }}>Traffic Impact</div>
          <div style={{ fontSize: "10vw", fontWeight: 800, color: "#fbbf24", lineHeight: 1, letterSpacing: "-0.04em" }}>40</div>
          <div style={{ fontSize: "2.8vw", fontWeight: 600, color: "#fbbf24", marginTop: "0.5vh" }}>% of traffic</div>
          <div style={{ height: "1px", background: "rgba(59,130,246,0.15)", margin: "2.5vh 0" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Urban congestion is caused by vehicles actively searching for open parking spaces</div>
        </div>

        {/* Stat 3 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.5vw", padding: "4vh 3vw" }}>
          <div style={{ fontSize: "1.1vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "2vh" }}>Lost Revenue</div>
          <div style={{ fontSize: "10vw", fontWeight: 800, color: "#a78bfa", lineHeight: 1, letterSpacing: "-0.04em" }}>60</div>
          <div style={{ fontSize: "2.8vw", fontWeight: 600, color: "#a78bfa", marginTop: "0.5vh" }}>% underused</div>
          <div style={{ height: "1px", background: "rgba(59,130,246,0.15)", margin: "2.5vh 0" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Private parking slots sit empty while drivers struggle — no unified booking exists</div>
        </div>
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-[4vh] right-[6vw]">
        <span style={{ fontSize: "1.3vw", color: "#475569", fontFamily: "var(--font-body-family)" }}>ParkEase — Smart Parking Marketplace</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, transparent)" }} />
    </div>
  );
}
