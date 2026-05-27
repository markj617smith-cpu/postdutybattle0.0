// ══ DESIGN TOKENS & GLOBAL CSS ══
// Mobile-first. Dark military. Cinematic. Lived-in.

(() => {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap";
  document.head.appendChild(link);

  const s = document.createElement("style");
  s.textContent = `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { height: 100%; }

    body {
      background: #0d0c0a;
      color: #f0ead8;
      font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
      height: 100%;
      overscroll-behavior: none;
      -webkit-font-smoothing: antialiased;
    }

    #root { height: 100%; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 3px; height: 3px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #2e2818; border-radius: 2px; }

    /* Animations */
    @keyframes fadeUp   { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:translateY(0) } }
    @keyframes fadeIn   { from { opacity:0 } to { opacity:1 } }
    @keyframes shimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes slideUp  { from { transform:translateY(100%) } to { transform:translateY(0) } }
    @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.5} }
    @keyframes crisisGlow { 0%,100%{box-shadow:0 0 6px rgba(239,68,68,.25)} 50%{box-shadow:0 0 18px rgba(239,68,68,.6)} }
    @keyframes ripple   { 0%{transform:scale(0);opacity:.4} 100%{transform:scale(3);opacity:0} }

    /* Utility classes */
    .fade-up  { animation: fadeUp  .25s ease both; }
    .fade-in  { animation: fadeIn  .2s  ease both; }
    .slide-up { animation: slideUp .3s  cubic-bezier(.16,1,.3,1) both; }

    .gold-shimmer {
      background: linear-gradient(90deg, #D4A017 0%, #F5D060 40%, #D4A017 60%, #7a5c10 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 3s linear infinite;
    }

    /* Interactive states */
    .tap:active { opacity: .7; transform: scale(.97); transition: all .08s; }
    .ch:hover   { border-color: #4a3c1a !important; background: #1e1b17 !important; }
    .ch:active  { opacity: .85; }

    /* Nav + buttons */
    .nav-link { transition: all .12s; }
    .nav-link:hover  { background: rgba(212,160,23,.07) !important; color: #D4A017 !important; }
    .nav-link.active { background: rgba(212,160,23,.10) !important; color: #D4A017 !important; }

    .btn-gold:hover  { filter: brightness(1.15); box-shadow: 0 0 18px rgba(212,160,23,.3) !important; }
    .btn-outline:hover { background: rgba(212,160,23,.08) !important; }

    .post-action { transition: color .12s; }
    .post-action:hover { color: #D4A017 !important; }

    .tab-btn { transition: color .12s, border-color .12s; }
    .tab-btn.active { color: #D4A017 !important; border-bottom-color: #D4A017 !important; }
    .tab-btn:hover  { color: #D4A017 !important; }

    .crisis-bar { animation: crisisGlow 2.5s ease-in-out infinite; }

    /* Bottom nav */
    .bnav-item { transition: color .12s; }
    .bnav-item.active { color: #D4A017 !important; }
    .bnav-item:active { transform: scale(.9); }

    /* Story ring */
    .story-ring:hover { border-color: #D4A017 !important; }

    /* Inputs */
    input:focus, textarea:focus, select:focus {
      border-color: #4a3c1a !important;
      outline: none;
    }
    input[type=range] { accent-color: #D4A017; }

    /* Safe area for notched phones */
    .safe-bottom { padding-bottom: env(safe-area-inset-bottom, 0px); }

    /* Desktop sidebar shows, bottom nav hides */
    .desktop-only { display: none; }
    .mobile-only  { display: flex; }

    @media (min-width: 768px) {
      .desktop-only { display: flex; }
      .mobile-only  { display: none !important; }
    }
  `;
  document.head.appendChild(s);
})();

// ── TOKENS ────────────────────────────────────────────────────
export const G = {
  bg:      "#0d0c0a",
  surface: "#131210",
  card:    "#191714",
  border:  "#242018",
  bg2:     "#2e2818",
  bhov:    "#4a3c1a",
  gold:    "#D4A017",
  goldLt:  "#F0B820",
  goldDim: "#7a5c10",
  gf:      "rgba(212,160,23,.07)",
  gb:      "rgba(212,160,23,.22)",
  text:    "#f0ead8",
  sub:     "#8a7e62",
  muted:   "#4a4535",
  green:   "#4a7c3f",
  gbr:     "#5cad52",
  red:     "#c0392b",
  army:    "#4a7c3f",
  navy:    "#1a3a6e",
  marines: "#8b0000",
  af:      "#1c4f8a",
  coast:   "#c85a00",
  space:   "#2d2b5e",
};

export const Fd = "'Oswald', Impact, 'Arial Narrow', sans-serif";
export const Fb = "'Barlow', 'Helvetica Neue', Arial, sans-serif";

export const BC = {
  Army: G.army, Navy: G.navy, Marines: G.marines,
  "Air Force": G.af, "Coast Guard": G.coast, "Space Force": G.space,
};
export const BRANCHES = Object.keys(BC);
const AVC = [G.army, G.navy, G.marines, G.af, G.coast, G.space, "#6b4f12"];
export const avc = i => AVC[i % AVC.length];

// ── SHARED BUTTON STYLES ──────────────────────────────────────
export const B = {
  gold: {
    background: `linear-gradient(135deg, ${G.gold}, #7a5010)`,
    color: "#080806", border: "none", borderRadius: 4,
    padding: "10px 20px", fontWeight: 700, fontSize: 13,
    cursor: "pointer", fontFamily: Fd, letterSpacing: 1,
    textTransform: "uppercase", minHeight: 44,
  },
  outline: {
    background: "transparent", color: G.gold,
    border: `1px solid ${G.gb}`, borderRadius: 4,
    padding: "9px 18px", fontSize: 13,
    cursor: "pointer", fontFamily: Fd, letterSpacing: 1,
    textTransform: "uppercase", minHeight: 44,
  },
  ghost: {
    background: "transparent", color: G.sub,
    border: `1px solid ${G.border}`, borderRadius: 4,
    padding: "9px 18px", fontSize: 13,
    cursor: "pointer", fontFamily: Fd, letterSpacing: 1,
    textTransform: "uppercase", minHeight: 44,
  },
  red: {
    background: `linear-gradient(135deg, ${G.red}, #7a0a0a)`,
    color: "#fff", border: "none", borderRadius: 4,
    padding: "10px 20px", fontWeight: 700, fontSize: 13,
    cursor: "pointer", fontFamily: Fd, letterSpacing: 1,
    textTransform: "uppercase", minHeight: 44,
  },
};

// ── SHARED INPUT STYLES ───────────────────────────────────────
// minHeight 44px — thumb-safe tap target
export const inp = {
  width: "100%", background: "#0d0b09",
  border: `1px solid ${G.border}`, borderRadius: 4,
  color: G.text, padding: "12px 14px", fontSize: 15,
  fontFamily: Fb, minHeight: 44,
};
export const sel = {
  width: "100%", background: "#0d0b09",
  border: `1px solid ${G.border}`, borderRadius: 4,
  color: G.text, padding: "12px 14px", fontSize: 15,
  fontFamily: Fb, minHeight: 44,
};

// ── SHARED CARD / TAG / BADGE ─────────────────────────────────
export const C = {
  background: G.card, border: `1px solid ${G.bg2}`,
  borderRadius: 6, padding: 16, marginBottom: 12,
};
export const TG = {
  display: "inline-block", background: G.gf, color: G.goldDim,
  border: "1px solid rgba(212,160,23,.14)", borderRadius: 3,
  padding: "3px 9px", fontSize: 11, marginRight: 6, marginBottom: 4,
  fontFamily: Fd, letterSpacing: .5,
};
export const VB = {
  fontSize: 10, background: "rgba(74,124,63,.14)", color: "#5cad52",
  border: "1px solid rgba(74,124,63,.28)", borderRadius: 3,
  padding: "2px 7px", fontWeight: 700, fontFamily: Fd, letterSpacing: .5,
};
export const DIV = { borderTop: `1px solid ${G.border}`, margin: "10px 0" };
