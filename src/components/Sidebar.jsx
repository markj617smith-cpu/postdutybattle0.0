// ══ Sidebar ══

import { G, Fd, Fb, C } from "../styles/tokens";
import { SITREP_OPTS, NAV, LOCKED } from "../data/constants";
import { Av, Ring, Crisis } from "../components/Primitives";

export default function Sidebar({page,setPage,sitrep,verified,missionDone,missionTotal}){
  const sections=[...new Set(NAV.map(n=>n.section))];
  const si=SITREP_OPTS.find(s=>s.id===sitrep)||SITREP_OPTS[0];
  return(
    <div style={{width:228,background:G.surface,borderRight:`1px solid ${G.bg2}`,
      display:"flex",flexDirection:"column",position:"sticky",top:0,height:"100vh",overflowY:"auto",flexShrink:0}}>
      <div onClick={()=>setPage("welcome")} style={{padding:"12px 16px 10px",borderBottom:`1px solid ${G.bg2}`,
        display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}>
        <div style={{width:36,height:36,borderRadius:"50%",
          background:`radial-gradient(circle at 35% 35%,${G.goldLt},${G.goldDim} 50%,#0a0800)`,
          display:"flex",alignItems:"center",justifyContent:"center",
          fontSize:17,border:`2px solid ${G.gold}`,flexShrink:0,
          boxShadow:"0 0 10px rgba(212,160,23,.25)"}}>🎖️</div>
        <div>
          <div style={{fontSize:16,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase"}}>
            <span className="gold-shimmer">Post Duty</span>
          </div>
          <div style={{fontSize:8,letterSpacing:2,color:G.muted,textTransform:"uppercase"}}>postdutybattle.com</div>
        </div>
      </div>
      <div style={{padding:"10px 14px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{display:"flex",gap:9,alignItems:"center",marginBottom:6}}>
          <Av letter="G" ci={0} size={36} round/>
          <div>
            <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:.5}}>Grunt 03</div>
            <div style={{fontSize:10,color:G.sub}}>US Army · 11B</div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <div style={{width:7,height:7,borderRadius:"50%",background:si.color,flexShrink:0}}/>
          <span style={{fontSize:10,fontFamily:Fd,letterSpacing:1,color:si.color}}>SITREP: {si.label}</span>
        </div>
      </div>
      <div style={{flex:1,paddingTop:4}}>
        {sections.map(sec=>(
          <div key={sec}>
            <div style={{fontSize:9,letterSpacing:2.5,textTransform:"uppercase",color:G.muted,padding:"12px 16px 4px",fontFamily:Fd}}>{sec}</div>
            {NAV.filter(n=>n.section===sec).map(n=>{
              const locked=LOCKED.includes(n.id)&&!verified;
              return(
                <div key={n.id} className={`nav-link${page===n.id?" active":""}`}
                  onClick={()=>!locked&&setPage(n.id)}
                  style={{display:"flex",alignItems:"center",gap:11,padding:"9px 16px",
                    cursor:locked?"default":"pointer",fontSize:13,color:G.sub,
                    borderLeft:"3px solid transparent",opacity:locked?.35:1,fontFamily:Fb,fontWeight:500}}>
                  <span style={{fontSize:14,width:17,textAlign:"center"}}>{n.icon}</span>
                  <span>{n.label}</span>
                  {n.badge&&!locked&&<span style={{marginLeft:"auto",background:G.red,color:"#fff",borderRadius:"50%",width:16,height:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700}}>{n.badge}</span>}
                  {locked&&<span style={{marginLeft:"auto",fontSize:10,color:G.border}}>🔒</span>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{padding:"8px 11px"}}>
        <div style={{...C,padding:"10px 12px",marginBottom:8}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div style={{flex:1}}>
              <div style={{fontSize:9,letterSpacing:2,textTransform:"uppercase",color:G.gold,fontFamily:Fd,marginBottom:3}}>DAILY MISSION</div>
              <div style={{fontSize:11,color:G.sub,lineHeight:1.5,marginBottom:5}}>Check in, help one vet, get one thing done.</div>
              <div style={{fontSize:11,color:"#5cad52",fontFamily:Fd,letterSpacing:.5}}>{missionDone}/{missionTotal} completed</div>
            </div>
            <Ring pct={Math.round(missionDone/missionTotal*100)} size={44}/>
          </div>
          <div style={{height:3,background:G.border,borderRadius:2,marginTop:7,overflow:"hidden"}}>
            <div style={{height:"100%",background:`linear-gradient(90deg,${G.goldDim},${G.gold})`,
              width:`${Math.round(missionDone/missionTotal*100)}%`,transition:"width .6s"}}/>
          </div>
        </div>
        <Crisis compact/>
      </div>
    </div>
  );
}

