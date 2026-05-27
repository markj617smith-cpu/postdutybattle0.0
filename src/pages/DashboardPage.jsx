// ══ DashboardPage ══

import { useState } from "react";
import { G, Fd, B, inp, C } from "../styles/tokens";
import { GR, VGate } from "../components/Primitives";

export default function DashboardPage({verified,onGoVerify}){
  if(!verified) return <VGate reason="Dashboard is for verified veterans." onGoVerify={onGoVerify}/>;
  const [vics,setVics]=useState(["Got out of bed","Made a call I'd been avoiding"]);
  const [nv,setNv]=useState("");
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Dashboard</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Your personal ops center.</div>
      <GR/>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>TODAY AT A GLANCE</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {[["80%","VA Claim","Evidence phase"],["May 22","Appt.","VA Boston"],["63°F","Weather","Boston, MA"]].map(([v,l,s])=>(
            <div key={l} style={{background:G.surface,border:`1px solid ${G.border}`,borderRadius:3,padding:"10px 8px",textAlign:"center"}}>
              <div style={{fontSize:16,fontWeight:700,fontFamily:Fd,color:G.gold,marginBottom:1}}>{v}</div>
              <div style={{fontSize:11,fontFamily:Fd,letterSpacing:.5}}>{l}</div>
              <div style={{fontSize:10,color:G.muted}}>{s}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>CLAIM TRACKER</div>
        <div style={{fontSize:15,fontWeight:700,fontFamily:Fd,marginBottom:4}}>Disability Rating Appeal</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:10}}>Currently: 60% · Evidence phase · Submitted Jan 14</div>
        {["Filed","In Review","Evidence Requested","Decision Pending","Approved"].map((s,i)=>(
          <div key={s} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
            <div style={{width:20,height:20,borderRadius:"50%",
              background:i<=2?G.gold:G.border,display:"flex",alignItems:"center",
              justifyContent:"center",fontSize:10,color:i<=2?"#080806":"transparent",fontWeight:900,flexShrink:0}}>
              {i<=2?"✓":i+1}
            </div>
            <span style={{fontSize:12,color:i<=2?G.text:G.muted,fontWeight:i===2?700:400}}>{s}</span>
            {i===2&&<span style={{fontSize:10,color:G.gold,fontFamily:Fd,letterSpacing:.5}}>← CURRENT</span>}
          </div>
        ))}
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>DOCUMENT VAULT 🔒</div>
        {["DD-214 (Discharge Papers)","VA Rating Letter","Medical Records Summary"].map(d=>(
          <div key={d} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid ${G.border}`}}>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <span style={{fontSize:16}}>📄</span><span style={{fontSize:12}}>{d}</span>
            </div>
            <span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd}}>View</span>
          </div>
        ))}
        <button className="btn-outline" style={{...B.outline,marginTop:10,width:"100%"}}>+ Upload Document</button>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>VICTORY TRACKER</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:10}}>Small wins count. Log them.</div>
        {vics.map((v,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${G.border}`}}>
            <span style={{color:G.gold,fontSize:14}}>★</span>
            <span style={{fontSize:12,color:"#ccc4a8"}}>{v}</span>
          </div>
        ))}
        <div style={{display:"flex",gap:8,marginTop:10}}>
          <input style={{...inp,flex:1}} placeholder="Log a victory..." value={nv} onChange={e=>setNv(e.target.value)}/>
          <button className="btn-gold" style={{...B.gold,padding:"8px 14px"}} onClick={()=>{if(nv.trim()){setVics(v=>[...v,nv]);setNv("");}}}>Add</button>
        </div>
      </div>
    </div>
  );
}

