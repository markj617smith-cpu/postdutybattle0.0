// ══ OnboardingPage ══

import { useState } from "react";
import { G, Fd, Fb, BC, BRANCHES, B, inp, C } from "../styles/tokens";

export default function OnboardingPage({onComplete}){
  const [step,setStep]=useState(0);
  const [data,setData]=useState({name:"",branch:"",years:"",mos:"",milSpeak:false,fontSize:"normal",tech:3});
  const steps=[
    {title:"Welcome, Veteran.",sub:"Let's set up your Post Duty profile. Takes about 2 minutes.",body:null},
    {title:"What's your legal name?",sub:"Private \u2014 used to verify your service. You'll choose a public callsign after verification.",body:
      <input style={{...inp,fontSize:16,textAlign:"center"}} placeholder="Legal name (matches your DD-214 / VA ID)" value={data.name} onChange={e=>setData(d=>({...d,name:e.target.value}))}/>},
    {title:"What branch did you serve?",sub:"",body:
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {BRANCHES.map(b=>(
          <div key={b} className="ch" onClick={()=>setData(d=>({...d,branch:b}))} style={{
            ...C,marginBottom:0,cursor:"pointer",padding:"12px 16px",borderLeft:`3px solid ${BC[b]}`,
            border:data.branch===b?`1px solid ${G.gold}`:`1px solid ${G.bg2}`,
            background:data.branch===b?G.gf:G.card,
            display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:14,fontWeight:700,fontFamily:Fd,letterSpacing:.5,color:data.branch===b?G.gold:G.text}}>{b}</span>
            {data.branch===b&&<span style={{color:G.gold}}>✓</span>}
          </div>
        ))}
      </div>},
    {title:"Years of service?",sub:"Approximate is fine.",body:
      <input style={{...inp,fontSize:16,textAlign:"center"}} placeholder="e.g. 2004–2012 or 8 years" value={data.years} onChange={e=>setData(d=>({...d,years:e.target.value}))}/>},
    {title:"MOS / Rate / AFSC?",sub:"Skip if you prefer.",body:
      <input style={{...inp,fontSize:16,textAlign:"center"}} placeholder="e.g. 11B, HM, 3P0X1 — or skip" value={data.mos} onChange={e=>setData(d=>({...d,mos:e.target.value}))}/>},
    {title:"How should the app talk to you?",sub:"You can change this any time in Settings.",body:
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {[["plain","Plain English","Regular everyday language."],["mil","Mil-Speak","MOS, SITREP, OPSEC — military terminology throughout."]].map(([id,l,d])=>(
          <div key={id} className="ch" onClick={()=>setData(da=>({...da,milSpeak:id==="mil"}))} style={{
            ...C,marginBottom:0,cursor:"pointer",
            border:(data.milSpeak&&id==="mil")||(!data.milSpeak&&id==="plain")?`1px solid ${G.gold}`:`1px solid ${G.bg2}`,
            background:(data.milSpeak&&id==="mil")||(!data.milSpeak&&id==="plain")?G.gf:G.card}}>
            <div style={{fontSize:14,fontWeight:700,fontFamily:Fd,marginBottom:2}}>{l}</div>
            <div style={{fontSize:12,color:G.sub}}>{d}</div>
          </div>
        ))}
      </div>},
    {title:"Text size preference?",sub:"",body:
      <div style={{display:"flex",gap:10}}>
        {["Normal","Large","XL"].map(s=>(
          <div key={s} className="ch" onClick={()=>setData(d=>({...d,fontSize:s.toLowerCase()}))} style={{
            flex:1,...C,marginBottom:0,textAlign:"center",cursor:"pointer",
            border:data.fontSize===s.toLowerCase()?`1px solid ${G.gold}`:`1px solid ${G.bg2}`,
            background:data.fontSize===s.toLowerCase()?G.gf:G.card,
            fontSize:s==="Normal"?13:s==="Large"?15:18,padding:"14px 8px"}}>{s}</div>
        ))}
      </div>},
    {title:"How comfortable are you with apps?",sub:"We'll adjust the interface complexity for you.",body:
      <div style={{padding:"0 10px"}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:G.sub,marginBottom:6}}>
          <span>Keep it simple</span><span>Tech savvy</span>
        </div>
        <input type="range" min={1} max={5} value={data.tech} onChange={e=>setData(d=>({...d,tech:+e.target.value}))} style={{width:"100%",marginBottom:8}}/>
        <div style={{textAlign:"center",fontSize:14,color:G.gold,fontFamily:Fd,fontWeight:700}}>
          {["","Simple","Basic","Standard","Advanced","Pro"][data.tech]}
        </div>
      </div>},
    {title:"You're all set.",sub:"Welcome to the Battle. Fight On.",body:
      <div style={{textAlign:"center"}}>
        <div style={{width:72,height:72,borderRadius:"50%",margin:"16px auto",
          background:`radial-gradient(circle at 35% 35%,${G.goldLt},${G.goldDim} 50%,#0a0800)`,
          display:"flex",alignItems:"center",justifyContent:"center",
          border:`2px solid ${G.gold}`,fontSize:30,boxShadow:"0 0 24px rgba(212,160,23,.3)"}}>🎖️</div>
        <div style={{fontSize:15,color:G.sub,lineHeight:1.7}}>Branch: <strong style={{color:G.text}}>{data.branch||"—"}</strong></div>
        <div style={{fontSize:15,color:G.sub,lineHeight:1.7}}>Service: <strong style={{color:G.text}}>{data.years||"—"}</strong></div>
      </div>},
  ];
  const curr=steps[step];
  const isLast=step===steps.length-1;
  return(
    <div style={{minHeight:"100vh",background:G.bg,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:Fb}}>
      <div style={{width:"100%",maxWidth:420,padding:24}}>
        <div style={{display:"flex",gap:4,marginBottom:24}}>
          {steps.map((_,i)=>(
            <div key={i} style={{flex:1,height:3,borderRadius:2,background:i<=step?G.gold:G.border,transition:"background .3s"}}/>
          ))}
        </div>
        <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:1,textTransform:"uppercase",marginBottom:6}} className="fade-up">{curr.title}</div>
        {curr.sub&&<div style={{fontSize:13,color:G.sub,marginBottom:18,lineHeight:1.6}}>{curr.sub}</div>}
        {curr.body&&<div style={{marginBottom:20}}>{curr.body}</div>}
        <div style={{display:"flex",gap:10,marginTop:8}}>
          {step>0&&<button className="btn-ghost" style={B.ghost} onClick={()=>setStep(s=>s-1)}>← Back</button>}
          <button className="btn-gold" style={{...B.gold,flex:1,padding:"12px"}}
            onClick={()=>isLast?onComplete():setStep(s=>s+1)}>
            {isLast?"Enter Post Duty →":step===0?"Let's Start":"Next →"}
          </button>
        </div>
        {step>0&&step<steps.length-1&&(
          <button style={{background:"none",border:"none",color:G.muted,cursor:"pointer",fontSize:12,marginTop:10,width:"100%"}} onClick={()=>setStep(s=>s+1)}>Skip</button>
        )}
      </div>
    </div>
  );
}

