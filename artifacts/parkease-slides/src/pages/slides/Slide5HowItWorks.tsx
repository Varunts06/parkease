export default function Slide5HowItWorks() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #0d1b2a 0%, #0f2744 60%, #0d1b2a 100%)", fontFamily: "var(--font-display-family)" }}>
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)", backgroundSize: "6vw 6vw" }} />
      <div className="absolute top-0 left-0 right-0 h-[0.4vh]" style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)" }} />
      <div className="absolute left-0 top-0 bottom-0 w-[0.3vw]" style={{ background: "linear-gradient(180deg, #3b82f6 0%, transparent 100%)" }} />

      {/* Header */}
      <div className="absolute top-[7vh] left-[6vw]">
        <div style={{ fontSize: "1.2vw", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-body-family)", marginBottom: "1.5vh" }}>How It Works</div>
        <h2 style={{ fontSize: "5vw", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.05, letterSpacing: "-0.03em" }}>Three Steps to Park</h2>
        <div style={{ width: "8vw", height: "0.4vh", background: "#3b82f6", marginTop: "2.5vh" }} />
      </div>

      {/* Steps — horizontal flow */}
      <div className="absolute left-[6vw] right-[6vw]" style={{ top: "30vh", display: "flex", alignItems: "flex-start", gap: "0" }}>
        {/* Step 1 */}
        <div style={{ flex: 1, padding: "4vh 3vw 4vh 0" }}>
          <div style={{ width: "7vw", height: "7vw", borderRadius: "50%", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "3vh" }}>
            <span style={{ fontSize: "3.5vw", fontWeight: 800, color: "white" }}>1</span>
          </div>
          <div style={{ fontSize: "2.5vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1.5vh", lineHeight: 1.2 }}>Search & Discover</div>
          <div style={{ height: "0.35vh", width: "4vw", background: "#3b82f6", marginBottom: "2vh" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", lineHeight: 1.6, fontFamily: "var(--font-body-family)" }}>
            Enter your destination or area. Filter by vehicle type, price range, and distance. View real-time slot availability across Bangalore.
          </div>
          <div style={{ marginTop: "3vh", padding: "2vh 2vw", background: "rgba(59,130,246,0.08)", borderRadius: "1vw", border: "1px solid rgba(59,130,246,0.2)" }}>
            <div style={{ fontSize: "1.4vw", color: "#60a5fa", fontFamily: "var(--font-body-family)", fontWeight: 500 }}>AI picks the best slot for your vehicle type automatically</div>
          </div>
        </div>

        {/* Arrow */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "3.5vh", width: "5vw", flexShrink: 0 }}>
          <svg width="3vw" height="3vw" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Step 2 */}
        <div style={{ flex: 1, padding: "4vh 3vw" }}>
          <div style={{ width: "7vw", height: "7vw", borderRadius: "50%", background: "linear-gradient(135deg, #a78bfa, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "3vh" }}>
            <span style={{ fontSize: "3.5vw", fontWeight: 800, color: "white" }}>2</span>
          </div>
          <div style={{ fontSize: "2.5vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1.5vh", lineHeight: 1.2 }}>Book & Pay</div>
          <div style={{ height: "0.35vh", width: "4vw", background: "#a78bfa", marginBottom: "2vh" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", lineHeight: 1.6, fontFamily: "var(--font-body-family)" }}>
            Select your preferred slot, choose entry and exit time, pick a registered vehicle, and confirm your reservation instantly.
          </div>
          <div style={{ marginTop: "3vh", padding: "2vh 2vw", background: "rgba(167,139,250,0.08)", borderRadius: "1vw", border: "1px solid rgba(167,139,250,0.2)" }}>
            <div style={{ fontSize: "1.4vw", color: "#a78bfa", fontFamily: "var(--font-body-family)", fontWeight: 500 }}>Membership plans offer up to 30% savings on hourly rates</div>
          </div>
        </div>

        {/* Arrow */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "3.5vh", width: "5vw", flexShrink: 0 }}>
          <svg width="3vw" height="3vw" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Step 3 */}
        <div style={{ flex: 1, padding: "4vh 0 4vh 3vw" }}>
          <div style={{ width: "7vw", height: "7vw", borderRadius: "50%", background: "linear-gradient(135deg, #4ade80, #16a34a)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "3vh" }}>
            <span style={{ fontSize: "3.5vw", fontWeight: 800, color: "white" }}>3</span>
          </div>
          <div style={{ fontSize: "2.5vw", fontWeight: 700, color: "#f1f5f9", marginBottom: "1.5vh", lineHeight: 1.2 }}>Park & Earn</div>
          <div style={{ height: "0.35vh", width: "4vw", background: "#4ade80", marginBottom: "2vh" }} />
          <div style={{ fontSize: "1.8vw", color: "#94a3b8", lineHeight: 1.6, fontFamily: "var(--font-body-family)" }}>
            Arrive at your reserved slot, park stress-free. Earn loyalty points on every booking — redeem them for future discounts.
          </div>
          <div style={{ marginTop: "3vh", padding: "2vh 2vw", background: "rgba(74,222,128,0.08)", borderRadius: "1vw", border: "1px solid rgba(74,222,128,0.2)" }}>
            <div style={{ fontSize: "1.4vw", color: "#4ade80", fontFamily: "var(--font-body-family)", fontWeight: 500 }}>Rate the location to help other drivers find the best spots</div>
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
