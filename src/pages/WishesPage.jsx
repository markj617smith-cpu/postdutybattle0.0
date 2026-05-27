// ══ WishesPage ══

import { G, Fd, B, C, VB } from "../styles/tokens";
import { WISHES_DATA } from "../data/constants";
import { Av, GR, VGate } from "../components/Primitives";

export default function WishesPage({verified,onGoVerify}){
  if(!verified) return <VGate reason="Veteran Wishes is for verified veterans." onGoVerify={onGoVerify}/>;
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Veteran Wishes</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Real stories. Real needs. Make a veteran's wish come true.</div>
      <GR/>
      <div style={{...C,background:G.gf,border:`1px solid ${G.gb}`,marginBottom:16}}>
        <div style={{fontSize:12,fontWeight:700,fontFamily:Fd,color:G.gold,marginBottom:4,letterSpacing:1}}>⭐ VERIFIED VETERAN WITH A WISH?</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:10,lineHeight:1.6}}>Share your story and let the community make it happen.</div>
        <button className="btn-gold" style={B.gold}>Submit Your Wish</button>
      </div>
      {WISHES_DATA.map(w=>{
        const pct=Math.round(w.raised/w.goal*100);
        return(
          <div key={w.id} className="ch" style={C}>
            <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:10}}>
              <Av letter={w.av} ci={w.ci} size={40} round/>
              <div>
                <div style={{fontSize:13,fontWeight:700,fontFamily:Fd}}>{w.name} <span style={VB}>✓ VET</span></div>
                <div style={{fontSize:11,color:G.sub}}>{w.branch}</div>
              </div>
            </div>
            <div style={{fontSize:15,fontWeight:700,fontFamily:Fd,color:G.gold,marginBottom:6}}>⭐ {w.wish}</div>
            <div style={{fontSize:13,color:G.sub,marginBottom:10,lineHeight:1.6}}>{w.story}</div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
              <span style={{color:G.gold,fontWeight:700}}>${w.raised.toLocaleString()} raised</span>
              <span style={{color:G.sub}}>Goal: ${w.goal.toLocaleString()} · {pct}%</span>
            </div>
            <div style={{height:4,background:G.border,borderRadius:2,overflow:"hidden",marginBottom:12}}>
              <div style={{height:"100%",background:`linear-gradient(90deg,${G.goldDim},${G.gold},${G.goldLt})`,
                borderRadius:2,width:`${pct}%`,transition:"width .6s"}}/>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button className="btn-gold" style={B.gold}>Donate</button>
              <button className="btn-outline" style={B.outline}>Share Story</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

