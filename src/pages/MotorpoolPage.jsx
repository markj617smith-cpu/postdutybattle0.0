// ══ MotorpoolPage ══

import { useState } from "react";
import { G, Fd, avc, B, inp, C, TG, VB, DIV } from "../styles/tokens";
import { MOTORPOOL_CATS, MOTORPOOL_LISTINGS } from "../data/constants";
import { GR, VGate } from "../components/Primitives";

export default function MotorpoolPage({verified,onGoVerify}){
  if(!verified) return <VGate reason="Motorpool is for verified veterans only." onGoVerify={onGoVerify}/>;
  const [view,setView]=useState("home");
  const [al,setAl]=useState(null);
  const [nc,setNc]=useState(null);
  const ci2=cat=>{const m=MOTORPOOL_CATS.find(c=>cat&&cat.toLowerCase().includes(c.id));return m?m.icon:"🔧";};
  if(view==="new") return(
    <div style={{padding:16}} className="fade-up">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
        <button onClick={()=>setView("home")} style={{background:"none",border:"none",color:G.gold,cursor:"pointer",fontSize:13,fontFamily:Fd,letterSpacing:1}}>← CANCEL</button>
        <div style={{fontSize:15,fontWeight:700,fontFamily:Fd,letterSpacing:2}}>NEW MOTORPOOL POST</div>
        <button className="btn-gold" style={{...B.gold,padding:"6px 14px"}}>Post</button>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>WHAT ARE YOU POSTING?</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12}}>
          {MOTORPOOL_CATS.map(c=>(
            <div key={c.id} className="ch" onClick={()=>setNc(c.id)} style={{
              ...C,marginBottom:0,padding:"10px 8px",textAlign:"center",cursor:"pointer",
              border:nc===c.id?`1px solid ${G.gold}`:`1px solid ${G.bg2}`,
              background:nc===c.id?G.gf:G.card}}>
              <div style={{fontSize:20,marginBottom:4}}>{c.icon}</div>
              <div style={{fontSize:10,fontFamily:Fd,letterSpacing:.5,color:nc===c.id?G.gold:G.sub}}>{c.label}</div>
            </div>
          ))}
        </div>
        <div style={{...C,background:"#180808",border:"1px solid #7f1d1d",cursor:"pointer",textAlign:"center",marginBottom:12,padding:"10px"}}>
          <div style={{fontSize:12,fontWeight:700,fontFamily:Fd,color:"#fca5a5"}}>🆘 Need Backup</div>
        </div>
        <input style={{...inp,marginBottom:10}} placeholder="Title"/>
        <textarea style={{...inp,resize:"none",minHeight:80,marginBottom:10}} placeholder="Description..."/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
          <input style={inp} placeholder="Location"/>
          <input style={inp} placeholder="Price (optional)"/>
        </div>
        <div style={{border:`2px dashed ${G.bg2}`,borderRadius:4,padding:"20px",textAlign:"center",color:G.muted,fontSize:13,cursor:"pointer"}}>
          + Add Photos (up to 6)
        </div>
      </div>
    </div>
  );
  if(view==="detail"&&al) return(
    <div style={{padding:16}} className="fade-up">
      <button onClick={()=>setView("home")} style={{background:"none",border:"none",color:G.gold,cursor:"pointer",fontSize:13,fontFamily:Fd,letterSpacing:1,marginBottom:14}}>← BACK</button>
      <div style={C}>
        <div style={{height:130,background:`linear-gradient(135deg,${G.surface},${G.card})`,borderRadius:4,marginBottom:12,
          display:"flex",alignItems:"center",justifyContent:"center",fontSize:48,border:`1px solid ${G.border}`}}>
          {ci2(al.cat)}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
          <div>
            <div style={{fontSize:18,fontWeight:700,fontFamily:Fd,letterSpacing:1,marginBottom:2}}>{al.title}</div>
            <div style={{fontSize:12,color:G.sub}}>📍 {al.loc} · {al.dist}</div>
          </div>
          <span style={{...TG,marginBottom:0}}>{al.cat}</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          {al.rating&&<span style={{fontSize:13,color:G.gold}}>★ {al.rating} ({al.reviews} reviews)</span>}
          <span style={VB}>✓ Verified Veteran</span>
        </div>
        <div style={{fontSize:13,color:"#ccc4a8",lineHeight:1.7,marginBottom:14}}>{al.desc}</div>
        <div style={DIV}/>
        {[["Price",al.price],al.avail&&["Availability",al.avail],al.response&&["Response Time",al.response]].filter(Boolean).map(([k,v])=>(
          <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${G.border}`,fontSize:13}}>
            <span style={{color:G.sub}}>{k}</span><span style={{fontWeight:600}}>{v}</span>
          </div>
        ))}
        <div style={{display:"flex",gap:10,marginTop:14}}>
          <button className="btn-outline" style={{...B.outline,flex:1}}>💬 Message</button>
          <button className="btn-gold" style={{...B.gold,flex:1}}>📞 Call</button>
        </div>
      </div>
    </div>
  );
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:4}}>
        <div>
          <div style={{fontSize:24,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase"}}>Motorpool</div>
          <div style={{fontSize:11,color:G.gold,fontFamily:Fd,letterSpacing:2}}>VET TO VET. NO BS.</div>
        </div>
        <button className="btn-gold" style={B.gold} onClick={()=>setView("new")}>+ POST</button>
      </div>
      <GR/>
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        <input style={{...inp,flex:1}} placeholder="Search Motorpool..."/>
        <button style={{background:G.card,border:`1px solid ${G.bg2}`,borderRadius:3,padding:"0 12px",cursor:"pointer",color:G.sub,fontSize:16}}>⚙</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
        {MOTORPOOL_CATS.map(c=>(
          <div key={c.id} className="ch" style={{...C,marginBottom:0,display:"flex",alignItems:"center",gap:12,padding:"11px 13px"}}>
            <span style={{fontSize:22}}>{c.icon}</span>
            <div>
              <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:.5}}>{c.label.toUpperCase()}</div>
              <div style={{fontSize:11,color:G.gold}}>{c.count.toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="ch" style={{...C,background:"rgba(74,124,63,.08)",border:"1px solid rgba(74,124,63,.28)",
        display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <div>
          <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:1,marginBottom:2}}>NEED BACKUP?</div>
          <div style={{fontSize:12,color:G.sub}}>Post a request and let the community step up.</div>
        </div>
        <span style={{fontSize:20,color:"#5cad52"}}>›</span>
      </div>
      <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:G.muted,fontFamily:Fd,marginBottom:8}}>RECENT NEAR YOU</div>
      {MOTORPOOL_LISTINGS.map(l=>(
        <div key={l.id} className="ch" onClick={()=>{setAl(l);setView("detail");}} style={{...C,display:"flex",gap:12,padding:"10px 12px"}}>
          <div style={{width:58,height:58,borderRadius:4,background:`${avc(l.ci)}30`,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0,
            border:`1px solid ${G.bg2}`}}>{ci2(l.cat)}</div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:.5}}>{l.title}</div>
              <span style={{...TG,marginBottom:0,fontSize:10}}>{l.cat}</span>
            </div>
            <div style={{fontSize:11,color:G.sub,marginBottom:2}}>📍 {l.loc} · {l.dist}</div>
            <div style={{fontSize:13,fontWeight:700,color:l.cat==="HOUSING"?"#5cad52":G.gold}}>{l.price}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

