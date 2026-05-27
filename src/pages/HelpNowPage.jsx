// ══ HelpNowPage ══

import { useState } from "react";
import { G, Fd, B, inp, C } from "../styles/tokens";
import { GR, Crisis } from "../components/Primitives";

export default function HelpNowPage(){
  const [step,setStep]=useState(0);
  const [choice,setChoice]=useState(null);
  const needs=[
    {id:"crisis",icon:"🆘",label:"I'm in Crisis",color:G.red,desc:"Right now, I need someone to talk to or help staying safe."},
    {id:"housing",icon:"🏠",label:"I Need Housing",color:G.navy,desc:"I'm at risk of homelessness or need emergency housing."},
    {id:"food",icon:"🍽️",label:"I Need Food",color:G.gbr,desc:"I need help with groceries or meals."},
    {id:"ride",icon:"🚗",label:"I Need a Ride",color:G.af,desc:"I need transportation to the VA or an appointment."},
    {id:"va",icon:"📋",label:"VA Help",color:G.gold,desc:"I'm stuck in the VA system and need guidance."},
    {id:"money",icon:"💵",label:"Financial Help",color:G.coast,desc:"I'm facing a financial emergency."},
    {id:"buddy",icon:"🤝",label:"Need to Talk",color:G.goldDim,desc:"I just need a fellow vet to talk with."},
    {id:"other",icon:"❓",label:"Something Else",color:G.muted,desc:"My situation is different."},
  ];
  const scripts={
    crisis:{title:"You're not alone.",steps:["Call 988 and press 1 right now","Text 838255 if you can't call","Go to your nearest VA emergency room","Tell someone near you how you're feeling"],cta:"Call 988 Now",color:G.red},
    housing:{title:"Let's get you stable.",steps:["Call 1-877-4AID-VET (VA homeless hotline)","Contact your local HUD-VASH program","Ask your VA case manager about emergency housing","Check if your city has a veteran emergency shelter"],cta:"Find Housing Help",color:G.navy},
    food:{title:"Let's get you fed.",steps:["Visit your nearest VA food pantry","Text VETS to 26262 for SNAP help","Ask about Motorpool food delivery volunteers","Contact your local American Legion post"],cta:"Find Food Help",color:G.gbr},
    ride:{title:"Let's get you there.",steps:["Post in Motorpool for a ride","Call DAV Transportation at 1-800-741-1112","Check VA Beneficiary Travel benefits","Use Motorpool tab to request a volunteer driver"],cta:"Request a Ride",color:G.af},
  };
  if(step===1&&choice){
    const sc=scripts[choice.id];
    return(
      <div style={{padding:20}} className="fade-up">
        <button onClick={()=>setStep(0)} style={{background:"none",border:"none",color:G.gold,cursor:"pointer",fontSize:13,fontFamily:Fd,letterSpacing:1,marginBottom:14}}>← BACK</button>
        <div style={{...C,borderTop:`3px solid ${sc?sc.color:G.gold}`}}>
          <div style={{fontSize:26,marginBottom:10}}>{choice.icon}</div>
          <div style={{fontSize:18,fontWeight:700,fontFamily:Fd,letterSpacing:1,marginBottom:4}}>{choice.label}</div>
          {sc?(
            <>
              <div style={{fontSize:16,fontWeight:700,fontFamily:Fd,color:sc.color,marginBottom:12}}>{sc.title}</div>
              <div style={{fontSize:11,letterSpacing:2,color:G.muted,fontFamily:Fd,marginBottom:8}}>NEXT STEPS:</div>
              {sc.steps.map((s,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"8px 0",borderBottom:`1px solid ${G.border}`}}>
                  <div style={{width:22,height:22,borderRadius:"50%",background:`${sc.color}22`,border:`1px solid ${sc.color}44`,
                    display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:sc.color,fontWeight:700,flexShrink:0}}>{i+1}</div>
                  <span style={{fontSize:13,color:"#ccc4a8",lineHeight:1.6}}>{s}</span>
                </div>
              ))}
              <button className="btn-gold" style={{...B.gold,marginTop:14,width:"100%"}}>{sc.cta}</button>
            </>
          ):(
            <>
              <div style={{fontSize:13,color:G.sub,marginBottom:14,lineHeight:1.7}}>{choice.desc}</div>
              <textarea style={{...inp,resize:"none",minHeight:80,marginBottom:12}} placeholder="Describe what you need..."/>
              <button className="btn-gold" style={{...B.gold,width:"100%"}}>Get Help</button>
            </>
          )}
        </div>
        <Crisis/>
      </div>
    );
  }
  return(
    <div style={{padding:20}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>I Need Help Now</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14,lineHeight:1.6}}>No judgment. No forms. Just: what do you need right now?</div>
      <Crisis/>
      <GR/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {needs.map(n=>(
          <div key={n.id} className="ch" onClick={()=>{setChoice(n);setStep(1);}} style={{
            ...C,marginBottom:0,cursor:"pointer",textAlign:"center",padding:"16px 12px",
            borderTop:`2px solid ${n.color}`}}>
            <div style={{fontSize:28,marginBottom:8}}>{n.icon}</div>
            <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:.5,color:G.text}}>{n.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

