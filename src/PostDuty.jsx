import { useState } from "react";

// ── FONTS & CSS ───────────────────────────────────────────────
(() => {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap";
  document.head.appendChild(link);
  const s = document.createElement("style");
  s.textContent = `
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    body{background:#0d0c0a;color:#f0ead8;font-family:'Barlow','Helvetica Neue',Arial,sans-serif}
    ::-webkit-scrollbar{width:4px;height:4px}
    ::-webkit-scrollbar-track{background:#0d0c0a}
    ::-webkit-scrollbar-thumb{background:#2e2818;border-radius:2px}
    @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
    @keyframes crisisGlow{0%,100%{box-shadow:0 0 6px rgba(239,68,68,.25)}50%{box-shadow:0 0 16px rgba(239,68,68,.55)}}
    .fade-up{animation:fadeUp .25s ease both}
    .gold-shimmer{background:linear-gradient(90deg,#D4A017 0%,#F5D060 40%,#D4A017 60%,#7a5c10 100%);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 3s linear infinite}
    .nav-link{transition:all .12s}
    .nav-link:hover{background:rgba(212,160,23,.07)!important;color:#D4A017!important}
    .nav-link.active{background:rgba(212,160,23,.1)!important;color:#D4A017!important;border-left-color:#D4A017!important}
    .btn-gold:hover{filter:brightness(1.15);box-shadow:0 0 18px rgba(212,160,23,.3)!important}
    .btn-outline:hover{background:rgba(212,160,23,.08)!important}
    .btn-ghost:hover{border-color:#2e2818!important;color:#f0ead8!important}
    .ch:hover{border-color:#4a3c1a!important;background:#1e1b17!important}
    .post-action:hover{color:#D4A017!important}
    .tab-btn:hover{color:#D4A017!important}
    .tab-btn.active{color:#D4A017!important;border-bottom-color:#D4A017!important}
    .crisis-bar{animation:crisisGlow 2.5s ease-in-out infinite}
    .story-ring:hover{border-color:#D4A017!important}
    input:focus,textarea:focus,select:focus{border-color:#4a3c1a!important;outline:none}
    input[type=range]{accent-color:#D4A017}
  `;
  document.head.appendChild(s);
})();

// ── TOKENS ────────────────────────────────────────────────────
const G = {
  bg:"#0d0c0a",surface:"#131210",card:"#191714",
  border:"#242018",bg2:"#2e2818",bhov:"#4a3c1a",
  gold:"#D4A017",goldLt:"#F0B820",goldDim:"#7a5c10",
  gf:"rgba(212,160,23,.07)",gb:"rgba(212,160,23,.22)",
  text:"#f0ead8",sub:"#8a7e62",muted:"#4a4535",
  green:"#4a7c3f",gbr:"#5cad52",
  red:"#c0392b",
  army:"#4a7c3f",navy:"#1a3a6e",marines:"#8b0000",
  af:"#1c4f8a",coast:"#c85a00",space:"#2d2b5e",
};
const Fd="'Oswald',Impact,'Arial Narrow',sans-serif";
const Fb="'Barlow','Helvetica Neue',Arial,sans-serif";
const BC={Army:G.army,Navy:G.navy,Marines:G.marines,"Air Force":G.af,"Coast Guard":G.coast,"Space Force":G.space};
const BRANCHES=Object.keys(BC);
const AVC=[G.army,G.navy,G.marines,G.af,G.coast,G.space,"#6b4f12"];
const avc=i=>AVC[i%AVC.length];

const B={
  gold:{background:`linear-gradient(135deg,${G.gold},#7a5010)`,color:"#080806",border:"none",borderRadius:3,padding:"8px 18px",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:Fd,letterSpacing:1,textTransform:"uppercase"},
  outline:{background:"transparent",color:G.gold,border:`1px solid ${G.gb}`,borderRadius:3,padding:"7px 16px",fontSize:12,cursor:"pointer",fontFamily:Fd,letterSpacing:1,textTransform:"uppercase"},
  ghost:{background:"transparent",color:G.sub,border:`1px solid ${G.border}`,borderRadius:3,padding:"7px 16px",fontSize:12,cursor:"pointer",fontFamily:Fd,letterSpacing:1,textTransform:"uppercase"},
  red:{background:`linear-gradient(135deg,${G.red},#7a0a0a)`,color:"#fff",border:"none",borderRadius:3,padding:"8px 18px",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:Fd,letterSpacing:1,textTransform:"uppercase"},
};
const inp={width:"100%",background:"#0d0b09",border:`1px solid ${G.border}`,borderRadius:3,color:G.text,padding:"9px 12px",fontSize:13,fontFamily:Fb};
const sel={width:"100%",background:"#0d0b09",border:`1px solid ${G.border}`,borderRadius:3,color:G.text,padding:"9px 12px",fontSize:13,fontFamily:Fb};
const C={background:G.card,border:`1px solid ${G.bg2}`,borderRadius:5,padding:16,marginBottom:12};
const TG={display:"inline-block",background:G.gf,color:G.goldDim,border:"1px solid rgba(212,160,23,.14)",borderRadius:2,padding:"2px 8px",fontSize:11,marginRight:6,marginBottom:4,fontFamily:Fd,letterSpacing:.5};
const VB={fontSize:10,background:"rgba(74,124,63,.14)",color:"#5cad52",border:"1px solid rgba(74,124,63,.28)",borderRadius:2,padding:"1px 6px",fontWeight:700,fontFamily:Fd,letterSpacing:.5};
const DIV={borderTop:`1px solid ${G.border}`,margin:"10px 0"};

// ── DATA ──────────────────────────────────────────────────────
const SITREP_OPTS=[
  {id:"solid",label:"SOLID",desc:"Good to go. Let's keep it moving.",color:"#5cad52"},
  {id:"managing",label:"MANAGING",desc:"Holding it together. One day at a time.",color:G.gold},
  {id:"fighting",label:"IN THE FIGHT",desc:"Pushing through. Not backing down.",color:G.af},
  {id:"struggling",label:"STRUGGLING",desc:"It's hard right now. That's okay.",color:G.coast},
  {id:"backup",label:"NEED BACKUP",desc:"Reach out. You are not alone.",color:G.red},
];

const POST_TYPES=[
  {id:"standard",label:"Post",icon:"✏️"},
  {id:"sitrep",label:"SITREP",icon:"🛡",color:G.gold},
  {id:"backup",label:"Need Backup",icon:"🆘",color:G.red},
  {id:"resource",label:"Resource Signal",icon:"📡",color:G.af},
  {id:"rally",label:"Rally Point",icon:"📍",color:G.gbr},
];

const STORIES=[
  {id:0,name:"Your Story",av:"+",ci:-1,add:true},
  {id:1,name:"DocSinister",av:"D",ci:1},
  {id:2,name:"Viper6",av:"V",ci:2},
  {id:3,name:"Hawk22",av:"H",ci:3},
  {id:4,name:"Redleg",av:"R",ci:4},
  {id:5,name:"MedEvac",av:"M",ci:0},
];

const FEED_POSTS=[
  {id:1,name:"Grunt 03",handle:"@grunt03",branch:"1st Armored Div",era:"Iraq 03-04",av:"G",ci:0,time:"10m",loc:"Dorchester, MA",type:"standard",
   text:"Some days are better than others. But the fact you're still here means you've already won battles most people never had to fight.\n\nKeep stacking.",
   image:"https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?w=500&h=200&fit=crop",
   r:{like:89,fire:24,heart:23},comments:23,shares:12,tags:["Mindset","KeepStacking","0311"]},
  {id:2,name:"DocSinister",handle:"@docsinister",branch:"Navy Corpsman",era:"Afghanistan 10-11",av:"D",ci:1,time:"22m",type:"backup",
   text:"Anyone know a good mechanic in San Antonio that won't try to hose a vet? Transmission's slipping and I'm on a fixed income this month.",
   image:null,r:{like:14,fire:3,heart:6},comments:8,shares:2,tags:[]},
  {id:3,name:"Hawk22",handle:"@hawk22",branch:"101st Airborne",era:"OIF/OEF",av:"H",ci:3,time:"1h",type:"resource",
   text:"VA finally approved my claim after 4 years. 80% rating.\n\nIf you need help navigating the system — DM me. No vet should fight that alone.",
   image:null,r:{like:203,fire:67,heart:88},comments:55,shares:34,tags:["VABenefits","ServiceConnection"]},
  {id:4,name:"Redleg",handle:"@redleg_fa",branch:"Field Artillery",era:"Korea/Germany",av:"R",ci:4,time:"3h",type:"sitrep",
   text:"Weekly reminder: the 988 Veterans Crisis Line exists. Press 1. Use it.\n\nNo shame in calling for fire support.",
   image:null,r:{like:445,fire:121,heart:189},comments:89,shares:156,tags:["MentalHealth","988"]},
];

const MOTORPOOL_CATS=[
  {id:"services",label:"Services",icon:"🔧",count:642},
  {id:"rides",label:"Rides",icon:"🚗",count:186},
  {id:"work",label:"Work",icon:"💼",count:318},
  {id:"housing",label:"Housing",icon:"🏠",count:223},
  {id:"vetowned",label:"Veteran-Owned",icon:"🏅",count:514},
  {id:"trade",label:"Buy/Sell/Trade",icon:"🔄",count:893},
];

const MOTORPOOL_LISTINGS=[
  {id:1,title:"Mobile Mechanic",cat:"SERVICES",loc:"Dorchester, MA",dist:"1.2 mi",price:"$100/hr",rating:4.9,reviews:27,av:"M",ci:0,
   desc:"I come to you. Brakes, rotors, oil changes, diagnostics, suspension. Fair prices. Vet owned.",avail:"Weekdays 0800–1800",response:"Within 1 hour"},
  {id:2,title:"Ride to VA Boston",cat:"RIDES",loc:"South Boston",dist:"2.1 mi",price:"Free",rating:5.0,reviews:8,av:"K",ci:2,
   desc:"Running VA runs Tuesdays and Thursdays. No charge for fellow vets.",avail:"Tue & Thu",response:"24 hours"},
  {id:3,title:"Room for Rent",cat:"HOUSING",loc:"Quincy, MA",dist:"4.2 mi",price:"$750/mo",rating:4.8,reviews:5,av:"B",ci:4,
   desc:"Private room, shared kitchen. Quiet house. Vet preferred. Utilities included.",avail:"Available now",response:"48 hours"},
  {id:4,title:"2008 F-150",cat:"BUY/SELL",loc:"Braintree, MA",dist:"6.2 mi",price:"$6,500",rating:null,reviews:null,av:"F",ci:1,
   desc:"145k miles, runs strong. New tires, recent inspection. Selling to upgrade.",avail:null,response:null},
];

const GROUPS_DATA=[
  {name:"PTSD Support Circle",members:4821,icon:"🧠",color:G.navy,desc:"A place to process without judgment."},
  {name:"Army Veterans",members:12304,icon:"⭐",color:G.army,desc:"All things green."},
  {name:"Combat Veterans",members:8901,icon:"🎖️",color:G.goldDim,desc:"Brothers and sisters who've seen it."},
  {name:"Disabled Vets Network",members:6234,icon:"♿",color:G.marines,desc:"Navigate VA, claims, and daily life."},
  {name:"Women Veterans",members:3412,icon:"👊",color:G.af,desc:"Your service is real. Full stop."},
  {name:"Vietnam Era Vets",members:2871,icon:"🕊️",color:G.coast,desc:"For those who came first."},
  {name:"OIF/OEF Veterans",members:9102,icon:"🏜️",color:G.goldDim,desc:"Iraq and Afghanistan community."},
  {name:"Sober Vets",members:1842,icon:"💪",color:G.gbr,desc:"Recovery is strength."},
];

const WISHES_DATA=[
  {id:1,name:"Robert K.",av:"R",ci:4,branch:"Army Ranger · 100% Disabled",
   wish:"Take my twin daughters to Disney World",story:"Lost both legs in Kandahar in 2011. My girls have never been.",goal:3200,raised:2480},
  {id:2,name:"Alicia M.",av:"A",ci:3,branch:"Air Force · PTSD & TBI",
   wish:"Attend a hometown NFL game with my son",story:"My son has been my rock through recovery.",goal:800,raised:615},
  {id:3,name:"Jorge V.",av:"J",ci:2,branch:"Marines · 2004–2011",
   wish:"Fishing trip with my dad before he can't travel",story:"Dad has early Parkinson's. We've talked about this trip for years.",goal:1200,raised:340},
];

const RESOURCES_DATA=[
  {icon:"🏥",label:"VA Healthcare",desc:"Enroll or manage VA health benefits",bg:"rgba(26,58,110,.4)"},
  {icon:"📋",label:"File a Disability Claim",desc:"Step-by-step service connection guide",bg:"rgba(74,124,63,.3)"},
  {icon:"🏠",label:"Housing Assistance",desc:"HUD-VASH, emergency housing, homebuying",bg:"rgba(139,0,0,.3)"},
  {icon:"🎓",label:"GI Bill & Education",desc:"Maximize your education benefits",bg:"rgba(212,160,23,.1)"},
  {icon:"🛒",label:"Daily Help",desc:"Groceries, rides, volunteers near you",bg:"rgba(45,43,94,.4)"},
  {icon:"⚖️",label:"Legal Aid",desc:"Free legal resources for veterans",bg:"rgba(200,90,0,.2)"},
  {icon:"💊",label:"Mental Health",desc:"VA mental health, peer support, therapy",bg:"rgba(100,50,120,.3)"},
  {icon:"💼",label:"Employment Help",desc:"Resume, jobs, transition support",bg:"rgba(28,79,138,.3)"},
];

const EVENTS_DATA=[
  {id:1,title:"Coffee & Civvies",date:"Sat, May 18 · 0900",loc:"Dorchester, MA",attending:12,type:"Meetup"},
  {id:2,title:"PT at the Park",date:"Sun, May 19 · 0700",loc:"Franklin Park",attending:8,type:"Fitness"},
  {id:3,title:"VA Claims Workshop",date:"Wed, May 22 · 1300",loc:"Virtual",attending:45,type:"Workshop"},
  {id:4,title:"Vet BBQ & Cornhole",date:"Sat, May 25 · 1200",loc:"South Boston",attending:31,type:"Social"},
];

const NAV=[
  {id:"feed",label:"Home",icon:"⌂",section:"COMMUNITY"},
  {id:"sitrep",label:"SITREP",icon:"🛡",section:"COMMUNITY"},
  {id:"smokePit",label:"Smoke Pit",icon:"💨",section:"COMMUNITY"},
  {id:"messages",label:"Messages",icon:"✉",badge:3,section:"COMMUNITY"},
  {id:"groups",label:"Groups",icon:"👥",section:"COMMUNITY"},
  {id:"motorpool",label:"Motorpool",icon:"🔧",section:"COMMUNITY"},
  {id:"events",label:"Events",icon:"📅",section:"COMMUNITY"},
  {id:"dashboard",label:"Dashboard",icon:"📊",section:"MY STUFF"},
  {id:"wishes",label:"Wishes",icon:"⭐",section:"MY STUFF"},
  {id:"jobs",label:"Jobs",icon:"💼",section:"MY STUFF"},
  {id:"resources",label:"Resources",icon:"📚",section:"SUPPORT"},
  {id:"helpNow",label:"Help Now",icon:"🆘",section:"SUPPORT"},
  {id:"profile",label:"Profile",icon:"👤",section:"ACCOUNT"},
  {id:"settings",label:"Settings",icon:"⚙",section:"ACCOUNT"},
  {id:"verify",label:"Get Verified",icon:"✅",section:"ACCOUNT"},
  {id:"guidelines",label:"Guidelines",icon:"📜",section:"ACCOUNT"},
];
const LOCKED=["feed","sitrep","smokePit","messages","groups","motorpool","events","dashboard","wishes","jobs"];

// ── PRIMITIVES ────────────────────────────────────────────────
function Av({letter,ci,size=40,round=false}){
  return(
    <div style={{width:size,height:size,borderRadius:round?"50%":4,
      background:ci===-1?`linear-gradient(135deg,${G.gold},#4a2800)`:avc(ci),
      display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:size*.38,fontWeight:700,color:"#fff",fontFamily:Fd,
      letterSpacing:.5,flexShrink:0,border:"1px solid rgba(212,160,23,.14)"}}>
      {ci===-1?<span style={{color:"#080806",fontSize:size*.5}}>+</span>:letter}
    </div>
  );
}

function GR(){
  return(
    <div style={{display:"flex",alignItems:"center",gap:8,margin:"4px 0 14px"}}>
      <div style={{flex:1,height:1,background:`linear-gradient(90deg,transparent,${G.bg2})`}}/>
      <span style={{color:G.goldDim,fontSize:10}}>✦</span>
      <div style={{flex:1,height:1,background:`linear-gradient(90deg,${G.bg2},transparent)`}}/>
    </div>
  );
}

function Ring({pct,size=52,color=G.gold}){
  const r=20,circ=2*Math.PI*r,dash=circ*(1-pct/100);
  return(
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={G.border} strokeWidth={3}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={3}
        strokeDasharray={circ} strokeDashoffset={dash} strokeLinecap="round"
        style={{transform:"rotate(-90deg)",transformOrigin:`${size/2}px ${size/2}px`,transition:"stroke-dashoffset .6s"}}/>
      <text x={size/2} y={size/2+1} textAnchor="middle" dominantBaseline="middle"
        fill={color} fontSize={10} fontFamily={Fd} fontWeight={700}>{pct}%</text>
    </svg>
  );
}

function Crisis({compact=false}){
  return(
    <div className="crisis-bar" style={{background:"#180808",border:"1px solid #7f1d1d",borderRadius:4,
      padding:compact?"8px 12px":"10px 14px",display:"flex",alignItems:"center",gap:10,
      marginBottom:compact?0:12}}>
      <span style={{fontSize:compact?16:20}}>🆘</span>
      <div>
        <div style={{color:"#fca5a5",fontSize:compact?13:17,fontWeight:900,fontFamily:Fd,letterSpacing:1}}>988 · Press 1</div>
        <div style={{color:"#fca5a5",fontSize:compact?10:11,opacity:.8,fontFamily:Fd,letterSpacing:.5}}>Veterans Crisis Line · 24/7 · Free · Confidential</div>
      </div>
    </div>
  );
}

function VGate({reason,onGoVerify}){
  return(
    <div style={{padding:"50px 28px",textAlign:"center"}} className="fade-up">
      <div style={{width:64,height:64,borderRadius:4,margin:"0 auto 18px",
        background:`linear-gradient(135deg,${G.goldDim},#1a1200)`,
        display:"flex",alignItems:"center",justifyContent:"center",
        border:`1px solid ${G.bg2}`,fontSize:28}}>🔒</div>
      <div style={{fontSize:20,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Verified Veterans Only</div>
      <div style={{fontSize:13,color:G.sub,maxWidth:320,margin:"0 auto 24px",lineHeight:1.7}}>
        {reason||"This section is for verified veterans."} Verify your service to unlock full access.
      </div>
      <button className="btn-gold" style={B.gold} onClick={onGoVerify}>✦ Verify My Service →</button>
    </div>
  );
}

// ── SIDEBAR ───────────────────────────────────────────────────
function Sidebar({page,setPage,sitrep,verified,missionDone,missionTotal}){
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

// ── RIGHT PANEL ───────────────────────────────────────────────
function RPanel({setPage,verified,onGoVerify}){
  return(
    <div style={{width:282,padding:14,flexShrink:0,position:"sticky",top:0,height:"100vh",overflowY:"auto"}}>
      <Crisis/>
      {!verified&&(
        <div style={{...C,background:G.gf,border:`1px solid ${G.gb}`,marginBottom:12}}>
          <div style={{fontSize:11,fontWeight:700,fontFamily:Fd,letterSpacing:1.5,color:G.gold,marginBottom:5}}>🔒 VERIFY TO UNLOCK</div>
          <div style={{fontSize:12,color:G.sub,marginBottom:10,lineHeight:1.5}}>Feed, Motorpool, Jobs, and community require verification.</div>
          <button className="btn-gold" style={{...B.gold,width:"100%"}} onClick={onGoVerify}>Get Verified →</button>
        </div>
      )}
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>MISSION CONTROL</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:10}}>
          {[["80%","VA Claim","Evidence"],["May 22","Appt.","VA Boston"],["63°","Weather","Boston"]].map(([v,l,s])=>(
            <div key={l} style={{background:G.surface,border:`1px solid ${G.border}`,borderRadius:3,padding:"8px 6px",textAlign:"center"}}>
              <div style={{fontSize:14,fontWeight:700,fontFamily:Fd,color:G.gold,marginBottom:1}}>{v}</div>
              <div style={{fontSize:10,fontFamily:Fd,letterSpacing:.5}}>{l}</div>
              <div style={{fontSize:9,color:G.muted}}>{s}</div>
            </div>
          ))}
        </div>
        <div style={{fontSize:10,letterSpacing:1.5,color:G.muted,fontFamily:Fd,marginBottom:6}}>UPCOMING EVENTS</div>
        {EVENTS_DATA.slice(0,2).map(e=>(
          <div key={e.id} style={{display:"flex",gap:8,alignItems:"center",padding:"5px 0",borderBottom:`1px solid ${G.border}`}}>
            <span style={{fontSize:14}}>📅</span>
            <div style={{flex:1}}>
              <div style={{fontSize:11,fontWeight:700,fontFamily:Fd}}>{e.title}</div>
              <div style={{fontSize:10,color:G.muted}}>{e.date}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="ch" style={{...C,background:"rgba(74,124,63,.08)",cursor:"pointer"}} onClick={()=>setPage("motorpool")}>
        <div style={{fontSize:11,letterSpacing:2,color:"#5cad52",fontFamily:Fd,marginBottom:5}}>🔧 MOTORPOOL</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:5}}>Vet-to-vet. No BS.</div>
        <div style={{fontSize:17,fontWeight:700,fontFamily:Fd,color:G.gold}}>1,993 active listings</div>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>✦ SUGGESTED GROUPS</div>
        {GROUPS_DATA.slice(0,3).map(g=>(
          <div key={g.name} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <div style={{display:"flex",alignItems:"center",gap:7}}>
              <span style={{fontSize:13}}>{g.icon}</span>
              <span style={{fontSize:12,color:G.sub}}>{g.name}</span>
            </div>
            <span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd,fontWeight:700}} onClick={()=>setPage("groups")}>Join</span>
          </div>
        ))}
      </div>
      <div style={{fontSize:10,color:G.muted,lineHeight:1.8,fontFamily:Fd,letterSpacing:.5}}>
        <div style={{color:G.goldDim,marginBottom:1}}>POST DUTY · POSTDUTYBATTLE.COM</div>
        <div>Built for veterans, by veterans. © 2026</div>
        <div style={{marginTop:5,display:"flex",flexWrap:"wrap",gap:"2px 8px"}}>
          {BRANCHES.map(b=><span key={b} style={{color:BC[b],fontSize:9}}>{b}</span>)}
        </div>
      </div>
    </div>
  );
}

// ── FEED PAGE ─────────────────────────────────────────────────
function FeedPage({verified,onGoVerify,setPage}){
  const [sitrep,setSitrep]=useState("managing");
  const [tab,setTab]=useState("For You");
  const [posts,setPosts]=useState(FEED_POSTS);
  const [liked,setLiked]=useState({});
  const [postText,setPostText]=useState("");
  const [postType,setPostType]=useState("standard");
  const [changing,setChanging]=useState(false);
  if(!verified) return <VGate reason="The feed is for verified veterans only." onGoVerify={onGoVerify}/>;
  const si=SITREP_OPTS.find(s=>s.id===sitrep);
  const tcol={sitrep:G.gold,backup:G.red,resource:G.af,rally:G.gbr};
  return(
    <div>
      {/* Stories */}
      <div style={{display:"flex",gap:12,padding:"13px 16px",overflowX:"auto",borderBottom:`1px solid ${G.border}`}}>
        {STORIES.map(s=>(
          <div key={s.id} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,cursor:"pointer",flexShrink:0}}>
            <div className="story-ring" style={{padding:2,borderRadius:"50%",border:`2px solid ${s.add?G.goldDim:G.bg2}`,transition:"border-color .15s"}}>
              <Av letter={s.av} ci={s.ci} size={42} round/>
            </div>
            <span style={{fontSize:10,color:G.sub,whiteSpace:"nowrap",maxWidth:50,overflow:"hidden",textOverflow:"ellipsis"}}>{s.name}</span>
          </div>
        ))}
      </div>
      {/* SITREP + Mission widgets */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,padding:"12px 14px",
        borderBottom:`1px solid ${G.border}`,background:`linear-gradient(180deg,${G.gf} 0%,transparent 100%)`}}>
        <div style={{...C,padding:"10px 12px",marginBottom:0}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
            <div style={{width:26,height:26,borderRadius:3,background:`${si.color}22`,
              display:"flex",alignItems:"center",justifyContent:"center",
              border:`1px solid ${si.color}44`,fontSize:13}}>🛡</div>
            <div>
              <div style={{fontSize:9,letterSpacing:1.5,textTransform:"uppercase",color:G.muted,fontFamily:Fd}}>SITREP</div>
              <div style={{fontSize:12,fontWeight:700,fontFamily:Fd,letterSpacing:1,color:si.color}}>{si.label}</div>
            </div>
          </div>
          <div style={{fontSize:11,color:G.sub,marginBottom:5,lineHeight:1.4}}>{si.desc}</div>
          {!changing
            ?<span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd}} onClick={()=>setChanging(true)}>Change</span>
            :<select style={{...sel,padding:"3px 6px",fontSize:11,marginTop:2}} value={sitrep}
               onChange={e=>{setSitrep(e.target.value);setChanging(false);}}>
               {SITREP_OPTS.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}
             </select>}
        </div>
        <div style={{...C,padding:"10px 12px",marginBottom:0}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div>
              <div style={{fontSize:9,letterSpacing:1.5,textTransform:"uppercase",color:G.muted,fontFamily:Fd,marginBottom:3}}>DAILY MISSION</div>
              <div style={{fontSize:11,color:G.sub,lineHeight:1.5,marginBottom:4}}>Check in, help one vet, get one thing done.</div>
              <div style={{fontSize:11,color:"#5cad52",fontFamily:Fd}}>2/3 completed</div>
            </div>
            <Ring pct={67} size={42}/>
          </div>
        </div>
      </div>
      {/* Quick actions */}
      <div style={{display:"flex",gap:8,padding:"11px 14px",borderBottom:`1px solid ${G.border}`,overflowX:"auto"}}>
        {[["✅","Check In","checkins"],["🆘","Need Backup","helpNow"],["📚","Resources","resources"],["📋","VA Claims","resources"],["📅","Events","events"]].map(([ic,lb,pg])=>(
          <div key={lb} className="ch" onClick={()=>setPage(pg)} style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:3,
            padding:"7px 11px",background:G.card,border:`1px solid ${G.bg2}`,
            borderRadius:4,cursor:"pointer",flexShrink:0,minWidth:60,transition:"all .15s"}}>
            <span style={{fontSize:17}}>{ic}</span>
            <span style={{fontSize:10,color:G.sub,fontFamily:Fd,letterSpacing:.5,textTransform:"uppercase",whiteSpace:"nowrap"}}>{lb}</span>
          </div>
        ))}
      </div>
      {/* Compose */}
      <div style={{padding:"12px 14px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{display:"flex",gap:10,marginBottom:9}}>
          <Av letter="G" ci={0} size={36} round/>
          <textarea style={{...inp,borderRadius:20,flex:1,resize:"none",minHeight:38,padding:"8px 14px"}}
            placeholder="What's on your mind, brother?"
            value={postText} onChange={e=>setPostText(e.target.value)} rows={postText.length>60?3:1}/>
        </div>
        <div style={{display:"flex",gap:6,alignItems:"center",marginLeft:46,flexWrap:"wrap"}}>
          {POST_TYPES.map(t=>(
            <button key={t.id} onClick={()=>setPostType(t.id)} style={{
              background:postType===t.id?`${t.color||G.gold}18`:"transparent",
              border:`1px solid ${postType===t.id?(t.color||G.gold):G.border}`,
              borderRadius:3,padding:"4px 9px",fontSize:11,
              color:postType===t.id?(t.color||G.gold):G.sub,
              cursor:"pointer",fontFamily:Fb,transition:"all .15s"}}>
              {t.icon} {t.label}
            </button>
          ))}
          {postText.trim()&&<button className="btn-gold" style={{...B.gold,padding:"5px 14px",marginLeft:"auto"}} onClick={()=>{
            setPosts(p=>[{id:Date.now(),name:"Grunt 03",handle:"@grunt03",branch:"US Army",era:"",
              av:"G",ci:0,time:"just now",type:postType,text:postText,
              r:{like:0,fire:0,heart:0},comments:0,shares:0,tags:[],image:null},...p]);
            setPostText("");
          }}>Post</button>}
        </div>
      </div>
      {/* Tabs */}
      <div style={{display:"flex",alignItems:"center",borderBottom:`1px solid ${G.border}`,padding:"0 14px"}}>
        {["For You","Following","Local","Groups","Latest"].map(t=>(
          <button key={t} className={`tab-btn${tab===t?" active":""}`} onClick={()=>setTab(t)} style={{
            background:"none",border:"none",borderBottom:"2px solid transparent",
            padding:"10px 11px",fontSize:11,color:tab===t?G.gold:G.sub,
            cursor:"pointer",fontFamily:Fd,letterSpacing:.5,textTransform:"uppercase",transition:"all .15s"}}>
            {t}
          </button>
        ))}
        <button style={{marginLeft:"auto",background:"none",border:"none",cursor:"pointer",fontSize:16,color:G.sub,padding:"8px"}}>⚙</button>
      </div>
      {/* Posts */}
      {posts.map(p=>{
        const tc=tcol[p.type];
        const tm=POST_TYPES.find(t=>t.id===p.type);
        return(
          <div key={p.id} className="ch" style={{
            padding:"13px 14px 10px",borderBottom:`1px solid ${G.border}`,transition:"background .12s",
            borderLeft:tc?`3px solid ${tc}`:"3px solid transparent"}}>
            <div style={{display:"flex",gap:10}}>
              <Av letter={p.av} ci={p.ci} size={40} round/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3,flexWrap:"wrap"}}>
                  <span style={{fontSize:14,fontWeight:700,fontFamily:Fd,letterSpacing:.5}}>{p.name}</span>
                  <span style={VB}>✓ VET</span>
                  {tm&&p.type!=="standard"&&<span style={{fontSize:10,background:`${tc}18`,color:tc,
                    border:`1px solid ${tc}44`,borderRadius:2,padding:"1px 6px",fontFamily:Fd,letterSpacing:.5}}>
                    {tm.icon} {tm.label.toUpperCase()}</span>}
                  <span style={{fontSize:11,color:G.sub}}>{p.branch}{p.era?` · ${p.era}`:""}</span>
                  <span style={{marginLeft:"auto",fontSize:11,color:G.muted}}>{p.time}</span>
                  <button style={{background:"none",border:"none",cursor:"pointer",color:G.muted,fontSize:16,padding:0}}>⋯</button>
                </div>
                {p.loc&&<div style={{fontSize:11,color:G.muted,marginBottom:4}}>📍 {p.loc}</div>}
                <div style={{fontSize:14,lineHeight:1.7,color:"#ccc4a8",marginBottom:10,whiteSpace:"pre-line"}}>{p.text}</div>
                {p.image&&<img src={p.image} alt="" style={{width:"100%",maxHeight:200,objectFit:"cover",borderRadius:4,marginBottom:10,border:`1px solid ${G.border}`}}/>}
                {p.tags.length>0&&<div style={{marginBottom:8}}>{p.tags.map(t=><span key={t} style={{color:G.gold,fontSize:12,marginRight:8}}>#{t}</span>)}</div>}
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:5}}>
                  <div style={{display:"flex",alignItems:"center",gap:4}}>
                    <span>👍</span><span>🔥</span><span>❤️</span>
                    <span style={{fontSize:12,color:G.sub,marginLeft:4}}>{p.r.like+p.r.fire+p.r.heart}</span>
                  </div>
                  <div style={{fontSize:11,color:G.muted}}>{p.comments} Comments · {p.shares} Shares</div>
                </div>
                <div style={{...DIV,margin:"5px 0"}}/>
                <div style={{display:"flex",gap:2}}>
                  {[["👍","Like",()=>setLiked(l=>({...l,[p.id]:!l[p.id]})),!!liked[p.id]],
                    ["💬","Comment",null,false],["↺","Repost",null,false],["↗","Share",null,false]].map(([ic,lb,fn,active])=>(
                    <button key={lb} className="post-action" onClick={fn} style={{
                      flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:4,
                      background:"none",border:"none",cursor:"pointer",padding:"5px 3px",
                      fontSize:12,color:active?G.gold:G.sub,fontFamily:Fb,borderRadius:3,transition:"color .12s"}}>
                      <span style={{fontSize:14}}>{ic}</span><span>{lb}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── SITREP PAGE ───────────────────────────────────────────────
function SitrepPage(){
  const [current,setCurrent]=useState("managing");
  const [done,setDone]=useState([true,false,false]);
  const missions=["Check in today","Help one vet","Get one thing done"];
  return(
    <div style={{padding:18}} className="fade-up">
      <div style={{fontSize:24,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>SITREP</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:16,lineHeight:1.6}}>How are you doing today — honestly?</div>
      <GR/>
      <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
        {SITREP_OPTS.map(o=>(
          <div key={o.id} className="ch" onClick={()=>setCurrent(o.id)} style={{
            ...C,marginBottom:0,cursor:"pointer",
            border:current===o.id?`1px solid ${o.color}`:`1px solid ${G.bg2}`,
            background:current===o.id?`${o.color}0d`:G.card}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontSize:14,fontWeight:700,fontFamily:Fd,letterSpacing:1,color:current===o.id?o.color:G.sub}}>{o.label}</div>
                <div style={{fontSize:12,color:G.sub,marginTop:2}}>{o.desc}</div>
              </div>
              {current===o.id&&<span style={{color:o.color,fontSize:18}}>✓</span>}
            </div>
          </div>
        ))}
      </div>
      <div style={{...C,marginBottom:16}}>
        <div style={{fontSize:11,letterSpacing:2,textTransform:"uppercase",color:G.gold,fontFamily:Fd,marginBottom:12}}>DAILY MISSION</div>
        {missions.map((m,i)=>(
          <div key={m} onClick={()=>setDone(d=>{const n=[...d];n[i]=!n[i];return n;})} style={{
            display:"flex",alignItems:"center",gap:10,padding:"8px 0",
            borderBottom:i<2?`1px solid ${G.border}`:"none",cursor:"pointer"}}>
            <div style={{width:20,height:20,borderRadius:2,border:`2px solid ${done[i]?G.gold:G.border}`,
              background:done[i]?G.gold:"transparent",display:"flex",alignItems:"center",
              justifyContent:"center",fontSize:11,color:"#080806",fontWeight:900,transition:"all .15s",flexShrink:0}}>
              {done[i]?"✓":""}
            </div>
            <span style={{fontSize:13,color:done[i]?G.sub:G.text,textDecoration:done[i]?"line-through":"none"}}>{m}</span>
          </div>
        ))}
      </div>
      <Crisis/>
    </div>
  );
}

// ── SMOKE PIT ─────────────────────────────────────────────────
function SmokePitPage({verified,onGoVerify}){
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

// ── MESSAGES ──────────────────────────────────────────────────
function MessagesPage({verified,onGoVerify}){
  if(!verified) return <VGate reason="Messages are for verified veterans only." onGoVerify={onGoVerify}/>;
  const convos=[
    {name:"DocSinister",preview:"Thanks brother, sending forms...",time:"2m",unread:2,av:"D",ci:1},
    {name:"Hawk22",preview:"Dallas meetup set for Saturday",time:"1h",unread:0,av:"H",ci:3},
    {name:"Redleg",preview:"Check out this VA resource",time:"3h",unread:1,av:"R",ci:4},
  ];
  const [active,setActive]=useState(convos[0]);
  const [msg,setMsg]=useState("");
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:12}}>Messages</div>
      <GR/>
      <div style={{display:"flex",gap:12}}>
        <div style={{width:195,flexShrink:0}}>
          {convos.map(c=>(
            <div key={c.name} className="ch" onClick={()=>setActive(c)} style={{
              ...C,cursor:"pointer",marginBottom:8,
              border:active.name===c.name?`1px solid ${G.gold}`:`1px solid ${G.bg2}`,
              background:active.name===c.name?G.gf:G.card}}>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <Av letter={c.av} ci={c.ci} size={34} round/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:700,fontFamily:Fd}}>{c.name}</div>
                  <div style={{fontSize:11,color:G.muted,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.preview}</div>
                </div>
                {c.unread>0&&<div style={{background:G.red,color:"#fff",borderRadius:"50%",width:16,height:16,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700}}>{c.unread}</div>}
              </div>
            </div>
          ))}
        </div>
        <div style={{flex:1,...C,display:"flex",flexDirection:"column",minHeight:280}}>
          <div style={{fontWeight:700,fontFamily:Fd,letterSpacing:1,marginBottom:12,color:G.gold,
            borderBottom:`1px solid ${G.border}`,paddingBottom:10}}>{active.name}</div>
          <div style={{flex:1,color:G.muted,fontSize:13,fontStyle:"italic"}}>Conversation with {active.name} appears here.</div>
          <div style={{display:"flex",gap:8,marginTop:12}}>
            <input style={{...inp,flex:1}} value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Send a message..."/>
            <button className="btn-gold" style={B.gold} onClick={()=>setMsg("")}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── GROUPS ────────────────────────────────────────────────────
function GroupsPage({verified,onGoVerify}){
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

// ── MOTORPOOL ─────────────────────────────────────────────────
function MotorpoolPage({verified,onGoVerify}){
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

// ── EVENTS ────────────────────────────────────────────────────
function EventsPage(){
  const tc={Meetup:G.navy,Fitness:G.gbr,Workshop:G.gold,Social:G.coast};
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
        <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase"}}>Events</div>
        <button className="btn-gold" style={{...B.gold,padding:"6px 14px"}}>+ Create</button>
      </div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Meetups, workshops, and vet gatherings near you.</div>
      <GR/>
      <input style={{...inp,marginBottom:14}} placeholder="Search events..."/>
      {EVENTS_DATA.map(e=>(
        <div key={e.id} className="ch" style={{...C,display:"flex",gap:12,alignItems:"flex-start"}}>
          <div style={{width:44,height:44,borderRadius:4,background:`${tc[e.type]||G.goldDim}22`,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0,
            border:`1px solid ${tc[e.type]||G.goldDim}44`}}>📅</div>
          <div style={{flex:1}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:3}}>
              <div style={{fontSize:14,fontWeight:700,fontFamily:Fd,letterSpacing:.5}}>{e.title}</div>
              <span style={{fontSize:10,background:`${tc[e.type]||G.goldDim}18`,color:tc[e.type]||G.goldDim,
                border:`1px solid ${tc[e.type]||G.goldDim}44`,borderRadius:2,padding:"2px 7px",
                fontFamily:Fd,letterSpacing:.5}}>{e.type}</span>
            </div>
            <div style={{fontSize:12,color:G.sub,marginBottom:1}}>{e.date}</div>
            <div style={{fontSize:12,color:G.muted,marginBottom:8}}>📍 {e.loc}</div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{display:"flex"}}>
                {[0,1,2].map(i=><div key={i} style={{width:20,height:20,borderRadius:"50%",background:avc(i),
                  border:`2px solid ${G.card}`,marginLeft:i?-5:0,fontSize:9,
                  display:"flex",alignItems:"center",justifyContent:"center",fontFamily:Fd,color:"#fff"}}>
                  {["G","D","V"][i]}</div>)}
              </div>
              <span style={{fontSize:11,color:G.sub}}>+{e.attending} attending</span>
              <button className="btn-outline" style={{...B.outline,padding:"4px 12px",fontSize:11,marginLeft:"auto"}}>RSVP</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── DASHBOARD ─────────────────────────────────────────────────
function DashboardPage({verified,onGoVerify}){
  if(!verified) return <VGate reason="Dashboard is for verified veterans." onGoVerify={onGoVerify}/>;
  const [vics,setVics]=useState(["Got out of bed","Made a call I'd been avoiding"]);
  const [nv,setNv]=useState("");
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Dashboard</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Your personal ops center.</div>
      <GR/>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>TODAY AT A GLANCE</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {[["80%","VA Claim","Evidence phase"],["May 22","Appt.","VA Boston"],["63°F","Weather","Boston, MA"]].map(([v,l,s])=>(
            <div key={l} style={{background:G.surface,border:`1px solid ${G.border}`,borderRadius:3,padding:"10px 8px",textAlign:"center"}}>
              <div style={{fontSize:16,fontWeight:700,fontFamily:Fd,color:G.gold,marginBottom:1}}>{v}</div>
              <div style={{fontSize:11,fontFamily:Fd,letterSpacing:.5}}>{l}</div>
              <div style={{fontSize:10,color:G.muted}}>{s}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>CLAIM TRACKER</div>
        <div style={{fontSize:15,fontWeight:700,fontFamily:Fd,marginBottom:4}}>Disability Rating Appeal</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:10}}>Currently: 60% · Evidence phase · Submitted Jan 14</div>
        {["Filed","In Review","Evidence Requested","Decision Pending","Approved"].map((s,i)=>(
          <div key={s} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
            <div style={{width:20,height:20,borderRadius:"50%",
              background:i<=2?G.gold:G.border,display:"flex",alignItems:"center",
              justifyContent:"center",fontSize:10,color:i<=2?"#080806":"transparent",fontWeight:900,flexShrink:0}}>
              {i<=2?"✓":i+1}
            </div>
            <span style={{fontSize:12,color:i<=2?G.text:G.muted,fontWeight:i===2?700:400}}>{s}</span>
            {i===2&&<span style={{fontSize:10,color:G.gold,fontFamily:Fd,letterSpacing:.5}}>← CURRENT</span>}
          </div>
        ))}
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>DOCUMENT VAULT 🔒</div>
        {["DD-214 (Discharge Papers)","VA Rating Letter","Medical Records Summary"].map(d=>(
          <div key={d} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid ${G.border}`}}>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <span style={{fontSize:16}}>📄</span><span style={{fontSize:12}}>{d}</span>
            </div>
            <span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd}}>View</span>
          </div>
        ))}
        <button className="btn-outline" style={{...B.outline,marginTop:10,width:"100%"}}>+ Upload Document</button>
      </div>
      <div style={C}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:10}}>VICTORY TRACKER</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:10}}>Small wins count. Log them.</div>
        {vics.map((v,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${G.border}`}}>
            <span style={{color:G.gold,fontSize:14}}>★</span>
            <span style={{fontSize:12,color:"#ccc4a8"}}>{v}</span>
          </div>
        ))}
        <div style={{display:"flex",gap:8,marginTop:10}}>
          <input style={{...inp,flex:1}} placeholder="Log a victory..." value={nv} onChange={e=>setNv(e.target.value)}/>
          <button className="btn-gold" style={{...B.gold,padding:"8px 14px"}} onClick={()=>{if(nv.trim()){setVics(v=>[...v,nv]);setNv("");}}}>Add</button>
        </div>
      </div>
    </div>
  );
}

// ── WISHES ────────────────────────────────────────────────────
function WishesPage({verified,onGoVerify}){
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

// ── JOBS ──────────────────────────────────────────────────────
function JobsPage({verified,onGoVerify}){
  if(!verified) return <VGate reason="The job board is for verified veterans." onGoVerify={onGoVerify}/>;
  const jobs=[
    {id:1,title:"Operations Manager",company:"Patriot Logistics",loc:"Remote",type:"Full-Time",badge:"Veteran Owned",bc:G.gold},
    {id:2,title:"Security Specialist",company:"Shield Defense Group",loc:"San Antonio, TX",type:"Full-Time",badge:"Actively Hiring Vets",bc:G.gbr},
    {id:3,title:"Project Coordinator",company:"BuildRight Construction",loc:"Phoenix, AZ",type:"Full-Time",badge:"Veteran Friendly",bc:G.goldLt},
    {id:4,title:"Logistics Analyst",company:"Apex Supply Chain",loc:"Remote",type:"Full-Time",badge:"Veteran Owned",bc:G.gold},
  ];
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Job Board</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Employers serious about hiring warriors.</div>
      <GR/>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <input style={{...inp,flex:1}} placeholder="Search jobs, skills, companies..."/>
        <button className="btn-gold" style={{...B.gold,padding:"8px 14px"}}>Search</button>
      </div>
      {jobs.map(j=>(
        <div key={j.id} className="ch" style={C}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
            <div>
              <div style={{fontSize:15,fontWeight:700,fontFamily:Fd,letterSpacing:.5,marginBottom:2}}>{j.title}</div>
              <div style={{fontSize:12,color:G.sub}}>{j.company} · {j.loc}</div>
            </div>
            <span style={{fontSize:10,background:`${j.bc}18`,color:j.bc,border:`1px solid ${j.bc}44`,
              borderRadius:2,padding:"3px 8px",fontWeight:700,fontFamily:Fd,letterSpacing:.5}}>{j.badge}</span>
          </div>
          <span style={TG}>{j.type}</span>
          <div style={{marginTop:8}}>
            <button className="btn-outline" style={B.outline}>Apply Now</button>
          </div>
        </div>
      ))}
      <div style={{...C,textAlign:"center",border:`1px solid ${G.gb}`}}>
        <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:1,marginBottom:5}}>HIRING VETERANS?</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:12}}>Post jobs and reach verified veteran talent.</div>
        <button className="btn-gold" style={B.gold}>Post a Job</button>
      </div>
    </div>
  );
}

// ── RESOURCES ─────────────────────────────────────────────────
function ResourcesPage(){
  const [zip,setZip]=useState("");
  return(
    <div style={{padding:16}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Resources</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14}}>Everything you need — no more searching alone.</div>
      <Crisis/>
      <GR/>
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        <input style={{...inp,flex:1}} placeholder="Enter ZIP for local resources..." value={zip} onChange={e=>setZip(e.target.value)}/>
        <button className="btn-gold" style={{...B.gold,padding:"8px 14px"}}>Find</button>
      </div>
      {RESOURCES_DATA.map(r=>(
        <div key={r.label} className="ch" style={{...C,display:"flex",alignItems:"center",gap:12,padding:"12px 14px"}}>
          <div style={{width:42,height:42,borderRadius:4,background:r.bg,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:20,flexShrink:0,border:`1px solid ${G.bg2}`}}>{r.icon}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:.5,marginBottom:2}}>{r.label}</div>
            <div style={{fontSize:11,color:G.sub}}>{r.desc}</div>
          </div>
          <span style={{color:G.goldDim,fontSize:18}}>›</span>
        </div>
      ))}
    </div>
  );
}

// ── HELP NOW ──────────────────────────────────────────────────
function HelpNowPage(){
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

// ── PROFILE ───────────────────────────────────────────────────
function ProfilePage(){
  const skills=["Mechanic","Small Engine","Construction","Welding","Driving","Problem Solver","Leadership","Logistics"];
  return(
    <div className="fade-up">
      <div style={{height:155,background:"linear-gradient(135deg,#1a1200,#2a1600,#0a0500)",
        position:"relative",display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:48,borderBottom:`1px solid ${G.bg2}`}}>
        🌅
        <button className="btn-gold" style={{...B.gold,position:"absolute",top:12,right:12,padding:"6px 14px",fontSize:11}}>Edit Profile</button>
      </div>
      <div style={{padding:"0 16px 14px",borderBottom:`1px solid ${G.bg2}`}}>
        <div style={{display:"flex",alignItems:"flex-end",gap:14,marginTop:-28,marginBottom:10}}>
          <div style={{width:66,height:66,borderRadius:"50%",background:avc(0),
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:26,fontWeight:700,fontFamily:Fd,color:"#fff",
            border:`3px solid ${G.bg}`,flexShrink:0}}>G</div>
          <div style={{paddingBottom:4}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{fontSize:20,fontWeight:700,fontFamily:Fd,letterSpacing:1}}>Grunt 03</div>
              <span style={VB}>✓ VET</span>
            </div>
            <div style={{fontSize:12,color:G.sub}}>@grunt03</div>
          </div>
        </div>
        <div style={{fontSize:12,color:G.sub,marginBottom:4}}>US Army · 11B Infantry · OIF 03-04</div>
        <div style={{fontSize:12,color:G.sub,marginBottom:8}}>📍 Dorchester, MA</div>
        <div style={{fontSize:13,color:"#ccc4a8",marginBottom:12,lineHeight:1.65,fontStyle:"italic"}}>
          "Husband. Father. Veteran. Never above you, never below you, always beside you."
        </div>
        <div style={{display:"flex",gap:22}}>
          {[["341","Posts"],["892","Connections"],["612","Following"]].map(([n,l])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontSize:17,fontWeight:700,fontFamily:Fd,color:G.gold}}>{n}</div>
              <div style={{fontSize:10,color:G.sub,letterSpacing:.5,fontFamily:Fd}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{padding:"13px 16px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:8}}>SKILLS</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {skills.map(s=><span key={s} style={TG}>{s}</span>)}
          <button className="btn-outline" style={{...B.outline,padding:"2px 10px",fontSize:11}}>+ Add</button>
        </div>
      </div>
      <div style={{padding:"13px 16px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:8}}>ABOUT ME</div>
        <div style={{fontSize:13,color:"#ccc4a8",lineHeight:1.7}}>Husband. Father. Veteran. Just trying to help where I can and live right. If I got your six, I got your six.</div>
      </div>
      <div style={{padding:"13px 16px",borderBottom:`1px solid ${G.border}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd}}>MEMORY WALL</div>
          <span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd}}>+ Add</span>
        </div>
        <div style={{...C,background:"rgba(212,160,23,.04)",border:`1px solid ${G.gb}`,textAlign:"center",padding:20}}>
          <div style={{fontSize:13,color:G.sub}}>Honor those who came before. Add a memory or dedicate a post.</div>
        </div>
      </div>
      <div style={{padding:"13px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd}}>TOP SQUAD (5)</div>
          <span style={{fontSize:11,color:G.gold,cursor:"pointer",fontFamily:Fd}}>View All</span>
        </div>
        <div style={{display:"flex",gap:12}}>
          {["DocSinister","Viper6","Hawk22","Redleg","MedEvac"].map((n,i)=>(
            <div key={n} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <Av letter={n[0]} ci={i} size={44} round/>
              <span style={{fontSize:10,color:G.sub}}>{n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── SETTINGS ──────────────────────────────────────────────────
function SettingsPage(){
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

// ── VERIFY ────────────────────────────────────────────────────
function VerifyPage({onVerified}){
  const [method,setMethod]=useState(null);
  const [stage,setStage]=useState("method"); // method | callsign | done
  const [callsign,setCallsign]=useState("");
  const methods=[
    {id:"dd214",icon:"📄",label:"Upload DD-214",desc:"Gold standard — your official discharge papers."},
    {id:"vaid",icon:"🪪",label:"VA ID Card",desc:"Quick verification using your VA-issued ID."},
    {id:"idme",icon:"🔐",label:"ID.me",desc:"Already trusted by the VA. One click."},
  ];
  // Stage: pick your public callsign (after service is verified)
  if(stage==="callsign") return(
    <div style={{padding:"40px 30px"}} className="fade-up">
      <div style={{width:60,height:60,borderRadius:4,margin:"0 auto 18px",
        background:`linear-gradient(135deg,${G.gold},${G.goldDim})`,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:28,boxShadow:"0 0 24px rgba(212,160,23,.35)"}}>✓</div>
      <div style={{fontSize:20,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",textAlign:"center",marginBottom:6}}>Service Verified</div>
      <div style={{fontSize:13,color:G.sub,textAlign:"center",marginBottom:20,lineHeight:1.7}}>
        Your service checks out. Now choose your public callsign \u2014 the name fellow veterans will see. Your legal name stays private.
      </div>
      <GR/>
      <div style={{fontSize:11,letterSpacing:2,color:G.gold,fontFamily:Fd,marginBottom:8}}>YOUR CALLSIGN</div>
      <input style={{...inp,fontSize:16,marginBottom:6}} placeholder="e.g. Grunt 03, DocSinister, Hawk22"
        value={callsign} onChange={e=>setCallsign(e.target.value)} maxLength={24}/>
      <div style={{fontSize:11,color:G.muted,marginBottom:16,lineHeight:1.5}}>
        This is your public display name. You can change it later in Settings. Your verified legal name is never shown to other members.
      </div>
      <button className="btn-gold" style={{...B.gold,width:"100%",padding:"12px",opacity:callsign.trim()?1:.5,cursor:callsign.trim()?"pointer":"default"}}
        onClick={()=>callsign.trim()&&setStage("done")}>Lock In Callsign →</button>
    </div>
  );
  if(stage==="done") return(
    <div style={{padding:"50px 30px",textAlign:"center"}} className="fade-up">
      <div style={{width:72,height:72,borderRadius:4,margin:"0 auto 18px",
        background:`linear-gradient(135deg,${G.gold},${G.goldDim})`,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:36,boxShadow:"0 0 28px rgba(212,160,23,.4)"}}>✓</div>
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Welcome to the Battle.</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:6,lineHeight:1.7}}>You are now a verified veteran. Full access unlocked. Fight On.</div>
      <div style={{fontSize:14,color:G.gold,fontFamily:Fd,letterSpacing:1,marginBottom:24}}>Callsign: {callsign||"\u2014"}</div>
      <button className="btn-gold" style={B.gold} onClick={onVerified}>Enter the Feed →</button>
    </div>
  );
  return(
    <div style={{padding:18}} className="fade-up">
      <div style={{fontSize:22,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Get Verified</div>
      <div style={{fontSize:13,color:G.sub,marginBottom:14,lineHeight:1.7}}>
        Verified veterans receive the ✓ VET badge and full community access. Documents are encrypted and never shared.
      </div>
      <GR/>
      {methods.map(m=>(
        <div key={m.id} className="ch" onClick={()=>setMethod(m.id)} style={{
          ...C,cursor:"pointer",
          border:method===m.id?`1px solid ${G.gold}`:`1px solid ${G.bg2}`,
          background:method===m.id?G.gf:G.card}}>
          <div style={{display:"flex",gap:12,alignItems:"center"}}>
            <span style={{fontSize:26}}>{m.icon}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:700,fontFamily:Fd,letterSpacing:.5,marginBottom:2}}>{m.label}</div>
              <div style={{fontSize:12,color:G.sub}}>{m.desc}</div>
            </div>
            <div style={{width:20,height:20,borderRadius:2,
              border:`2px solid ${method===m.id?G.gold:G.border}`,
              background:method===m.id?G.gold:"transparent",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:11,color:"#080806",fontWeight:900,transition:"all .15s"}}>
              {method===m.id?"✓":""}
            </div>
          </div>
        </div>
      ))}
      {method&&<button className="btn-gold" style={{...B.gold,marginTop:4,width:"100%",padding:"12px"}} onClick={()=>setStage("callsign")}>Continue Verification →</button>}
      <div style={{fontSize:11,color:G.muted,marginTop:10}}>🔒 Documents encrypted. Never shared with third parties.</div>
    </div>
  );
}

// ── GUIDELINES ────────────────────────────────────────────────
function GuidelinesPage(){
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

// ── ONBOARDING ────────────────────────────────────────────────
function OnboardingPage({onComplete}){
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

// ── WELCOME ───────────────────────────────────────────────────
function WelcomePage({onGoAuth,onOnboard}){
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

// ── AUTH ──────────────────────────────────────────────────────
function AuthPage({mode,onDone,onSwitch,onBack}){
  return(
    <div style={{minHeight:"100vh",background:G.bg,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:Fb}}>
      <div style={{width:"100%",maxWidth:380,padding:20}}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{width:54,height:54,borderRadius:"50%",margin:"0 auto 12px",
            background:`radial-gradient(circle at 35% 35%,${G.goldLt},${G.goldDim} 50%,#0a0800)`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:22,border:`2px solid ${G.gold}`,boxShadow:"0 0 22px rgba(212,160,23,.28)"}}>🎖️</div>
          <div style={{fontSize:20,fontWeight:700,fontFamily:Fd,letterSpacing:3,textTransform:"uppercase"}}>
            <span className="gold-shimmer">Post Duty</span>
          </div>
          <div style={{fontSize:9,letterSpacing:3,color:G.muted,marginTop:3,textTransform:"uppercase"}}>postdutybattle.com</div>
        </div>
        <div style={C}>
          <div style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase",color:G.gold,marginBottom:16}}>
            {mode==="login"?"Sign In to the Battle":"Join the Battle"}
          </div>
          {mode==="signup"&&<input style={{...inp,marginBottom:4}} placeholder="Legal Name (must match your DD-214 / VA ID)"/>}
          {mode==="signup"&&<div style={{fontSize:10,color:G.muted,marginBottom:10,lineHeight:1.5}}>🔒 Private. Used only to verify your service \u2014 never shown publicly. You'll pick a public callsign after verification.</div>}
          <input style={{...inp,marginBottom:10}} type="email" placeholder="Email Address"/>
          <input style={{...inp,marginBottom:10}} type="password" placeholder="Password"/>
          {mode==="signup"&&<select style={{...sel,marginBottom:10}}><option>Select Your Branch</option>{BRANCHES.map(b=><option key={b}>{b}</option>)}</select>}
          <button className="btn-gold" style={{...B.gold,width:"100%",padding:"12px",fontSize:13,marginTop:4}} onClick={onDone}>
            {mode==="login"?"Sign In":"Create Account"}
          </button>
          <div style={{textAlign:"center",marginTop:14,fontSize:12,color:G.sub}}>
            {mode==="login"?"No account? ":"Already a member? "}
            <span style={{color:G.gold,cursor:"pointer",fontWeight:700}} onClick={onSwitch}>
              {mode==="login"?"Join Free":"Sign In"}
            </span>
          </div>
        </div>
        <div style={{textAlign:"center",marginTop:12}}>
          <span style={{fontSize:12,color:G.muted,cursor:"pointer"}} onClick={onBack}>← Back</span>
        </div>
      </div>
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────
export default function App(){
  const [screen,setScreen]=useState("welcome");
  const [authMode,setAuthMode]=useState("login");
  const [page,setPage]=useState("feed");
  const [verified,setVerified]=useState(false);
  const [sitrep]=useState("managing");
  const missionDone=2,missionTotal=3;
  const goVerify=()=>{setScreen("app");setPage("verify");};
  const goAuth=m=>{setAuthMode(m);setScreen("auth");};

  if(screen==="onboarding") return <OnboardingPage onComplete={()=>{setScreen("app");setPage("feed");}}/>;
  if(screen==="auth") return(
    <AuthPage mode={authMode}
      onDone={()=>{setScreen("app");setPage("feed");}}
      onSwitch={()=>setAuthMode(m=>m==="login"?"signup":"login")}
      onBack={()=>setScreen("welcome")}/>
  );
  if(screen==="welcome") return <WelcomePage onGoAuth={goAuth} onOnboard={()=>setScreen("onboarding")}/>;

  const props={verified,onGoVerify:goVerify};
  const renderPage=()=>{
    switch(page){
      case"feed":return <FeedPage {...props} setPage={setPage}/>;
      case"sitrep":return <SitrepPage/>;
      case"smokePit":return <SmokePitPage {...props}/>;
      case"messages":return <MessagesPage {...props}/>;
      case"groups":return <GroupsPage {...props}/>;
      case"motorpool":return <MotorpoolPage {...props}/>;
      case"events":return <EventsPage/>;
      case"dashboard":return <DashboardPage {...props}/>;
      case"wishes":return <WishesPage {...props}/>;
      case"jobs":return <JobsPage {...props}/>;
      case"resources":return <ResourcesPage/>;
      case"helpNow":return <HelpNowPage/>;
      case"checkins":return <SitrepPage/>;
      case"profile":return <ProfilePage/>;
      case"settings":return <SettingsPage/>;
      case"verify":return <VerifyPage onVerified={()=>{setVerified(true);setPage("feed");}}/>;
      case"guidelines":return <GuidelinesPage/>;
      default:return <FeedPage {...props} setPage={setPage}/>;
    }
  };
  return(
    <div style={{minHeight:"100vh",background:G.bg,color:G.text,fontFamily:Fb,display:"flex",flexDirection:"column"}}>
      <div style={{background:G.surface,borderBottom:`1px solid ${G.bg2}`,padding:"0 16px",height:50,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        position:"sticky",top:0,zIndex:200,boxShadow:"0 2px 14px rgba(0,0,0,.5)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}} onClick={()=>setScreen("welcome")}>
          <div style={{width:28,height:28,borderRadius:"50%",
            background:`radial-gradient(circle at 35% 35%,${G.goldLt},${G.goldDim} 50%,#0a0800)`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:13,border:`2px solid ${G.gold}`,flexShrink:0}}>🎖️</div>
          <span style={{fontSize:15,fontWeight:700,fontFamily:Fd,letterSpacing:2,textTransform:"uppercase"}}>
            <span className="gold-shimmer">Post Duty</span>
          </span>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <button style={{background:"none",border:"none",cursor:"pointer",color:G.sub,fontSize:17,padding:"4px 6px"}}>🔍</button>
          <div style={{position:"relative"}}>
            <button style={{background:"none",border:"none",cursor:"pointer",color:G.sub,fontSize:17,padding:"4px 6px"}}>🔔</button>
            <div style={{position:"absolute",top:2,right:3,background:G.red,color:"#fff",borderRadius:"50%",
              width:13,height:13,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontWeight:700}}>3</div>
          </div>
          {verified
            ?<span style={{...VB,padding:"4px 10px"}}>✓ VERIFIED</span>
            :<button className="btn-gold" style={{...B.gold,padding:"5px 12px",fontSize:11}} onClick={goVerify}>Verify</button>}
        </div>
      </div>
      <div style={{display:"flex",flex:1,overflow:"hidden"}}>
        <Sidebar page={page} setPage={setPage} sitrep={sitrep} verified={verified} missionDone={missionDone} missionTotal={missionTotal}/>
        <div style={{flex:1,maxWidth:660,borderRight:`1px solid ${G.bg2}`,overflowY:"auto"}}>
          {renderPage()}
        </div>
        <RPanel setPage={setPage} verified={verified} onGoVerify={goVerify}/>
      </div>
    </div>
  );
}
