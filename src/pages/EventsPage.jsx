// ══ EventsPage ══

import { G, Fd, avc, B, inp, C } from "../styles/tokens";
import { EVENTS_DATA } from "../data/constants";
import { GR } from "../components/Primitives";

export default function EventsPage(){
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

