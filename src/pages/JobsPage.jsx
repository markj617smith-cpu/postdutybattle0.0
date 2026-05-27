// ══ JobsPage ══

import { G, Fd, B, inp, C, TG } from "../styles/tokens";
import { GR, VGate } from "../components/Primitives";

export default function JobsPage({verified,onGoVerify}){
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

