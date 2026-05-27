// ══ TOP BAR ══
// Minimal. Just the logo, one action, notifications.
// On mobile: stays out of the way. On desktop: shows verify button.

import { G, Fd, Fb, B, VB } from "../styles/tokens";

export default function TopBar({ verified, demoMode, onVerify, onNotifs }) {
  return (
    <header style={{
      position: "sticky",
      top: 0,
      zIndex: 200,
      height: 52,
      background: G.surface,
      borderBottom: `1px solid ${G.bg2}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 16px",
      boxShadow: "0 2px 20px rgba(0,0,0,.5)",
    }}>
      {/* Logo */}
      <div style={{ display:"flex", alignItems:"center", gap:9 }}>
        <div style={{
          width: 30, height: 30, borderRadius: "50%",
          background: `radial-gradient(circle at 35% 35%, ${G.goldLt}, ${G.goldDim} 50%, #0a0800)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, border: `2px solid ${G.gold}`, flexShrink: 0,
          boxShadow: `0 0 10px rgba(212,160,23,.25)`,
        }}>🎖️</div>
        <div>
          <div style={{
            fontSize: 16, fontWeight: 700, fontFamily: Fd,
            letterSpacing: 2, textTransform: "uppercase", lineHeight: 1.1,
          }}>
            <span className="gold-shimmer">Post Duty</span>
          </div>
          {demoMode && (
            <div style={{ fontSize: 8, color: G.muted, letterSpacing: 1.5,
              textTransform: "uppercase", fontFamily: Fd }}>Demo Mode</div>
          )}
        </div>
      </div>

      {/* Right actions */}
      <div style={{ display:"flex", gap:4, alignItems:"center" }}>
        {/* Notifications */}
        <button onClick={onNotifs} style={{
          background: "none", border: "none", cursor: "pointer",
          color: G.sub, fontSize: 20, padding: "8px",
          position: "relative", minHeight: 44, minWidth: 44,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          🔔
          <div style={{
            position: "absolute", top: 6, right: 6,
            background: G.red, color: "#fff", borderRadius: "50%",
            width: 14, height: 14,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 8, fontWeight: 700,
          }}>3</div>
        </button>

        {/* Verified badge or verify button */}
        {verified
          ? <span style={{ ...VB, padding: "4px 10px" }}>✓ VET</span>
          : <button className="btn-gold tap" style={{
              ...B.gold, padding: "6px 12px", fontSize: 11, minHeight: 36,
            }} onClick={onVerify}>Verify</button>
        }
      </div>
    </header>
  );
}
