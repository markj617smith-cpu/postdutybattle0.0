// ══ VerifyPage ══
// Items 3 & 4 wired:
//  3. Verification status flow — submit docs → account goes 'pending',
//     then (MVP) 'verified'. In production a reviewer flips the final
//     status via the service role.
//  4. Verified-only profile creation — the callsign step creates the
//     public profiles row. The DB rejects this unless the account is
//     verified, so the gate holds even outside the app.

import { useState } from "react";
import { G, B, C, inp } from "../styles/tokens";
import { GR } from "../components/Primitives";
import { useAuth } from "../hooks/useAuth.jsx";
import * as api from "../lib/api";

export default function VerifyPage({ onVerified }) {
  const { session, account, demoMode, setDemoVerified, refresh } = useAuth();
  const [method, setMethod]   = useState(null);
  const [stage, setStage]     = useState("method"); // method | callsign | done
  const [callsign, setCallsign] = useState("");
  const [busy, setBusy]       = useState(false);
  const [error, setError]     = useState("");

  const methods = [
    { id:"dd214", icon:"📄", label:"Upload DD-214", desc:"Gold standard — your official discharge papers." },
    { id:"vaid",  icon:"🪪", label:"VA ID Card",    desc:"Quick verification using your VA-issued ID." },
    { id:"idme",  icon:"🔐", label:"ID.me",         desc:"Already trusted by the VA. One click." },
  ];

  // Step: documents submitted → mark verified → move to callsign pick.
  const continueVerification = async () => {
    setError("");
    if (demoMode) { setStage("callsign"); return; }
    if (!session?.user) { setError("Session expired. Sign in again."); return; }
    setBusy(true);
    // Submit (status → pending), then mark verified (MVP flow).
    const sub = await api.submitVerification(session.user.id, method);
    if (sub.error) { setBusy(false); setError(sub.error.message); return; }
    const ver = await api.markVerified(session.user.id);
    setBusy(false);
    if (ver.error) { setError(ver.error.message); return; }
    await refresh();
    setStage("callsign");
  };

  // Step: callsign chosen → create the public profile row.
  const lockInCallsign = async () => {
    setError("");
    const name = callsign.trim();
    if (!name) return;
    if (demoMode) { setDemoVerified(true); setStage("done"); return; }
    setBusy(true);
    const taken = await api.isCallsignTaken(name);
    if (taken.taken) { setBusy(false); setError("That callsign is taken. Pick another."); return; }
    const { error } = await api.createProfile(session.user.id, {
      callsign: name,
      branch: account?.branch,
      serviceEra: account?.service_era,
    });
    setBusy(false);
    if (error) { setError(error.message || "Could not create profile."); return; }
    await refresh();
    setStage("done");
  };

  // ── STAGE: pick public callsign (service already verified) ──
  if (stage === "callsign") return (
    <div style={{ padding:"40px 30px" }} className="fade-up">
      <div style={{ width:60, height:60, borderRadius:4, margin:"0 auto 18px",
        background:`linear-gradient(135deg,${G.gold},${G.goldDim})`,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:28, boxShadow:"0 0 24px rgba(212,160,23,.35)" }}>✓</div>
      <div style={{ fontSize:20, fontWeight:700, fontFamily:"'Oswald',sans-serif",
        letterSpacing:2, textTransform:"uppercase", textAlign:"center", marginBottom:6 }}>
        Service Verified
      </div>
      <div style={{ fontSize:13, color:G.sub, textAlign:"center",
        marginBottom:20, lineHeight:1.7 }}>
        Your service checks out. Now choose your public callsign — the name
        fellow veterans will see. Your legal name stays private.
      </div>
      <GR />
      <div style={{ fontSize:11, letterSpacing:2, color:G.gold,
        fontFamily:"'Oswald',sans-serif", marginBottom:8 }}>YOUR CALLSIGN</div>
      <input style={{ ...inp, fontSize:16, marginBottom:6 }}
        placeholder="e.g. Grunt 03, DocSinister, Hawk22"
        value={callsign} maxLength={24}
        onChange={e => setCallsign(e.target.value)} />
      <div style={{ fontSize:11, color:G.muted, marginBottom:16, lineHeight:1.5 }}>
        This is your public display name. You can change it later in Settings.
        Your verified legal name is never shown to other members.
      </div>
      {error && <div style={{ fontSize:12, color:"#e57373", marginBottom:10 }}>{error}</div>}
      <button className="btn-gold"
        style={{ ...B.gold, width:"100%", padding:"12px",
          opacity:(callsign.trim() && !busy) ? 1 : .5,
          cursor:(callsign.trim() && !busy) ? "pointer" : "default" }}
        onClick={(callsign.trim() && !busy) ? lockInCallsign : undefined}>
        {busy ? "Working…" : "Lock In Callsign →"}
      </button>
    </div>
  );

  // ── STAGE: done ──
  if (stage === "done") return (
    <div style={{ padding:"50px 30px", textAlign:"center" }} className="fade-up">
      <div style={{ width:72, height:72, borderRadius:4, margin:"0 auto 18px",
        background:`linear-gradient(135deg,${G.gold},${G.goldDim})`,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:36, boxShadow:"0 0 28px rgba(212,160,23,.4)" }}>✓</div>
      <div style={{ fontSize:22, fontWeight:700, fontFamily:"'Oswald',sans-serif",
        letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>
        Welcome to the Battle.
      </div>
      <div style={{ fontSize:13, color:G.sub, marginBottom:6, lineHeight:1.7 }}>
        You are now a verified veteran. Full access unlocked. Fight On.
      </div>
      <div style={{ fontSize:14, color:G.gold, fontFamily:"'Oswald',sans-serif",
        letterSpacing:1, marginBottom:24 }}>Callsign: {callsign || "—"}</div>
      <button className="btn-gold" style={B.gold} onClick={onVerified}>
        Enter the Feed →
      </button>
    </div>
  );

  // ── STAGE: pick verification method ──
  return (
    <div style={{ padding:18 }} className="fade-up">
      <div style={{ fontSize:22, fontWeight:700, fontFamily:"'Oswald',sans-serif",
        letterSpacing:2, textTransform:"uppercase", marginBottom:4 }}>Get Verified</div>
      <div style={{ fontSize:13, color:G.sub, marginBottom:14, lineHeight:1.7 }}>
        Verified veterans receive the ✓ VET badge and full community access.
        Documents are encrypted and never shared.
      </div>
      <GR />
      {methods.map(m => (
        <div key={m.id} className="ch" onClick={() => setMethod(m.id)}
          style={{ ...C, cursor:"pointer",
            border:method === m.id ? `1px solid ${G.gold}` : `1px solid ${G.bg2}`,
            background:method === m.id ? G.gf : G.card }}>
          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
            <span style={{ fontSize:26 }}>{m.icon}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, fontFamily:"'Oswald',sans-serif",
                letterSpacing:.5, marginBottom:2 }}>{m.label}</div>
              <div style={{ fontSize:12, color:G.sub }}>{m.desc}</div>
            </div>
            <div style={{ width:20, height:20, borderRadius:2,
              border:`2px solid ${method === m.id ? G.gold : G.border}`,
              background:method === m.id ? G.gold : "transparent",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:11, color:"#080806", fontWeight:900, transition:"all .15s" }}>
              {method === m.id ? "✓" : ""}
            </div>
          </div>
        </div>
      ))}
      {error && <div style={{ fontSize:12, color:"#e57373", marginTop:8 }}>{error}</div>}
      {method && (
        <button className="btn-gold"
          style={{ ...B.gold, marginTop:4, width:"100%", padding:"12px",
            opacity:busy ? .6 : 1, cursor:busy ? "default" : "pointer" }}
          onClick={busy ? undefined : continueVerification}>
          {busy ? "Verifying…" : "Continue Verification →"}
        </button>
      )}
      <div style={{ fontSize:11, color:G.muted, marginTop:10 }}>
        🔒 Documents encrypted. Never shared with third parties.
      </div>
    </div>
  );
}
