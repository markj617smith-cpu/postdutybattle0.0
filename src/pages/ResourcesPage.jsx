// ══ ResourcesPage ══

import { useState } from "react";
import { G, Fd, B, inp, C } from "../styles/tokens";
import { RESOURCES_DATA } from "../data/constants";
import { GR, Crisis } from "../components/Primitives";

export default function ResourcesPage(){
  const [zip,setZip]=useState("");
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Resources</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Everything you need — no more searching alone.</div>
      <Crisis/>
      <GR/>
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        <input style={{...inp,flex:1}} placeholder="Enter ZIP for local resources..." value={zip} onChange={e=>setZip(e.target.value)}/>
        <button className="btn-gold" style={{...B.gold,padding:"8px 14px"}}>Find</button>
      </div>
      {RESOURCES_DATA.map(r=>(
        <div key={r.label} className="ch" style={{...C,display:"flex",alignItems:"center",gap:12,padding:"12px 14px"}}>
          <div style={{width:42,height:42,borderRadius:4,background:r.bg,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:20,flexShrink:0,border:`1px solid ${G.bg2}`}}>{r.icon}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:.5,marginBottom:2}}>{r.label}</div>
            <div style={{fontSize:11,color:G.sub}}>{r.desc}</div>
          </div>
          <span style={{color:G.goldDim,fontSize:18}}>›</span>
        </div>
      ))}
    </div>
  );
}

