// ══ WelcomePage ══

import { G, Fd, Fb, BC, BRANCHES, B, C } from "../styles/tokens";
import { Crisis } from "../components/Primitives";

export default function WelcomePage({onGoAuth,onOnboard}){
  return(
    <div style={{minHeight:"100vh",background:G.bg,fontFamily:Fb}}>
      <div style={{background:G.surface,borderBottom:`1px solid ${G.bg2}`,padding:"0 20px",height:52,
        display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:200}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,borderRadius:"50%",
            background:`radial-gradient(circle at 35% 35%,${G.goldLt},${G.goldDim} 50%,#0a0800)`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:15,border:`2px solid ${G.gold}`}}>🎖️</div>
          <span style={{fontSize:17,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase"}}>
            <span className="gold-shimmer">Post Duty</span>
          </span>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="btn-ghost" style={B.ghost} onClick={()=>onGoAuth("login")}>Sign In</button>
          <button className="btn-gold" style={B.gold} onClick={onOnboard}>Join Free</button>
        </div>
      </div>
      <div style={{maxWidth:680,margin:"0 auto"}}>
        <div style={{padding:"52px 24px 38px",textAlign:"center",
          background:"linear-gradient(180deg,rgba(212,160,23,.07) 0%,transparent 70%)",
          borderBottom:`1px solid ${G.bg2}`}}>
          <div style={{width:90,height:90,borderRadius:"50%",margin:"0 auto 20px",
            background:`radial-gradient(circle at 35% 35%,${G.goldLt},${G.goldDim} 50%,#0a0800)`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:38,border:`3px solid ${G.gold}`,
            boxShadow:"0 0 44px rgba(212,160,23,.32),inset 0 0 20px rgba(0,0,0,.5)"}}>🎖️</div>
          <div style={{fontSize:40,fontWeight:700,fontFamily:Fd,letterSpacing:5,textTransform:"uppercase",marginBottom:6}}>
            <span className="gold-shimmer">Post Duty</span>
          </div>
          <div style={{fontSize:10,letterSpacing:4,textTransform:"uppercase",color:G.goldDim,marginBottom:10,fontFamily:Fd}}>
            For Verified Veterans · 6 Branches · 1 Brotherhood
          </div>
          <div style={{fontSize:14,color:G.sub,fontStyle:"italic",marginBottom:30,letterSpacing:.5}}>
            "Welcome to the Battle. Fight On."
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-gold" style={{...B.gold,padding:"10px 24px",fontSize:13}} onClick={onOnboard}>✦ Join the Battle Free →</button>
            <button className="btn-ghost" style={B.ghost} onClick={()=>onGoAuth("login")}>Sign In</button>
          </div>
        </div>
        <div style={{display:"flex",borderBottom:`1px solid ${G.bg2}`}}>
          {BRANCHES.map(b=>(
            <div key={b} style={{flex:1,padding:"7px 3px",textAlign:"center",
              borderTop:`2px solid ${BC[b]}`,borderRight:`1px solid ${G.border}`}}>
              <div style={{fontSize:12}}>
                {b==="Army"?"★":b==="Navy"?"⚓":b==="Marines"?"✦":b==="Air Force"?"✈":b==="Coast Guard"?"⛵":"⬡"}
              </div>
              <div style={{fontSize:8,color:G.muted,fontFamily:Fd,letterSpacing:.5,textTransform:"uppercase"}}>{b.split(" ")[0]}</div>
            </div>
          ))}
        </div>
        <div style={{padding:"22px 16px"}}>
          <div style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:G.muted,textAlign:"center",marginBottom:14,fontFamily:Fd}}>
            ✦ A Parallel Veteran Internet ✦
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
            {[["📡","Social Feed","Post, connect, real talk."],
              ["🔧","Motorpool","Vet-to-vet. No BS."],
              ["⭐","Veteran Wishes","Make a wish happen."],
              ["📅","Events","Meetups near you."],
              ["📊","Dashboard","Your personal ops center."],
              ["💨","Smoke Pit","Unfiltered. Anonymous."]].map(([ic,t,d])=>(
              <div key={t} className="ch" style={{...C,marginBottom:0}}>
                <div style={{fontSize:22,marginBottom:6}}>{ic}</div>
                <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:.5,marginBottom:3}}>{t}</div>
                <div style={{fontSize:11,color:G.sub}}>{d}</div>
              </div>
            ))}
          </div>
          <Crisis/>
        </div>
      </div>
    </div>
  );
}

