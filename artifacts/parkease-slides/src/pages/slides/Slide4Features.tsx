export default function Slide4Features() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0f2744 60%, #0d1b2a 100%)", fontFamily: "var(--font-display-family)" }}>
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)", backgroundSize: "6vw 6vw" }} />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)" }} />
      <div className="absolute left-0 top-0 bottom-0 w-[0.3vw]" style={{ background: "linear-gradient(180deg, #3b82f6 0%, transparent 100%)" }} />

      {/* Header */}
      <div className="absolute top-[7vh] left-[6vw]">
        <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "1.5vh" }}>Platform Features</div>
        <h2 style={{ fontSize: "5vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.05, letterSpacing: "-0.03em" }}>Built for Every User</h2>
        <div style={{ width: "8vw", height: "0.4vh", background: "#3b82f6", marginTop: "2.5vh" }} />
      </div>

      {/* 6-cell feature grid */}
      <div className="absolute left-[6vw] right-[6vw]" style={{ top: "28vh", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "1fr 1fr", gap: "2vh 2.5vw" }}>
        {/* Feature 1 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.2vw", padding: "3vh 2.5vw" }}>
          <div style={{ fontSize: "2.6vw", marginBottom: "1.5vh", color: "#60a5fa" }}>&#9632;</div>
          <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1vh" }}>Real-time Search</div>
          <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Find available slots by location, vehicle type, price, and distance — updated live</div>
        </div>

        {/* Feature 2 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.2vw", padding: "3vh 2.5vw" }}>
          <div style={{ fontSize: "2.6vw", marginBottom: "1.5vh", color: "#4ade80" }}>&#9632;</div>
          <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1vh" }}>AI Recommendations</div>
          <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Smart slot suggestions based on vehicle type, preferences, and past bookings</div>
        </div>

        {/* Feature 3 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.2vw", padding: "3vh 2.5vw" }}>
          <div style={{ fontSize: "2.6vw", marginBottom: "1.5vh", color: "#fbbf24" }}>&#9632;</div>
          <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1vh" }}>Secure Payments</div>
          <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Integrated payment tracking, membership plans, and transaction history</div>
        </div>

        {/* Feature 4 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.2vw", padding: "3vh 2.5vw" }}>
          <div style={{ fontSize: "2.6vw", marginBottom: "1.5vh", color: "#f87171" }}>&#9632;</div>
          <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1vh" }}>Loyalty & Rewards</div>
          <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Points per booking, milestone badges, and tiered membership benefits</div>
        </div>

        {/* Feature 5 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.2vw", padding: "3vh 2.5vw" }}>
          <div style={{ fontSize: "2.6vw", marginBottom: "1.5vh", color: "#a78bfa" }}>&#9632;</div>
          <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1vh" }}>Multi-vehicle Support</div>
          <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Bike, car, EV, VIP, and accessible slots — register multiple vehicles per account</div>
        </div>

        {/* Feature 6 */}
        <div style={{ background: "linear-gradient(145deg, #152236, #1a2d4a)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "1.2vw", padding: "3vh 2.5vw" }}>
          <div style={{ fontSize: "2.6vw", marginBottom: "1.5vh", color: "#34d399" }}>&#9632;</div>
          <div style={{ fontSize: "1.9vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1vh" }}>Provider Analytics</div>
          <div style={{ fontSize: "1.5vw", color: "#94a3b8", lineHeight: 1.5, fontFamily: "var(--font-body-family)" }}>Occupancy rates, revenue trends, peak hours, and location performance reports</div>
        </div>
      </div>

      <div className="absolute bottom-[4vh] right-[6vw]">
        <span style={{ fontSize: "1.3vw", color: "#475569", fontFamily: "var(--font-body-family)" }}>ParkEase — Smart Parking Marketplace</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, transparent)" }} />
    </div>
  );
}
