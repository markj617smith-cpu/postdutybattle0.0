// ══ RPanel ══

import { G, Fd, BC, BRANCHES, B, C } from "../styles/tokens";
import { GROUPS_DATA, EVENTS_DATA } from "../data/constants";
import { Crisis } from "../components/Primitives";

export default function RPanel({setPage,verified,onGoVerify}){
  return(
    <div style={{width:282,padding:14,flexShrink:0,position:"sticky",top:0,height:"100vh",overflowY:"auto"}}>
      <Crisis/>
      {!verified&&(
        <div style={{...C,background:G.gf,border:`1px solid ${G.gb}`,marginBottom:12}}>
          <div style={{fontSize:11,fontWeight:700,fontFamily:Fd,letterSpacing:1.5,color:G.gold,marginBottom:5}}>🔒 VERIFY TO UNLOCK</div>
          <div style={{fontSize:12,color:G.sub,marginBottom:10,lineHeight:1.5}}>Feed, Motorpool, Jobs, and community require verification.</div>
          <button className="btn-gold" style={{...B.gold,width:"100%"}} onClick={onGoVerify}>Get Verified →</button>
        </div>
      )}
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>MISSION CONTROL</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:10}}>
          {[["80%","VA Claim","Evidence"],["May 22","Appt.","VA Boston"],["63°","Weather","Boston"]].map(([v,l,s])=>(
            <div key={l} style={{background:G.surface,border:`1px solid ${G.border}`,borderRadius:3,padding:"8px 6px",textAlign:"center"}}>
              <div style={{fontSize:14,fontWeight:700,fontFamily:Fd,color:G.gold,marginBottom:1}}>{v}</div>
              <div style={{fontSize:10,fontFamily:Fd,letterSpacing:.5}}>{l}</div>
              <div style={{fontSize:9,color:G.muted}}>{s}</div>
            </div>
          ))}
        </div>
        <div style={{fontSize:10,letterSpacing:1.5,color:G.muted,fontFamily:Fd,marginBottom:6}}>UPCOMING EVENTS</div>
        {EVENTS_DATA.slice(0,2).map(e=>(
          <div key={e.id} style={{display:"flex",gap:8,alignItems:"center",padding:"5px 0",borderBottom:`1px solid ${G.border}`}}>
            <span style={{fontSize:14}}>📅</span>
            <div style={{flex:1}}>
              <div style={{fontSize:11,fontWeight:700,fontFamily:Fd}}>{e.title}</div>
              <div style={{fontSize:10,color:G.muted}}>{e.date}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="ch" style={{...C,background:"rgba(74,124,63,.08)",cursor:"pointer"}} onClick={()=>setPage("motorpool")}>
        <div style={{fontSize:11,letterSpacing:2,color:"#5cad52",fontFamily:Fd,marginBottom:5}}>🔧 MOTORPOOL</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:5}}>Vet-to-vet. No BS.</div>
        <div style={{fontSize:17,fontWeight:700,fontFamily:Fd,color:G.gold}}>1,993 active listings</div>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>✦ SUGGESTED GROUPS</div>
        {GROUPS_DATA.slice(0,3).map(g=>(
          <div key={g.name} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <div style={{display:"flex",alignItems:"center",gap:7}}>
              <span style={{fontSize:13}}>{g.icon}</span>
              <span style={{fontSize:12,color:G.sub}}>{g.name}</span>
            </div>
            <span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd,fontWeight:700}} onClick={()=>setPage("groups")}>Join</span>
          </div>
        ))}
      </div>
      <div style={{fontSize:10,color:G.muted,lineHeight:1.8,fontFamily:Fd,letterSpacing:.5}}>
        <div style={{color:G.goldDim,marginBottom:1}}>POST DUTY · POSTDUTYBATTLE.COM</div>
        <div>Built for veterans, by veterans. © 2026</div>
        <div style={{marginTop:5,display:"flex",flexWrap:"wrap",gap:"2px 8px"}}>
          {BRANCHES.map(b=><span key={b} style={{color:BC[b],fontSize:9}}>{b}</span>)}
        </div>
      </div>
    </div>
  );
}

