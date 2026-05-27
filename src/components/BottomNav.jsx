// ══ BOTTOM NAV ══
// Mobile primary navigation. 5 main tabs + overflow.
// minHeight 56px + safe area inset — thumb-safe for all phone sizes.

import { G, Fd } from "../styles/tokens";

const TABS = [
  { id:"feed",      label:"Home",      icon:"⌂"  },
  { id:"motorpool", label:"Motorpool", icon:"🔧" },
  { id:"smokePit",  label:"Pit",       icon:"💨" },
  { id:"messages",  label:"Messages",  icon:"✉",  badge:3 },
  { id:"profile",   label:"Profile",   icon:"👤" },
];

export default function BottomNav({ page, setPage, verified }) {
  return (
    <nav style={{
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 300,
      background: G.surface,
      borderTop: `1px solid ${G.bg2}`,
      display: "flex",
      alignItems: "stretch",
      paddingBottom: "env(safe-area-inset-bottom, 0px)",
      boxShadow: "0 -4px 24px rgba(0,0,0,.6)",
    }}>
      {TABS.map(tab => {
        const active = page === tab.id;
        const locked = !verified && ["smokePit","messages","motorpool"].includes(tab.id);
        return (
          <button
            key={tab.id}
            className={`bnav-item${active ? " active" : ""}`}
            onClick={() => setPage(tab.id)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
              padding: "10px 4px",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: active ? G.gold : G.sub,
              minHeight: 56,
              position: "relative",
              opacity: locked ? .4 : 1,
            }}>
            {/* Active indicator */}
            {active && (
              <div style={{
                position: "absolute",
                top: 0, left: "20%", right: "20%",
                height: 2,
                background: G.gold,
                borderRadius: "0 0 2px 2px",
              }}/>
            )}
            {/* Notification badge */}
            {tab.badge && !locked && (
              <div style={{
                position: "absolute",
                top: 8, right: "calc(50% - 14px)",
                background: G.red, color: "#fff",
                borderRadius: "50%", width: 16, height: 16,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, fontWeight: 700, lineHeight: 1,
              }}>{tab.badge}</div>
            )}
            <span style={{ fontSize: 20, lineHeight: 1 }}>{tab.icon}</span>
            <span style={{
              fontSize: 10, fontFamily: Fd, letterSpacing: .5,
              textTransform: "uppercase", fontWeight: active ? 700 : 400,
            }}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
