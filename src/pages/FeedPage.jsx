// ══ FEED PAGE — MOBILE-FIRST ══
// Full-width cards, thumb-friendly actions, immersive dark scrolling.

import { useState } from "react";
import { G, B, Fd, Fb, inp, TG, VB, DIV, avc } from "../styles/tokens";
import { VGate, Crisis } from "../components/Primitives";

const SITREP_OPTS = [
  { id:"solid",    label:"SOLID",       desc:"Good to go.",                  color:"#5cad52" },
  { id:"managing", label:"MANAGING",    desc:"Holding it together.",          color:G.gold   },
  { id:"fighting", label:"IN THE FIGHT",desc:"Pushing through.",             color:"#1c4f8a" },
  { id:"struggling",label:"STRUGGLING", desc:"It's hard right now.",         color:"#c85a00" },
  { id:"backup",   label:"NEED BACKUP", desc:"Reach out. Not alone.",        color:G.red    },
];

const POST_TYPES = [
  { id:"standard", label:"Post",           icon:"✏️" },
  { id:"sitrep",   label:"SITREP",         icon:"🛡",  color:G.gold   },
  { id:"backup",   label:"Need Backup",    icon:"🆘",  color:G.red    },
  { id:"resource", label:"Resource",       icon:"📡",  color:"#1c4f8a"},
  { id:"rally",    label:"Rally Point",    icon:"📍",  color:"#5cad52"},
];

const FEED_POSTS = [
  { id:1, name:"Grunt 03", handle:"@grunt03", branch:"1st Armored Div", era:"Iraq 03-04",
    av:"G", ci:0, time:"10m", loc:"Dorchester, MA", type:"standard",
    text:"Some days are better than others. But the fact you're still here means you've already won battles most people never had to fight.\n\nKeep stacking.",
    image:"https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?w=600&h=260&fit=crop",
    r:{like:89,fire:24,heart:23}, comments:23, shares:12, tags:["Mindset","KeepStacking"] },
  { id:2, name:"DocSinister", handle:"@docsinister", branch:"Navy Corpsman", era:"Afghanistan 10-11",
    av:"D", ci:1, time:"22m", type:"backup",
    text:"Anyone know a good mechanic in San Antonio that won't try to hose a vet? Transmission's slipping and I'm on a fixed income this month.",
    image:null, r:{like:14,fire:3,heart:6}, comments:8, shares:2, tags:[] },
  { id:3, name:"Hawk22", handle:"@hawk22", branch:"101st Airborne", era:"OIF/OEF",
    av:"H", ci:3, time:"1h", type:"resource",
    text:"VA finally approved my claim after 4 years. 80% rating.\n\nIf you need help navigating the system — DM me. No vet should fight that alone.",
    image:null, r:{like:203,fire:67,heart:88}, comments:55, shares:34, tags:["VABenefits"] },
  { id:4, name:"Redleg", handle:"@redleg_fa", branch:"Field Artillery", era:"Korea/Germany",
    av:"R", ci:4, time:"3h", type:"sitrep",
    text:"Weekly reminder: the 988 Veterans Crisis Line exists. Press 1. Use it.\n\nNo shame in calling for fire support.",
    image:null, r:{like:445,fire:121,heart:189}, comments:89, shares:156, tags:["MentalHealth"] },
];

const STORIES = [
  { id:0, name:"Your Story", av:"+", ci:-1, add:true },
  { id:1, name:"DocSinister", av:"D", ci:1 },
  { id:2, name:"Viper6",      av:"V", ci:2 },
  { id:3, name:"Hawk22",      av:"H", ci:3 },
  { id:4, name:"Redleg",      av:"R", ci:4 },
  { id:5, name:"MedEvac",     av:"M", ci:0 },
];

function Avatar({ letter, ci, size=44, round=false }) {
  const bg = ci === -1
    ? `linear-gradient(135deg,${G.gold},#4a2800)`
    : avc(ci);
  return (
    <div style={{
      width:size, height:size, borderRadius:round?"50%":5,
      background:bg, display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:size*.36, fontWeight:700, color:"#fff",
      fontFamily:Fd, flexShrink:0,
      border:"1px solid rgba(212,160,23,.15)",
    }}>
      {ci === -1 ? <span style={{color:"#080806",fontSize:size*.46}}>+</span> : letter}
    </div>
  );
}

function StoryRow() {
  return (
    <div style={{
      display:"flex", gap:14, padding:"14px 16px",
      overflowX:"auto", borderBottom:`1px solid ${G.border}`,
      scrollbarWidth:"none",
    }}>
      {STORIES.map(s => (
        <div key={s.id} className="tap" style={{
          display:"flex", flexDirection:"column",
          alignItems:"center", gap:5, cursor:"pointer", flexShrink:0,
        }}>
          <div style={{
            padding:2, borderRadius:"50%",
            border:`2px solid ${s.add ? G.goldDim : G.bg2}`,
          }}>
            <Avatar letter={s.av} ci={s.ci} size={46} round/>
          </div>
          <span style={{
            fontSize:10, color:G.sub, whiteSpace:"nowrap",
            maxWidth:52, overflow:"hidden", textOverflow:"ellipsis",
          }}>{s.name}</span>
        </div>
      ))}
    </div>
  );
}

function SitrepBanner({ sitrep, setSitrep }) {
  const [changing, setChanging] = useState(false);
  const si = SITREP_OPTS.find(s => s.id === sitrep) || SITREP_OPTS[0];
  return (
    <div style={{
      padding:"10px 16px",
      borderBottom:`1px solid ${G.border}`,
      background:`linear-gradient(180deg,${G.gf} 0%,transparent 100%)`,
      display:"flex", alignItems:"center", gap:12,
    }}>
      <div style={{
        width:36, height:36, borderRadius:4,
        background:`${si.color}22`,
        border:`1px solid ${si.color}44`,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:18, flexShrink:0,
      }}>🛡</div>
      <div style={{flex:1}}>
        <div style={{fontSize:9,letterSpacing:2,color:G.muted,fontFamily:Fd,textTransform:"uppercase"}}>TODAY'S SITREP</div>
        {changing
          ? <select style={{...inp,padding:"4px 8px",fontSize:12,minHeight:0,marginTop:2}}
              value={sitrep} onChange={e=>{setSitrep(e.target.value);setChanging(false);}}>
              {SITREP_OPTS.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          : <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:13,fontWeight:700,fontFamily:Fd,letterSpacing:1,color:si.color}}>{si.label}</span>
              <span style={{fontSize:11,color:G.sub}}>{si.desc}</span>
            </div>
        }
      </div>
      {!changing && (
        <button onClick={()=>setChanging(true)} style={{
          background:"none",border:`1px solid ${G.bg2}`,borderRadius:3,
          color:G.sub,fontSize:10,padding:"4px 8px",cursor:"pointer",
          fontFamily:Fd,letterSpacing:.5,textTransform:"uppercase",whiteSpace:"nowrap",
        }}>Change</button>
      )}
    </div>
  );
}

function QuickActions({ setPage }) {
  const actions = [
    {icon:"✅",label:"Check In",  page:"sitrep"},
    {icon:"🆘",label:"Backup",    page:"helpNow"},
    {icon:"📚",label:"Resources", page:"resources"},
    {icon:"📋",label:"VA Claims", page:"resources"},
    {icon:"📅",label:"Events",    page:"events"},
  ];
  return (
    <div style={{
      display:"flex", gap:8, padding:"10px 16px",
      borderBottom:`1px solid ${G.border}`,
      overflowX:"auto", scrollbarWidth:"none",
    }}>
      {actions.map(a => (
        <button key={a.label} className="tap" onClick={()=>setPage(a.page)} style={{
          display:"flex", flexDirection:"column", alignItems:"center", gap:3,
          padding:"8px 12px", background:G.card,
          border:`1px solid ${G.bg2}`, borderRadius:6,
          cursor:"pointer", flexShrink:0, minWidth:60, minHeight:60,
        }}>
          <span style={{fontSize:19}}>{a.icon}</span>
          <span style={{fontSize:9,color:G.sub,fontFamily:Fd,letterSpacing:.5,textTransform:"uppercase",whiteSpace:"nowrap"}}>{a.label}</span>
        </button>
      ))}
    </div>
  );
}

function Compose({ onPost }) {
  const [text, setText] = useState("");
  const [type, setType] = useState("standard");
  const [expanded, setExpanded] = useState(false);
  const typeColor = { sitrep:G.gold, backup:G.red, resource:"#1c4f8a", rally:"#5cad52" };

  return (
    <div style={{
      padding:"12px 16px", borderBottom:`1px solid ${G.border}`,
    }}>
      <div style={{display:"flex",gap:10}}>
        <Avatar letter="G" ci={0} size={38} round/>
        <div style={{flex:1}}>
          <textarea
            style={{
              ...inp, resize:"none",
              borderRadius:20, padding:"10px 16px",
              fontSize:15, minHeight:44, lineHeight:1.4,
              background:`${G.card}`,
            }}
            placeholder="What's on your mind, brother?"
            value={text}
            rows={expanded || text.length > 50 ? 3 : 1}
            onChange={e=>setText(e.target.value)}
            onFocus={()=>setExpanded(true)}
          />
          {(expanded || text.trim()) && (
            <div style={{display:"flex",gap:6,marginTop:8,alignItems:"center",flexWrap:"wrap"}}>
              {POST_TYPES.map(t => (
                <button key={t.id} onClick={()=>setType(t.id)} style={{
                  background: type===t.id ? `${t.color||G.gold}18` : "transparent",
                  border:`1px solid ${type===t.id?(t.color||G.gold):G.border}`,
                  borderRadius:4, padding:"5px 10px", fontSize:11,
                  color:type===t.id?(t.color||G.gold):G.sub,
                  cursor:"pointer", fontFamily:Fb, minHeight:34,
                }}>{t.icon} {t.label}</button>
              ))}
              {text.trim() && (
                <button className="btn-gold tap" style={{
                  ...B.gold, padding:"6px 16px", fontSize:12,
                  marginLeft:"auto", minHeight:34,
                }} onClick={()=>{ onPost(text,type); setText(""); setExpanded(false); }}>
                  Post
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FeedTabs({ active, setActive }) {
  const tabs = ["For You","Following","Local","Groups","Latest"];
  return (
    <div style={{
      display:"flex", alignItems:"center",
      borderBottom:`1px solid ${G.border}`,
      overflowX:"auto", scrollbarWidth:"none",
      padding:"0 4px",
    }}>
      {tabs.map(t => (
        <button key={t} className={`tab-btn${active===t?" active":""}`} onClick={()=>setActive(t)} style={{
          background:"none", border:"none",
          borderBottom:"2px solid transparent",
          padding:"11px 14px", fontSize:12, whiteSpace:"nowrap",
          color:active===t?G.gold:G.sub, cursor:"pointer",
          fontFamily:Fd, letterSpacing:.5, textTransform:"uppercase",
          minHeight:44,
        }}>{t}</button>
      ))}
    </div>
  );
}

function PostCard({ post, liked, onLike }) {
  const typeColors = { sitrep:G.gold, backup:G.red, resource:"#1c4f8a", rally:"#5cad52" };
  const tc = typeColors[post.type];
  const tm = POST_TYPES.find(t => t.id === post.type);

  return (
    <article style={{
      borderBottom:`1px solid ${G.border}`,
      borderLeft: tc ? `3px solid ${tc}` : "3px solid transparent",
      padding:"14px 16px 10px",
    }}>
      {/* Header */}
      <div style={{display:"flex",gap:10,marginBottom:8}}>
        <Avatar letter={post.av} ci={post.ci} size={42} round/>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
            <span style={{fontSize:14,fontWeight:700,fontFamily:Fd,letterSpacing:.5}}>{post.name}</span>
            <span style={VB}>✓ VET</span>
            {tm && post.type !== "standard" && (
              <span style={{
                fontSize:10, background:`${tc}18`, color:tc,
                border:`1px solid ${tc}44`, borderRadius:3,
                padding:"1px 6px", fontFamily:Fd, letterSpacing:.5,
              }}>{tm.icon} {tm.label.toUpperCase()}</span>
            )}
          </div>
          <div style={{fontSize:12,color:G.sub,marginTop:1}}>
            {post.branch}{post.era ? ` · ${post.era}` : ""} · {post.time}
            {post.loc && ` · ${post.loc}`}
          </div>
        </div>
        <button style={{
          background:"none",border:"none",cursor:"pointer",
          color:G.muted,fontSize:18,padding:"4px",
          alignSelf:"flex-start",minWidth:32,minHeight:32,
        }}>⋯</button>
      </div>

      {/* Body */}
      <div style={{
        fontSize:15, lineHeight:1.75, color:"#d4cdb8",
        marginBottom:10, whiteSpace:"pre-line", wordBreak:"break-word",
      }}>{post.text}</div>

      {/* Image */}
      {post.image && (
        <img src={post.image} alt="" style={{
          width:"100%", maxHeight:220, objectFit:"cover",
          borderRadius:8, marginBottom:10,
          border:`1px solid ${G.border}`,
        }}/>
      )}

      {/* Tags */}
      {post.tags?.length > 0 && (
        <div style={{marginBottom:8}}>
          {post.tags.map(t => (
            <span key={t} style={{color:G.gold,fontSize:13,marginRight:10}}>#{t}</span>
          ))}
        </div>
      )}

      {/* Reaction counts */}
      <div style={{
        display:"flex", alignItems:"center",
        justifyContent:"space-between", marginBottom:6,
      }}>
        <div style={{display:"flex",alignItems:"center",gap:4}}>
          <span>👍</span><span>🔥</span><span>❤️</span>
          <span style={{fontSize:12,color:G.sub,marginLeft:4}}>
            {post.r.like + post.r.fire + post.r.heart}
          </span>
        </div>
        <div style={{fontSize:12,color:G.muted}}>
          {post.comments} Comments · {post.shares} Shares
        </div>
      </div>

      {/* Divider */}
      <div style={DIV}/>

      {/* Action row — full width, thumb-sized */}
      <div style={{display:"flex", gap:0}}>
        {[
          { icon:"👍", label:"Like",    action:()=>onLike(post.id), active:liked },
          { icon:"💬", label:"Comment", action:null, active:false },
          { icon:"↺",  label:"Repost",  action:null, active:false },
          { icon:"↗",  label:"Share",   action:null, active:false },
        ].map(a => (
          <button key={a.label} className="post-action tap" onClick={a.action} style={{
            flex:1, display:"flex", alignItems:"center", justifyContent:"center",
            gap:5, background:"none", border:"none", cursor:"pointer",
            padding:"8px 4px", fontSize:13,
            color:a.active ? G.gold : G.sub,
            fontFamily:Fb, borderRadius:4,
            minHeight:44,
          }}>
            <span style={{fontSize:16}}>{a.icon}</span>
            <span style={{fontSize:12}}>{a.label}</span>
          </button>
        ))}
      </div>
    </article>
  );
}

export default function FeedPage({ verified, onGoVerify, setPage }) {
  const [sitrep, setSitrep] = useState("managing");
  const [tab, setTab]       = useState("For You");
  const [posts, setPosts]   = useState(FEED_POSTS);
  const [liked, setLiked]   = useState({});

  if (!verified) return <VGate reason="The feed is for verified veterans only." onGoVerify={onGoVerify}/>;

  const handleLike = id => {
    setLiked(l => ({ ...l, [id]: !l[id] }));
    setPosts(p => p.map(post =>
      post.id === id ? { ...post, r: { ...post.r, like: post.r.like + (liked[id] ? -1 : 1) } } : post
    ));
  };

  const handlePost = (text, type) => {
    setPosts(p => [{
      id: Date.now(), name:"Grunt 03", handle:"@grunt03",
      branch:"US Army", era:"", av:"G", ci:0,
      time:"just now", type, text,
      r:{like:0,fire:0,heart:0}, comments:0, shares:0, tags:[], image:null,
    }, ...p]);
  };

  return (
    <div className="fade-in">
      <StoryRow/>
      <SitrepBanner sitrep={sitrep} setSitrep={setSitrep}/>
      <QuickActions setPage={setPage}/>
      <Compose onPost={handlePost}/>
      <FeedTabs active={tab} setActive={setTab}/>
      {posts.map(p => (
        <PostCard key={p.id} post={p} liked={!!liked[p.id]} onLike={handleLike}/>
      ))}
      {/* Space so last post isn't hidden behind bottom nav */}
      <div style={{height:80}}/>
    </div>
  );
}
