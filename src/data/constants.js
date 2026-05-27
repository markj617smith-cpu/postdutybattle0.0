// ══ STATIC DATA & CONSTANTS ══
// Placeholder content + app config. Real content arrives via Supabase.

import { G } from "../styles/tokens";

// ── DATA ──────────────────────────────────────────────────────
export const SITREP_OPTS=[
  {id:"solid",label:"SOLID",desc:"Good to go. Let's keep it moving.",color:"#5cad52"},
  {id:"managing",label:"MANAGING",desc:"Holding it together. One day at a time.",color:G.gold},
  {id:"fighting",label:"IN THE FIGHT",desc:"Pushing through. Not backing down.",color:G.af},
  {id:"struggling",label:"STRUGGLING",desc:"It's hard right now. That's okay.",color:G.coast},
  {id:"backup",label:"NEED BACKUP",desc:"Reach out. You are not alone.",color:G.red},
];

export const POST_TYPES=[
  {id:"standard",label:"Post",icon:"✏️"},
  {id:"sitrep",label:"SITREP",icon:"🛡",color:G.gold},
  {id:"backup",label:"Need Backup",icon:"🆘",color:G.red},
  {id:"resource",label:"Resource Signal",icon:"📡",color:G.af},
  {id:"rally",label:"Rally Point",icon:"📍",color:G.gbr},
];

export const STORIES=[
  {id:0,name:"Your Story",av:"+",ci:-1,add:true},
  {id:1,name:"DocSinister",av:"D",ci:1},
  {id:2,name:"Viper6",av:"V",ci:2},
  {id:3,name:"Hawk22",av:"H",ci:3},
  {id:4,name:"Redleg",av:"R",ci:4},
  {id:5,name:"MedEvac",av:"M",ci:0},
];

export const FEED_POSTS=[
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

export const MOTORPOOL_CATS=[
  {id:"services",label:"Services",icon:"🔧",count:642},
  {id:"rides",label:"Rides",icon:"🚗",count:186},
  {id:"work",label:"Work",icon:"💼",count:318},
  {id:"housing",label:"Housing",icon:"🏠",count:223},
  {id:"vetowned",label:"Veteran-Owned",icon:"🏅",count:514},
  {id:"trade",label:"Buy/Sell/Trade",icon:"🔄",count:893},
];

export const MOTORPOOL_LISTINGS=[
  {id:1,title:"Mobile Mechanic",cat:"SERVICES",loc:"Dorchester, MA",dist:"1.2 mi",price:"$100/hr",rating:4.9,reviews:27,av:"M",ci:0,
   desc:"I come to you. Brakes, rotors, oil changes, diagnostics, suspension. Fair prices. Vet owned.",avail:"Weekdays 0800–1800",response:"Within 1 hour"},
  {id:2,title:"Ride to VA Boston",cat:"RIDES",loc:"South Boston",dist:"2.1 mi",price:"Free",rating:5.0,reviews:8,av:"K",ci:2,
   desc:"Running VA runs Tuesdays and Thursdays. No charge for fellow vets.",avail:"Tue & Thu",response:"24 hours"},
  {id:3,title:"Room for Rent",cat:"HOUSING",loc:"Quincy, MA",dist:"4.2 mi",price:"$750/mo",rating:4.8,reviews:5,av:"B",ci:4,
   desc:"Private room, shared kitchen. Quiet house. Vet preferred. Utilities included.",avail:"Available now",response:"48 hours"},
  {id:4,title:"2008 F-150",cat:"BUY/SELL",loc:"Braintree, MA",dist:"6.2 mi",price:"$6,500",rating:null,reviews:null,av:"F",ci:1,
   desc:"145k miles, runs strong. New tires, recent inspection. Selling to upgrade.",avail:null,response:null},
];

export const GROUPS_DATA=[
  {name:"PTSD Support Circle",members:4821,icon:"🧠",color:G.navy,desc:"A place to process without judgment."},
  {name:"Army Veterans",members:12304,icon:"⭐",color:G.army,desc:"All things green."},
  {name:"Combat Veterans",members:8901,icon:"🎖️",color:G.goldDim,desc:"Brothers and sisters who've seen it."},
  {name:"Disabled Vets Network",members:6234,icon:"♿",color:G.marines,desc:"Navigate VA, claims, and daily life."},
  {name:"Women Veterans",members:3412,icon:"👊",color:G.af,desc:"Your service is real. Full stop."},
  {name:"Vietnam Era Vets",members:2871,icon:"🕊️",color:G.coast,desc:"For those who came first."},
  {name:"OIF/OEF Veterans",members:9102,icon:"🏜️",color:G.goldDim,desc:"Iraq and Afghanistan community."},
  {name:"Sober Vets",members:1842,icon:"💪",color:G.gbr,desc:"Recovery is strength."},
];

export const WISHES_DATA=[
  {id:1,name:"Robert K.",av:"R",ci:4,branch:"Army Ranger · 100% Disabled",
   wish:"Take my twin daughters to Disney World",story:"Lost both legs in Kandahar in 2011. My girls have never been.",goal:3200,raised:2480},
  {id:2,name:"Alicia M.",av:"A",ci:3,branch:"Air Force · PTSD & TBI",
   wish:"Attend a hometown NFL game with my son",story:"My son has been my rock through recovery.",goal:800,raised:615},
  {id:3,name:"Jorge V.",av:"J",ci:2,branch:"Marines · 2004–2011",
   wish:"Fishing trip with my dad before he can't travel",story:"Dad has early Parkinson's. We've talked about this trip for years.",goal:1200,raised:340},
];

export const RESOURCES_DATA=[
  {icon:"🏥",label:"VA Healthcare",desc:"Enroll or manage VA health benefits",bg:"rgba(26,58,110,.4)"},
  {icon:"📋",label:"File a Disability Claim",desc:"Step-by-step service connection guide",bg:"rgba(74,124,63,.3)"},
  {icon:"🏠",label:"Housing Assistance",desc:"HUD-VASH, emergency housing, homebuying",bg:"rgba(139,0,0,.3)"},
  {icon:"🎓",label:"GI Bill & Education",desc:"Maximize your education benefits",bg:"rgba(212,160,23,.1)"},
  {icon:"🛒",label:"Daily Help",desc:"Groceries, rides, volunteers near you",bg:"rgba(45,43,94,.4)"},
  {icon:"⚖️",label:"Legal Aid",desc:"Free legal resources for veterans",bg:"rgba(200,90,0,.2)"},
  {icon:"💊",label:"Mental Health",desc:"VA mental health, peer support, therapy",bg:"rgba(100,50,120,.3)"},
  {icon:"💼",label:"Employment Help",desc:"Resume, jobs, transition support",bg:"rgba(28,79,138,.3)"},
];

export const EVENTS_DATA=[
  {id:1,title:"Coffee & Civvies",date:"Sat, May 18 · 0900",loc:"Dorchester, MA",attending:12,type:"Meetup"},
  {id:2,title:"PT at the Park",date:"Sun, May 19 · 0700",loc:"Franklin Park",attending:8,type:"Fitness"},
  {id:3,title:"VA Claims Workshop",date:"Wed, May 22 · 1300",loc:"Virtual",attending:45,type:"Workshop"},
  {id:4,title:"Vet BBQ & Cornhole",date:"Sat, May 25 · 1200",loc:"South Boston",attending:31,type:"Social"},
];

export const NAV=[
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
export const LOCKED=["feed","sitrep","smokePit","messages","groups","motorpool","events","dashboard","wishes","jobs"];
