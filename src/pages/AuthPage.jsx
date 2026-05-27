// ══ AuthPage ══
// Wired to Supabase auth (items 1–2). Real signup creates the
// auth user; the handle_new_user() DB trigger creates the private
// accounts row from legal_name + branch metadata.

import { useState } from "react";
import { G, Fd, Fb, BRANCHES, B, inp, sel, C } from "../styles/tokens";
import { useAuth } from "../hooks/useAuth.jsx";

export default function AuthPage({ mode, onDone, onSwitch, onBack }) {
  const { signUp, signIn } = useAuth();
  const [legalName, setLegalName] = useState("");
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [branch, setBranch]       = useState("");
  const [busy, setBusy]           = useState(false);
  const [error, setError]         = useState("");

  const submit = async () => {
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      return;
    }
    if (mode === "signup" && !legalName.trim()) {
      setError("Legal name is required to verify your service.");
      return;
    }
    if (mode === "signup" && !branch) {
      setError("Select your branch.");
      return;
    }
    setBusy(true);
    const fn = mode === "login" ? signIn : signUp;
    const { error } = await fn(
      mode === "login"
        ? { email, password }
        : { email, password, legalName, branch }
    );
    setBusy(false);
    if (error) { setError(error.message || "Something went wrong. Try again."); return; }
    onDone();
  };

  return (
    <div style={{ minHeight:"100vh", background:G.bg, display:"flex",
      alignItems:"center", justifyContent:"center", fontFamily:Fb }}>
      <div style={{ width:"100%", maxWidth:380, padding:20 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ width:54, height:54, borderRadius:"50%", margin:"0 auto 12px",
            background:`radial-gradient(circle at 35% 35%,${G.goldLt},${G.goldDim} 50%,#0a0800)`,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:22, border:`2px solid ${G.gold}`,
            boxShadow:"0 0 22px rgba(212,160,23,.28)" }}>🎖️</div>
          <div style={{ fontSize:20, fontWeight:700, fontFamily:Fd,
            letterSpacing:3, textTransform:"uppercase" }}>
            <span className="gold-shimmer">Post Duty</span>
          </div>
          <div style={{ fontSize:9, letterSpacing:3, color:G.muted,
            marginTop:3, textTransform:"uppercase" }}>postdutybattle.com</div>
        </div>

        <div style={C}>
          <div style={{ fontSize:13, fontWeight:700, fontFamily:Fd, letterSpacing:2,
            textTransform:"uppercase", color:G.gold, marginBottom:16 }}>
            {mode === "login" ? "Sign In to the Battle" : "Join the Battle"}
          </div>

          {mode === "signup" && (
            <>
              <input style={{ ...inp, marginBottom:4 }}
                placeholder="Legal Name (must match your DD-214 / VA ID)"
                value={legalName} onChange={e => setLegalName(e.target.value)} />
              <div style={{ fontSize:10, color:G.muted, marginBottom:10, lineHeight:1.5 }}>
                🔒 Private. Used only to verify your service — never shown
                publicly. You{"\u2019"}ll pick a public callsign after verification.
              </div>
            </>
          )}

          <input style={{ ...inp, marginBottom:10 }} type="email"
            placeholder="Email Address"
            value={email} onChange={e => setEmail(e.target.value)} />
          <input style={{ ...inp, marginBottom:10 }} type="password"
            placeholder="Password"
            value={password} onChange={e => setPassword(e.target.value)} />

          {mode === "signup" && (
            <select style={{ ...sel, marginBottom:10 }}
              value={branch} onChange={e => setBranch(e.target.value)}>
              <option value="">Select Your Branch</option>
              {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          )}

          {error && (
            <div style={{ fontSize:12, color:"#e57373", marginBottom:10,
              lineHeight:1.5 }}>{error}</div>
          )}

          <button className="btn-gold"
            style={{ ...B.gold, width:"100%", padding:"12px", fontSize:13,
              marginTop:4, opacity:busy ? .6 : 1,
              cursor:busy ? "default" : "pointer" }}
            onClick={busy ? undefined : submit}>
            {busy
              ? "Working…"
              : mode === "login" ? "Sign In" : "Create Account"}
          </button>

          <div style={{ textAlign:"center", marginTop:14, fontSize:12, color:G.sub }}>
            {mode === "login" ? "No account? " : "Already a member? "}
            <span style={{ color:G.gold, cursor:"pointer", fontWeight:700 }}
              onClick={onSwitch}>
              {mode === "login" ? "Join Free" : "Sign In"}
            </span>
          </div>
        </div>

        <div style={{ textAlign:"center", marginTop:12 }}>
          <span style={{ fontSize:12, color:G.muted, cursor:"pointer" }}
            onClick={onBack}>← Back</span>
        </div>
      </div>
    </div>
  );
}
