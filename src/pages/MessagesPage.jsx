// ══ MessagesPage ══

import { useState } from "react";
import { G, Fd, B, inp, C } from "../styles/tokens";
import { Av, GR, VGate } from "../components/Primitives";

export default function MessagesPage({verified,onGoVerify}){
  if(!verified) return <VGate reason="Messages are for verified veterans only." onGoVerify={onGoVerify}/>;
  const convos=[
    {name:"DocSinister",preview:"Thanks brother, sending forms...",time:"2m",unread:2,av:"D",ci:1},
    {name:"Hawk22",preview:"Dallas meetup set for Saturday",time:"1h",unread:0,av:"H",ci:3},
    {name:"Redleg",preview:"Check out this VA resource",time:"3h",unread:1,av:"R",ci:4},
  ];
  const [active,setActive]=useState(convos[0]);
  const [msg,setMsg]=useState("");
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:12}}>Messages</div>
      <GR/>
      <div style={{display:"flex",gap:12}}>
        <div style={{width:195,flexShrink:0}}>
          {convos.map(c=>(
            <div key={c.name} className="ch" onClick={()=>setActive(c)} style={{
              ...C,cursor:"pointer",marginBottom:8,
              border:active.name===c.name?`1px solid ${G.gold}`:`1px solid ${G.bg2}`,
              background:active.name===c.name?G.gf:G.card}}>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <Av letter={c.av} ci={c.ci} size={34} round/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:700,fontFamily:Fd}}>{c.name}</div>
                  <div style={{fontSize:11,color:G.muted,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.preview}</div>
                </div>
                {c.unread>0&&<div style={{background:G.red,color:"#fff",borderRadius:"50%",width:16,height:16,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700}}>{c.unread}</div>}
              </div>
            </div>
          ))}
        </div>
        <div style={{flex:1,...C,display:"flex",flexDirection:"column",minHeight:280}}>
          <div style={{fontWeight:700,fontFamily:Fd,letterSpacing:1,marginBottom:12,color:G.gold,
            borderBottom:`1px solid ${G.border}`,paddingBottom:10}}>{active.name}</div>
          <div style={{flex:1,color:G.muted,fontSize:13,fontStyle:"italic"}}>Conversation with {active.name} appears here.</div>
          <div style={{display:"flex",gap:8,marginTop:12}}>
            <input style={{...inp,flex:1}} value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Send a message..."/>
            <button className="btn-gold" style={B.gold} onClick={()=>setMsg("")}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}

