import { useEffect, useRef, useState } from "react";
import { Check, Send, Pause, Play, Radar, Network, ListChecks, MousePointer2, ShieldCheck, BarChart3, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { methodology } from "../data/content";

export default function Methodology() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible,setVisible] = useState(false);
  const [paused,setPaused] = useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [step,setStep] = useState(0);
  const last = methodology.length - 1;
  const symbols=[Radar,Network,ListChecks,MousePointer2,ShieldCheck,BarChart3,Send];
  const CurrentIcon=symbols[step] ?? Radar;
  useEffect(()=>{
    const node=panel.current;
    if(!node) return;
    if(!('IntersectionObserver' in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.25});
    observer.observe(node);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(!visible || paused) return;
    const timer=window.setTimeout(()=>setStep(step===last?0:step+1),step===last?6500:5400);
    return ()=>window.clearTimeout(timer);
  },[step,last,visible,paused]);
  const scenes=[
    ['Scope review','I start with the program rules and identify what I have permission to test.','Scope reviewed','Boundaries recorded'],
    ['Flow map','I trace how the website and API work together during a typical user journey.','User journey mapped','API connections noted'],
    ['Inventory','I list the roles and actions involved in each part of that journey.','Roles listed','Actions grouped'],
    ['Potential issue','I compare what happens in my test accounts with what the app promises.','Expected behavior noted','Unexpected result flagged'],
    ['Validation','I repeat the check with my own data to rule out a one-off error.','Result reproduced','Evidence saved'],
    ['Impact','I describe who could be affected and separate what I observed from what I inferred.','Impact documented','Limits noted'],
    ['Disclosure','I send a private report to the security team and offer to check the fix.','Report prepared','Ready for review']
  ][step];
  const progress=Math.round(100*(step+1)/methodology.length);
  return <section id="methodology" className="border-b border-mist-100/[0.06] py-[clamp(3.5rem,6vw,5.5rem)]">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading eyebrow="Methodology" title="My Research Approach"
        subtitle="Follow a finding from initial research to responsible disclosure." />
      <div ref={panel} className={'mission '+(paused||!visible?'halt':'')}>
        <div className="lab">
          <div className="room" aria-hidden="true">
            <img loading="lazy" src="/research-room.webp" alt="" />
            <div className="monitor" key={step} style={{color:step===3?'#ff777c':'#baff42'}}><CurrentIcon/>{scenes[0]}</div>
          </div>
          <div className="console">
            <small><b>PHASE 0{step+1} / 07</b> ● {paused?'PAUSED':'PLAYING'}</small>
            <h3>{methodology[step]}</h3><p>{scenes[1]}</p>
            <div key={step} className="logs"><strong>research@aslam ~ $</strong>
              <div>[+] {scenes[2]}</div><div>[+] {scenes[3]}</div><span>▮</span>
            </div>
          </div>
        </div>
        <div className="nodes">{methodology.map((name,i)=>{
          const Icon=symbols[i];
          return <button key={name} aria-pressed={step===i} onClick={()=>setStep(i)}>
            <span>{i<step?<Check/>:<Icon/>}</span><b>0{i+1}</b>{name}
          </button>
        })}</div>
        <div className="transport">
          <button aria-label={paused?'Play':'Pause'} onClick={()=>setPaused(!paused)}>{paused?<Play/>:<Pause/>}</button>
          <button aria-label="Previous phase" onClick={()=>setStep(step===0?last:step-1)}><ChevronLeft/></button>
          <button aria-label="Next phase" onClick={()=>setStep(step===last?0:step+1)}><ChevronRight/></button>
          <div className="meter"><div style={{width:progress+'%'}}/></div><b>{progress}%</b>
          <button onClick={()=>{setStep(0);setPaused(false)}}><RotateCcw/> Restart</button>
        </div>
      </div>
      <style>{`.mission{--glow:#baff42;background:#030b09;border:1px solid #344632;border-radius:22px;overflow:hidden;color:white;margin-top:30px}
.mission .lab{display:grid;grid-template-columns:2fr 1fr;align-items:center}
.mission .room{position:relative;overflow:hidden;aspect-ratio:1190/472;container-type:inline-size;mask-image:linear-gradient(to right,black 92%,transparent)}
.mission .room img{position:absolute;width:140.51%;max-width:none;top:-32%;left:0}
.mission .monitor{position:absolute;left:55%;top:13%;width:22%;height:28%;background:radial-gradient(#10241b,#020606);display:grid;justify-items:center;align-content:center;font:700 1.65cqw var(--mono);text-transform:uppercase;gap:1cqw;overflow:hidden;transform:rotate(.6deg)}
.mission .monitor svg{width:4cqw;height:4cqw;filter:drop-shadow(0 0 6px currentColor);animation:labPulse 1.5s infinite alternate}
.mission .monitor:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 94%,#aaff5533);border-bottom:1px solid #baff4299;animation:labScan 2.6s linear infinite}
.mission .console{margin:14px;padding:18px;border:1px solid #85bc3d;border-radius:16px;background:linear-gradient(120deg,#101b12,#030907);box-shadow:0 0 24px #97ff3312}
.mission small,.mission .transport{display:flex;align-items:center;justify-content:space-between;color:var(--glow);font:600 12px var(--mono)}
.mission small b{background:var(--glow);color:#091100;border-radius:8px;padding:4px 9px}
.mission h3{font-size:clamp(19px,2vw,24px);font-weight:700;color:var(--glow);margin:10px 0 5px;line-height:1.15}
.mission .console p{font-size:14px;line-height:1.4;min-height:4.2em;color:#dde6de}
.mission .logs{font:12px/1.6 var(--mono);border-top:1px solid #38502d;margin-top:10px;padding-top:8px}
.mission .logs strong,.mission .logs span,.mission .nodes b{color:var(--glow)}
.mission .logs div{animation:labType 1.4s steps(28) both}
.mission .logs div+div{animation-delay:1.5s}
.mission .logs span{animation:labPulse .55s alternate infinite}
.mission button{cursor:pointer;transition:.25s;border-radius:12px;border:1px solid transparent;display:flex;align-items:center;gap:5px;padding:8px}
.mission .nodes{display:grid;grid-template-columns:repeat(7,1fr);padding:15px;gap:5px;background:linear-gradient(#62932f,#62932f) center 49px/85% 1px no-repeat}
.mission .nodes button{flex-direction:column;font-size:clamp(12px,1.1vw,15px);line-height:1.25;text-align:center;min-width:0;overflow-wrap:anywhere}
.mission .nodes span{display:grid;place-items:center;width:50px;height:50px;border:1px solid #729b35;border-radius:15px;background:#07100b;color:var(--glow)}
.mission button:is(:hover,:focus-visible,[aria-pressed=true]){border-color:var(--glow);background:#13230e;box-shadow:0 0 18px #9aff333d;transform:translateY(-3px)}
.mission [aria-pressed=true] span{background:var(--glow);color:black;box-shadow:0 0 16px #adff4166}
.mission .transport{margin:8px 15px 16px;gap:10px;padding:10px;border:1px solid #415b26;border-radius:14px}
.mission .transport button{border-color:#557832;min-height:40px;justify-content:center}
.mission .transport svg{width:20px;height:20px}
.mission .meter{flex:1;background:#243420;border-radius:20px;overflow:hidden}
.mission .meter div{height:12px;background:repeating-linear-gradient(120deg,#baff42 0 10px,#92e826 10px 20px);transition:width .6s;animation:labFlow 1s linear infinite}
@keyframes labFlow{to{background-position:23px 0}}
@keyframes labType{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes labPulse{to{opacity:.4}}
@keyframes labScan{from{transform:translateY(-100%)}}
.mission.halt *,.mission.halt .monitor:after{animation-play-state:paused!important}
.mission.halt .logs div{animation:none}
@media(max-width:940px){.mission .lab{grid-template-columns:1fr}.mission .room{mask-image:none}.mission .console p{min-height:0}.mission .nodes{grid-template-columns:repeat(4,1fr);background:none}.mission .nodes button{padding:5px 1px}.mission .transport{flex-wrap:wrap}.mission .meter{order:1;flex-basis:75%}.mission .transport b{order:2}.mission .transport button:last-child{margin-left:auto}}
@media(max-width:520px){.mission .nodes{grid-template-columns:repeat(7,1fr);padding:6px;gap:1px}.mission .nodes button{font-size:0;gap:3px}.mission .nodes b{font-size:11px}.mission .nodes span{width:100%;height:34px;border-radius:9px}.mission .nodes svg{width:18px}.mission .console{margin:8px;padding:12px}.mission .transport{gap:5px;margin:8px;padding:6px}}
@media(prefers-reduced-motion:reduce){.mission *,.mission .monitor:after{animation:none!important;transition:none!important}}`}</style>
    </div>
  </section>
}
