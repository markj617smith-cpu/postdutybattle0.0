// ══ SmokePitPage ══

import { useState } from "react";
import { G, Fd, Fb, B, inp, C } from "../styles/tokens";
import { VGate } from "../components/Primitives";

export default function SmokePitPage({verified,onGoVerify}){
  const [posts,setPosts]=useState([
    {id:1,text:"Sometimes I don't know if civilian life is harder than deployment. At least over there I knew the rules.",r:142,comments:38,time:"4m"},
    {id:2,text:"Nobody talks about how weird it is to go grocery shopping when you used to run convoys.",r:203,comments:67,time:"11m"},
    {id:3,text:"VA waiting room got me feeling like 2006 Fallujah but with worse music.",r:89,comments:21,time:"18m"},
  ]);
  const [text,setText]=useState("");
  if(!verified) return <VGate reason="Smoke Pit is for verified veterans only." onGoVerify={onGoVerify}/>;
  return(
    <div>
      <div style={{padding:"14px 16px 12px",borderBottom:`1px solid ${G.border}`,
        display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:3,height:20,background:G.gold,borderRadius:2,flexShrink:0}}/>
        <div style={{fontSize:17,fontWeight:700,fontFamily:Fd,letterSpacing:1.5,textTransform:"uppercase"}}>Smoke Pit</div>
      </div>
      <div style={{padding:"12px 16px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{...C,background:"rgba(212,160,23,.04)",border:`1px solid ${G.gb}`,marginBottom:0}}>
          <div style={{fontSize:12,color:G.sub,marginBottom:8,lineHeight:1.6}}>
            💨 Anonymous. Raw. Unfiltered. Say what's actually on your mind.
            Identity expression is allowed. Identity attack is not.
          </div>
          <textarea style={{...inp,resize:"none",marginBottom:8,minHeight:70}}
            placeholder="Say what you actually feel..." value={text} onChange={e=>setText(e.target.value)}/>
          {text.trim()&&<button className="btn-gold" style={B.gold} onClick={()=>{
            setPosts(p=>[{id:Date.now(),text,r:0,comments:0,time:"just now"},...p]);
            setText("");
          }}>Post Anonymously</button>}
        </div>
      </div>
      {posts.map(p=>(
        <div key={p.id} className="ch" style={{padding:"13px 16px",borderBottom:`1px solid ${G.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:G.border,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>💨</div>
            <div>
              <div style={{fontSize:12,fontWeight:700,fontFamily:Fd,letterSpacing:.5,color:G.sub}}>Anonymous Vet</div>
              <div style={{fontSize:11,color:G.muted}}>{p.time} ago</div>
            </div>
          </div>
          <div style={{fontSize:14,lineHeight:1.7,color:"#ccc4a8",marginBottom:10}}>{p.text}</div>
          <div style={{display:"flex",gap:16}}>
            {[["❤️",p.r],["💬",p.comments]].map(([ic,val])=>(
              <button key={ic} className="post-action" style={{display:"flex",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",fontSize:12,color:G.muted,fontFamily:Fb}}>
                <span style={{fontSize:14}}>{ic}</span><span>{val}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

