// ══ ProfilePage ══

import { G, Fd, avc, B, C, TG, VB } from "../styles/tokens";
import { Av } from "../components/Primitives";

export default function ProfilePage(){
  const skills=["Mechanic","Small Engine","Construction","Welding","Driving","Problem Solver","Leadership","Logistics"];
  return(
    <div className="fade-up">
      <div style={{height:155,background:"linear-gradient(135deg,#1a1200,#2a1600,#0a0500)",
        position:"relative",display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:48,borderBottom:`1px solid ${G.bg2}`}}>
        🌅
        <button className="btn-gold" style={{...B.gold,position:"absolute",top:12,right:12,padding:"6px 14px",fontSize:11}}>Edit Profile</button>
      </div>
      <div style={{padding:"0 16px 14px",borderBottom:`1px solid ${G.bg2}`}}>
        <div style={{display:"flex",alignItems:"flex-end",gap:14,marginTop:-28,marginBottom:10}}>
          <div style={{width:66,height:66,borderRadius:"50%",background:avc(0),
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:26,fontWeight:700,fontFamily:Fd,color:"#fff",
            border:`3px solid ${G.bg}`,flexShrink:0}}>G</div>
          <div style={{paddingBottom:4}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{fontSize:20,fontWeight:700,fontFamily:Fd,letterSpacing:1}}>Grunt 03</div>
              <span style={VB}>✓ VET</span>
            </div>
            <div style={{fontSize:12,color:G.sub}}>@grunt03</div>
          </div>
        </div>
        <div style={{fontSize:12,color:G.sub,marginBottom:4}}>US Army · 11B Infantry · OIF 03-04</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:8}}>📍 Dorchester, MA</div>
        <div style={{fontSize:13,color:"#ccc4a8",marginBottom:12,lineHeight:1.65,fontStyle:"italic"}}>
          "Husband. Father. Veteran. Never above you, never below you, always beside you."
        </div>
        <div style={{display:"flex",gap:22}}>
          {[["341","Posts"],["892","Connections"],["612","Following"]].map(([n,l])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontSize:17,fontWeight:700,fontFamily:Fd,color:G.gold}}>{n}</div>
              <div style={{fontSize:10,color:G.sub,letterSpacing:.5,fontFamily:Fd}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{padding:"13px 16px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:8}}>SKILLS</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {skills.map(s=><span key={s} style={TG}>{s}</span>)}
          <button className="btn-outline" style={{...B.outline,padding:"2px 10px",fontSize:11}}>+ Add</button>
        </div>
      </div>
      <div style={{padding:"13px 16px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:8}}>ABOUT ME</div>
        <div style={{fontSize:13,color:"#ccc4a8",lineHeight:1.7}}>Husband. Father. Veteran. Just trying to help where I can and live right. If I got your six, I got your six.</div>
      </div>
      <div style={{padding:"13px 16px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd}}>MEMORY WALL</div>
          <span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd}}>+ Add</span>
        </div>
        <div style={{...C,background:"rgba(212,160,23,.04)",border:`1px solid ${G.gb}`,textAlign:"center",padding:20}}>
          <div style={{fontSize:13,color:G.sub}}>Honor those who came before. Add a memory or dedicate a post.</div>
        </div>
      </div>
      <div style={{padding:"13px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd}}>TOP SQUAD (5)</div>
          <span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd}}>View All</span>
        </div>
        <div style={{display:"flex",gap:12}}>
          {["DocSinister","Viper6","Hawk22","Redleg","MedEvac"].map((n,i)=>(
            <div key={n} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <Av letter={n[0]} ci={i} size={44} round/>
              <span style={{fontSize:10,color:G.sub}}>{n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

