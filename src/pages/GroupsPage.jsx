// ══ GroupsPage ══

import { useState } from "react";
import { G, Fd, B, inp, sel, C } from "../styles/tokens";
import { GROUPS_DATA } from "../data/constants";
import { GR, VGate } from "../components/Primitives";

export default function GroupsPage({verified,onGoVerify}){
  if(!verified) return <VGate reason="Groups are for verified veterans only." onGoVerify={onGoVerify}/>;
  const [view,setView]=useState("browse");
  const [ag,setAg]=useState(null);
  if(view==="detail"&&ag) return(
    <div style={{padding:16}} className="fade-up">
      <button onClick={()=>setView("browse")} style={{background:"none",border:"none",color:G.gold,cursor:"pointer",fontSize:13,fontFamily:Fd,letterSpacing:1,marginBottom:14}}>← BACK</button>
      <div style={{...C,borderTop:`3px solid ${ag.color}`}}>
        <div style={{fontSize:26,marginBottom:8}}>{ag.icon}</div>
        <div style={{fontSize:20,fontWeight:700,fontFamily:Fd,letterSpacing:1,marginBottom:4}}>{ag.name}</div>
        <div style={{fontSize:13,color:G.sub,marginBottom:10}}>{ag.desc}</div>
        <div style={{fontSize:12,color:G.muted,marginBottom:14}}>{ag.members.toLocaleString()} members</div>
        <button className="btn-gold" style={B.gold}>Join Group</button>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>RECENT POSTS</div>
        {["Anyone else's VA pharmacy running 3 weeks behind?","Monthly virtual call — Saturday at 1400.","New member intro: 4 years Army, OIF vet, now in Denver."].map((t,i)=>(
          <div key={i} style={{padding:"8px 0",borderBottom:`1px solid ${G.border}`,fontSize:13,color:"#ccc4a8",lineHeight:1.6}}>{t}</div>
        ))}
      </div>
    </div>
  );
  if(view==="create") return(
    <div style={{padding:16}} className="fade-up">
      <button onClick={()=>setView("browse")} style={{background:"none",border:"none",color:G.gold,cursor:"pointer",fontSize:13,fontFamily:Fd,letterSpacing:1,marginBottom:14}}>← BACK</button>
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:16}}>Create a Group</div>
      <div style={C}>
        <input style={{...inp,marginBottom:10}} placeholder="Group Name"/>
        <select style={{...sel,marginBottom:10}}><option>Category</option>{["Branch","Era","Challenge","Interest","Local"].map(c=><option key={c}>{c}</option>)}</select>
        <textarea style={{...inp,resize:"none",minHeight:80,marginBottom:10}} placeholder="What's this group about?"/>
        <div style={{display:"flex",gap:8}}>
          <button className="btn-gold" style={B.gold}>Create Group</button>
          <button className="btn-ghost" style={B.ghost} onClick={()=>setView("browse")}>Cancel</button>
        </div>
      </div>
    </div>
  );
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
        <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase"}}>Groups</div>
        <button className="btn-gold" style={{...B.gold,padding:"6px 14px"}} onClick={()=>setView("create")}>+ Create</button>
      </div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Find your people.</div>
      <GR/>
      <input style={{...inp,marginBottom:14}} placeholder="Search groups..."/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {GROUPS_DATA.map(g=>(
          <div key={g.name} className="ch" onClick={()=>{setAg(g);setView("detail");}} style={{...C,marginBottom:0,borderTop:`2px solid ${g.color}`}}>
            <div style={{fontSize:24,marginBottom:6}}>{g.icon}</div>
            <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:.5,marginBottom:2}}>{g.name}</div>
            <div style={{fontSize:11,color:G.sub,marginBottom:8}}>{g.members.toLocaleString()} members</div>
            <button className="btn-outline" style={{...B.outline,padding:"4px 12px",fontSize:11}}>View</button>
          </div>
        ))}
      </div>
    </div>
  );
}

