// ══ SettingsPage ══

import { useState } from "react";
import { G, Fd, B, C } from "../styles/tokens";
import { GR, Crisis } from "../components/Primitives";

export default function SettingsPage(){
  const [milSpeak,setMilSpeak]=useState(false);
  const [fontSize,setFontSize]=useState("normal");
  const [soberMode,setSoberMode]=useState(false);
  const [notifs,setNotifs]=useState({feed:true,messages:true,events:false,crisis:true});
  const [privacy,setPrivacy]=useState({showBranch:true,showLocation:false,showStatus:true});
  const Toggle=({on,onToggle})=>(
    <div onClick={onToggle} style={{width:40,height:22,borderRadius:11,background:on?G.gold:G.border,
      cursor:"pointer",position:"relative",transition:"background .2s",flexShrink:0}}>
      <div style={{width:16,height:16,borderRadius:"50%",background:"#fff",
        position:"absolute",top:3,left:on?21:3,transition:"left .2s"}}/>
    </div>
  );
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Settings</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Customize your Post Duty experience.</div>
      <GR/>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:12}}>LANGUAGE MODE</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:13,fontWeight:600,marginBottom:2}}>Mil-Speak Mode</div>
            <div style={{fontSize:11,color:G.sub}}>MOS, SITREP, OPSEC — military terminology throughout</div>
          </div>
          <Toggle on={milSpeak} onToggle={()=>setMilSpeak(m=>!m)}/>
        </div>
        {!milSpeak&&<div style={{fontSize:11,color:G.muted,marginTop:6}}>Currently: Plain English mode</div>}
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:12}}>TEXT SIZE</div>
        <div style={{display:"flex",gap:8}}>
          {["Normal","Large","XL"].map(s=>(
            <button key={s} onClick={()=>setFontSize(s.toLowerCase())} style={{
              flex:1,padding:"8px",borderRadius:3,cursor:"pointer",fontFamily:Fd,
              fontSize:s==="Normal"?12:s==="Large"?14:16,
              background:fontSize===s.toLowerCase()?G.gf:"transparent",
              border:`1px solid ${fontSize===s.toLowerCase()?G.gold:G.border}`,
              color:fontSize===s.toLowerCase()?G.gold:G.sub}}>{s}</button>
          ))}
        </div>
      </div>
      <div style={C}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:13,fontWeight:600,marginBottom:2}}>Sober Mode 💪</div>
            <div style={{fontSize:11,color:G.sub}}>Hides alcohol references. Enables sober community content.</div>
          </div>
          <Toggle on={soberMode} onToggle={()=>setSoberMode(s=>!s)}/>
        </div>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:12}}>NOTIFICATIONS</div>
        {Object.entries(notifs).map(([k,v])=>(
          <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <span style={{fontSize:13}}>{k==="crisis"?"Crisis Resources":k.charAt(0).toUpperCase()+k.slice(1)}</span>
            <Toggle on={v} onToggle={()=>setNotifs(n=>({...n,[k]:!n[k]}))}/>
          </div>
        ))}
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:12}}>PRIVACY</div>
        {[["showBranch","Show Branch on Profile"],["showLocation","Show Location"],["showStatus","Show SITREP Status"]].map(([k,l])=>(
          <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <span style={{fontSize:13}}>{l}</span>
            <Toggle on={privacy[k]} onToggle={()=>setPrivacy(p=>({...p,[k]:!p[k]}))}/>
          </div>
        ))}
      </div>
      <div style={{...C,border:"1px solid rgba(192,57,43,.3)",background:"rgba(192,57,43,.06)"}}>
        <div style={{fontSize:11,letterSpacing:2,color:G.red,fontFamily:Fd,marginBottom:10}}>ACCOUNT</div>
        <button style={{...B.ghost,width:"100%",marginBottom:8,color:"#c0392b",borderColor:"rgba(192,57,43,.3)"}}>Delete Account</button>
        <button style={{...B.ghost,width:"100%"}}>Sign Out</button>
      </div>
    </div>
  );
}

