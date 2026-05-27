// ══ SHARED PRIMITIVE COMPONENTS ══
// Avatar, gold rule, progress ring, crisis bar, verify gate.

import { G, Fd, avc, B } from "../styles/tokens";

export function Av({letter,ci,size=40,round=false}){
  return(
    <div style={{width:size,height:size,borderRadius:round?"50%":4,
      background:ci===-1?`linear-gradient(135deg,${G.gold},#4a2800)`:avc(ci),
      display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:size*.38,fontWeight:700,color:"#fff",fontFamily:Fd,
      letterSpacing:.5,flexShrink:0,border:"1px solid rgba(212,160,23,.14)"}}>
      {ci===-1?<span style={{color:"#080806",fontSize:size*.5}}>+</span>:letter}
    </div>
  );
}

export function GR(){
  return(
    <div style={{display:"flex",alignItems:"center",gap:8,margin:"4px 0 14px"}}>
      <div style={{flex:1,height:1,background:`linear-gradient(90deg,transparent,${G.bg2})`}}/>
      <span style={{color:G.goldDim,fontSize:10}}>✦</span>
      <div style={{flex:1,height:1,background:`linear-gradient(90deg,${G.bg2},transparent)`}}/>
    </div>
  );
}

export function Ring({pct,size=52,color=G.gold}){
  const r=20,circ=2*Math.PI*r,dash=circ*(1-pct/100);
  return(
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={G.border} strokeWidth={3}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={3}
        strokeDasharray={circ} strokeDashoffset={dash} strokeLinecap="round"
        style={{transform:"rotate(-90deg)",transformOrigin:`${size/2}px ${size/2}px`,transition:"stroke-dashoffset .6s"}}/>
      <text x={size/2} y={size/2+1} textAnchor="middle" dominantBaseline="middle"
        fill={color} fontSize={10} fontFamily={Fd} fontWeight={700}>{pct}%</text>
    </svg>
  );
}

export function Crisis({compact=false}){
  return(
    <div className="crisis-bar" style={{background:"#180808",border:"1px solid #7f1d1d",borderRadius:4,
      padding:compact?"8px 12px":"10px 14px",display:"flex",alignItems:"center",gap:10,
      marginBottom:compact?0:12}}>
      <span style={{fontSize:compact?16:20}}>🆘</span>
      <div>
        <div style={{color:"#fca5a5",fontSize:compact?13:17,fontWeight:900,fontFamily:Fd,letterSpacing:1}}>988 · Press 1</div>
        <div style={{color:"#fca5a5",fontSize:compact?10:11,opacity:.8,fontFamily:Fd,letterSpacing:.5}}>Veterans Crisis Line · 24/7 · Free · Confidential</div>
      </div>
    </div>
  );
}

export function VGate({reason,onGoVerify}){
  return(
    <div style={{padding:"50px 28px",textAlign:"center"}} className="fade-up">
      <div style={{width:64,height:64,borderRadius:4,margin:"0 auto 18px",
        background:`linear-gradient(135deg,${G.goldDim},#1a1200)`,
        display:"flex",alignItems:"center",justifyContent:"center",
        border:`1px solid ${G.bg2}`,fontSize:28}}>🔒</div>
      <div style={{fontSize:20,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Verified Veterans Only</div>
      <div style={{fontSize:13,color:G.sub,maxWidth:320,margin:"0 auto 24px",lineHeight:1.7}}>
        {reason||"This section is for verified veterans."} Verify your service to unlock full access.
      </div>
      <button className="btn-gold" style={B.gold} onClick={onGoVerify}>✦ Verify My Service →</button>
    </div>
  );
}
