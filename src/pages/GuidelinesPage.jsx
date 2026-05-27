// ══ GuidelinesPage ══

import { G, Fd, C } from "../styles/tokens";
import { GR } from "../components/Primitives";

export default function GuidelinesPage(){
  const rules=[
    ["🤝","Respect Every Veteran","Every branch, every era, every background. We served together. We stand together."],
    ["🔒","Verified Only","This is a private community. No fake profiles. No imposters. Period."],
    ["🧠","Mental Health Matters","Support each other. If someone is struggling, lift them up. Never shame."],
    ["🚫","Zero Harassment","No tolerance for bullying, discrimination, or threats of any kind."],
    ["📋","Accurate Information","Don't spread misinformation about VA benefits or claims. Lives are on the line."],
    ["💛","Honor the Wishes","Veteran Wishes are sacred. No fraud, no abuse."],
    ["💨","Smoke Pit Rules","Identity expression is allowed. Identity attack is not. Moderate by behavior, not keywords."],
    ["🤐","What Happens Here...","Conversations in crisis spaces stay private. We protect each other."],
  ];
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Community Guidelines</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Post Duty is built on respect, trust, and brotherhood.</div>
      <GR/>
      {rules.map(([icon,title,desc])=>(
        <div key={title} className="ch" style={{...C,display:"flex",gap:12,alignItems:"flex-start"}}>
          <div style={{fontSize:22,flexShrink:0,marginTop:1}}>{icon}</div>
          <div>
            <div style={{fontSize:14,fontWeight:700,fontFamily:Fd,letterSpacing:.5,marginBottom:5}}>{title}</div>
            <div style={{fontSize:13,color:G.sub,lineHeight:1.65}}>{desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

