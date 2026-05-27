// ══ SitrepPage ══

import { useState } from "react";
import { G, Fd, C } from "../styles/tokens";
import { SITREP_OPTS } from "../data/constants";
import { GR, Crisis } from "../components/Primitives";

export default function SitrepPage(){
  const [current,setCurrent]=useState("managing");
  const [done,setDone]=useState([true,false,false]);
  const missions=["Check in today","Help one vet","Get one thing done"];
  return(
    <div style={{padding:18}} className="fade-up">
      <div style={{fontSize:24,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>SITREP</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:16,lineHeight:1.6}}>How are you doing today — honestly?</div>
      <GR/>
      <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
        {SITREP_OPTS.map(o=>(
          <div key={o.id} className="ch" onClick={()=>setCurrent(o.id)} style={{
            ...C,marginBottom:0,cursor:"pointer",
            border:current===o.id?`1px solid ${o.color}`:`1px solid ${G.bg2}`,
            background:current===o.id?`${o.color}0d`:G.card}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontSize:14,fontWeight:700,fontFamily:Fd,letterSpacing:1,color:current===o.id?o.color:G.sub}}>{o.label}</div>
                <div style={{fontSize:12,color:G.sub,marginTop:2}}>{o.desc}</div>
              </div>
              {current===o.id&&<span style={{color:o.color,fontSize:18}}>✓</span>}
            </div>
          </div>
        ))}
      </div>
      <div style={{...C,marginBottom:16}}>
        <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:G.gold,fontFamily:Fd,marginBottom:12}}>DAILY MISSION</div>
        {missions.map((m,i)=>(
          <div key={m} onClick={()=>setDone(d=>{const n=[...d];n[i]=!n[i];return n;})} style={{
            display:"flex",alignItems:"center",gap:10,padding:"8px 0",
            borderBottom:i<2?`1px solid ${G.border}`:"none",cursor:"pointer"}}>
            <div style={{width:20,height:20,borderRadius:2,border:`2px solid ${done[i]?G.gold:G.border}`,
              background:done[i]?G.gold:"transparent",display:"flex",alignItems:"center",
              justifyContent:"center",fontSize:11,color:"#080806",fontWeight:900,transition:"all .15s",flexShrink:0}}>
              {done[i]?"✓":""}
            </div>
            <span style={{fontSize:13,color:done[i]?G.sub:G.text,textDecoration:done[i]?"line-through":"none"}}>{m}</span>
          </div>
        ))}
      </div>
      <Crisis/>
    </div>
  );
}

