import { useEffect, useRef, useState } from "react";
import { Check, Send, Radar, Network, ListChecks, MousePointer2, ShieldCheck, BarChart3, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { methodology } from "../data/content";

export default function Methodology() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible,setVisible] = useState(false);
  const [paused] = useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
    const timer=window.setTimeout(()=>setStep(step===last?0:step+1),step===last?4500:3800);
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
            <img src="/research-room.webp" alt="" />
            <svg className="keyHands" viewBox="570 516 140 88" fill="none">
              <path d="M576 573H695L687 593H575Z" fill="#0b1116"/>
              {[618,636,654,672].map((x,i)=><rect key={x} x={x} y="588" width="13" height="3" rx="1" fill="#9fff45" style={{animationDelay:i*.135+'s'}}/>)}
              <g className="farHand"><path d="M642 566Q666 535 697 541L686 576Q676 567 670 580Q660 586 656 574L641 578Z" fill="#ffb180" stroke="#2c1718" strokeWidth="3"/></g>
              <g className="nearHand" strokeLinecap="round" strokeLinejoin="round">
                <path d="M592 558Q625 534 652 552Q665 560 674 578Q673 593 660 586L646 577Q637 591 607 589L593 585Z" fill="#ff996b" stroke="#27161a" strokeWidth="3"/>
                <path d="M597 559Q624 540 649 553L661 564L641 571L604 582Z" fill="#ffbd91"/>
                {[0,1,2].map(i=><g className="digit" key={i} style={{animationDelay:i*.11+'s'}}><path d={"M"+(646-i*11)+" "+(555+i*4)+"q16 6 21 23"} stroke="#a84832" strokeWidth="15"/><path d={"M"+(646-i*11)+" "+(554+i*4)+"q16 6 21 23"} stroke="#ffb789" strokeWidth="12"/></g>)}
              </g>
              <path d="M570 555 Q596 546 596 556L592 590H570" fill="#14151f" stroke="#080910" strokeWidth="3"/>
            </svg>
            <div className="monitor" key={step} style={{color:step===3?'#ff777c':'#baff42'}}><CurrentIcon/>{scenes[0]}</div>
          </div>
          <div className="console">
            <small><b>PHASE 0{step+1} / 07</b> ● {paused?'MANUAL':'LIVE'}</small>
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
          <button aria-label="Previous phase" onClick={()=>setStep(step===0?last:step-1)}><ChevronLeft/></button>
          <button aria-label="Next phase" onClick={()=>setStep(step===last?0:step+1)}><ChevronRight/></button>
          <div className="meter"><div style={{width:progress+'%'}}/></div><b>{progress}%</b>
        </div>
      </div>
      <style>{`.mission{--glow:#baff42;background:#030b09;border:1px solid #344632;border-radius:22px;overflow:hidden;color:white;margin-top:30px}
.mission .lab{display:grid;grid-template-columns:2fr 1fr;align-items:center}
.mission .room{position:relative;overflow:hidden;aspect-ratio:1190/472;container-type:inline-size;mask-image:linear-gradient(to right,black 92%,transparent)}
.mission .room img{position:absolute;width:140.51%;max-width:none;top:-32%;left:0}
.mission .keyHands{position:absolute;left:47.9%;top:77.33%;width:11.765%;height:auto;clip-path:polygon(0 0,95% 0,78% 100%,0 100%)}
.mission .nearHand,.mission .farHand,.mission .digit{transform-box:fill-box;transform-origin:left center;animation:keyTap .48s ease-in-out infinite}
.mission .farHand{animation-delay:-.24s;animation-duration:.57s}
.mission .digit{animation-duration:.36s}
.mission .keyHands rect{animation:keyFlash .54s infinite}
@keyframes keyTap{0%,55%,100%{transform:rotate(-6deg)}25%,76%{transform:rotate(1deg)}85%{transform:rotate(-2deg)}}
@keyframes keyFlash{0%,70%,100%{opacity:.18}80%{opacity:1;filter:drop-shadow(0 0 3px #adff38)}}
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
.mission .logs div{animation:labType 1s steps(28) both}
.mission .logs div+div{animation-delay:1.1s}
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
@media(max-width:940px){.mission .lab{grid-template-columns:1fr}.mission .room{mask-image:none}.mission .console p{min-height:0}.mission .nodes{grid-template-columns:repeat(4,1fr);background:none}.mission .nodes button{padding:5px 1px}.mission .transport{flex-wrap:wrap}.mission .meter{order:1;flex-basis:75%}.mission .transport b{order:2}}
@media(max-width:520px){.mission .nodes{grid-template-columns:repeat(7,1fr);padding:6px;gap:1px}.mission .nodes button{font-size:0;gap:3px}.mission .nodes b{font-size:11px}.mission .nodes span{width:100%;height:34px;border-radius:9px}.mission .nodes svg{width:18px}.mission .console{margin:8px;padding:12px}.mission .transport{gap:5px;margin:8px;padding:6px}}
@media(prefers-reduced-motion:reduce){.mission *,.mission .monitor:after{animation:none!important;transition:none!important}}`}</style>
    </div>
  </section>
}
