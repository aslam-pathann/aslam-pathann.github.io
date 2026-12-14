import { useEffect, useRef, useState } from "react";
import { Check, Send, Pause, Play, Radar, Network, ListChecks, MousePointer2, ShieldCheck, BarChart3, Mail } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { methodology } from "../data/content";

export default function Methodology() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible,setVisible] = useState(false);
  const [paused,setPaused] = useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [step,setStep] = useState(0);
  const last = methodology.length - 1;
  const symbols=[Radar,Network,ListChecks,MousePointer2,ShieldCheck,BarChart3,Send,Mail];
  const CurrentIcon=symbols[step] ?? Radar;
  const NextIcon=symbols[step+1] ?? Mail;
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
    const timer=window.setTimeout(()=>setStep(step===last?0:step+1),step===last?4500:3600);
    return ()=>window.clearTimeout(timer);
  },[step,last,visible,paused]);
  return <section className="border-b border-mist-100/[0.06] py-[clamp(3.5rem,6vw,5.5rem)]">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading eyebrow="Methodology" title="My Research Approach"
        subtitle="Follow a finding from initial research to responsible disclosure." />
      <div className="research-flow" ref={panel}>
        <div className="flow-head">
          <span><small>{String(step+1).padStart(2,'0')} / {String(methodology.length).padStart(2,'0')}</small> {methodology[step]}</span>
          <button type="button" onClick={()=>setPaused(!paused)}>{paused?<Play size={14}/>:<Pause size={14}/>}{paused?'Play':'Pause'}</button>
        </div>
        <div className="handoff" key={step} data-stop={paused || !visible} aria-hidden="true">
          <svg viewBox="0 0 600 184" fill="none" strokeLinejoin="round" strokeLinecap="round">
            <defs>
              <linearGradient id="hood" x2="1" y2="1"><stop stopColor="#567352"/><stop offset="1" stopColor="#132a25"/></linearGradient>
              <linearGradient id="desk"><stop stopColor="#72905e"/><stop offset="1" stopColor="#28382b"/></linearGradient>
              <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#96bc7828"/></pattern>
            </defs>
            <rect width="600" height="184" fill="url(#dots)"/>
            <path d="M35 158 22 92Q21 78 38 78H66L86 158" fill="#23332c" stroke="#536a51" strokeWidth="3"/>
            <path d="M46 159Q40 93 76 79L117 85 146 158" fill="url(#hood)" stroke="#87a275" strokeWidth="2"/>
            <g className="researcher-head">
              <path d="M58 82Q57 20 98 20Q126 18 143 55L115 97 81 89Z" fill="url(#hood)" stroke="#93b880" strokeWidth="2"/>
              <path d="M143 55Q107 37 98 66L115 97Q138 96 143 55" fill="#07100e" stroke="#bfff48" strokeWidth="2"/>
              <path d="M111 65l14 4-6 3zM138 65l-8 5 4 2z" fill="#caff61"/>
              <path d="M72 58Q74 29 102 27" stroke="#bedb98" strokeWidth="2"/>
              <rect x="81" y="49" width="19" height="29" rx="8" fill="#101d19" stroke="#75986a" strokeWidth="3"/>
              <path d="M90 59v9" stroke="#c0ff42" strokeWidth="3"/>
            </g>
            <path d="M92 103l14 34 41 2" stroke="#20382c" strokeWidth="22"/>
            <g className="type-hand"><path d="M142 139l12-3 12 5" stroke="#c1dfb0" strokeWidth="8"/></g>
            <path d="M68 112l18 34h49" stroke="#16271e" strokeWidth="25"/><path d="M68 110l18 34h49" stroke="#47644a" strokeWidth="20"/>
            <g className="type-hand second"><path d="M135 145l14-4 11 5" stroke="#e4f5c7" strokeWidth="8"/></g>
            <path d="M118 153h107l18-65h-66l-17 61h-42Z" fill="#1b2d28" stroke="#a5c996" strokeWidth="2"/>
            <path d="M194 114l6 5-9 5m12 0h8" stroke="#c0ff42" strokeWidth="3"/>
            <path d="M27 158h233" stroke="url(#desk)" strokeWidth="7"/>
            <path d="M248 116h45l23-24h127" stroke="#638146" strokeWidth="2" strokeDasharray="4 7"/>
            <circle cx="248" cy="116" r="4" fill="#c0ff42"/>
            <g className="flow-file"><rect x="-12" y="-15" width="24" height="30" rx="4" fill="#c0ff42"/><path d="M-6-7H6M-6 0H6M-6 7H1" stroke="#162512" strokeWidth="2.6"/></g>
            <rect x="444" y="39" width="123" height="106" rx="15" fill="#101e19" stroke="#647e52" strokeWidth="2"/>
            <path d="M445 61h121" stroke="#49613e"/>
            {[457,465,473].map(x=><circle key={x} cx={x} cy="50" r="2" fill="#baff47"/>)}
            <g className="target-symbol" stroke="#c0ff42" strokeWidth="2.6" transform="translate(482 79)">
              <NextIcon size={48} color="#c0ff42" strokeWidth={1.6}/>
            </g>
            <path className="received" d="M534 122l7 7 14-17" stroke="#c0ff42" strokeWidth="4"/>
          </svg>
          <div className="stage-destination">{step===last?'Report ready':'Next'} <span>→</span> {step===last?'Security team':methodology[step+1]}</div>
        </div>
        <ol>
          {methodology.map((name,i)=><li key={name} className={i<step?'past':i===step?'current':''}>
            <button type="button" aria-current={step===i?'step':undefined} onClick={()=>{setStep(i);setPaused(true)}}>
              <span className="flow-node" aria-hidden="true">{i<step?<Check size={17}/>:i!==step?String(i+1).padStart(2,'0'):null}</span>
              <span>{name}</span>
            </button>
          </li>)}
          <li aria-hidden="true" className="flow-marker" style={{transitionDuration:step===0?'0s':undefined}}>
            <span className="flow-node"><CurrentIcon size={19}/></span>
          </li>
        </ol>
      </div>
      <style>{`
      .handoff{padding:12px 0 18px;text-align:center;background:radial-gradient(ellipse at center,#28472955,transparent 70%)}
      .handoff>svg{width:min(100%,640px);margin:auto;display:block}
      .stage-destination{font:500 14px/1.4 'Space Grotesk',sans-serif;color:#e6f1dd}.stage-destination span{color:var(--lime);margin:0 8px}
      .handoff .flow-file{transform:translate(349px,92px);filter:drop-shadow(0 0 7px #baff4280)}
      .handoff .researcher-head{transform-origin:96px 88px}
      @keyframes passFile{0%,28%{transform:translate(248px,116px) scale(.1);opacity:0}37%{transform:translate(248px,116px);opacity:1}49%{transform:translate(293px,116px)}57%{transform:translate(316px,92px)}76%{transform:translate(437px,92px);opacity:1}82%,100%{transform:translate(456px,92px) scale(.15);opacity:0}}
      @keyframes typeHand{to{transform:translate(2px,-4px)}}
      @keyframes readScreen{50%{transform:rotate(5deg)}}
      @keyframes ackFile{0%,77%{opacity:0}86%,100%{opacity:1;filter:drop-shadow(0 0 6px #bbff44)}}
      @media(prefers-reduced-motion:no-preference){
        .handoff .flow-file{animation:passFile 3.6s linear both}
        .handoff .type-hand{animation:typeHand .17s ease-in-out infinite alternate}.handoff .second{animation-delay:-.17s}
        .handoff .researcher-head{animation:readScreen 1.8s ease-in-out infinite}
        .handoff .received{animation:ackFile 3.6s both}
        .handoff[data-stop=true] *{animation-play-state:paused!important}
      }
      @media(max-width:600px){.stage-destination{font-size:13px}.flow-head small{font-size:11px}}
      .research-flow{margin-top:32px;background:linear-gradient(125deg,#171e13,#0b100c);border:1px solid #38432e;border-radius:20px;overflow:hidden}
      .flow-head,.flow-head button,.flow-head>span{display:flex;align-items:center;gap:10px}
      .flow-head{justify-content:space-between;border-bottom:1px solid #ffffff14;padding:15px 22px;color:var(--lime);font:600 18px/1.3 'Space Grotesk',sans-serif}
      .flow-head small{font:12px var(--mono);color:#b8c2ad;white-space:nowrap;margin-right:8px}
      .flow-head button{font:12px var(--mono);color:#eef4e8;border:1px solid #435138;border-radius:10px;padding:11px 14px}
      .research-flow button:focus-visible{outline:2px solid var(--lime);outline-offset:-2px}
      .research-flow ol{display:flex;position:relative;margin:30px 12px 24px;list-style:none;padding:0}
      .research-flow li{position:relative;width:calc(100% / 7);min-width:0}
      .research-flow li button{position:relative;display:flex;align-items:center;flex-direction:column;width:100%;gap:15px;padding:0 4px 6px;color:#bdc7b6;font:500 14px/1.35 'Space Grotesk',sans-serif;overflow-wrap:anywhere}
      .research-flow li button:hover,.flow-head button:hover,.research-flow .current button{color:var(--lime)}
      .research-flow li:nth-child(-n+6):before{content:'';position:absolute;left:50%;top:21px;width:100%;height:2px;background:#384430}
      .research-flow li.past:before{background:var(--lime);box-shadow:0 0 8px #bfff4255}
      .research-flow .flow-node{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:50%;background:#11180f;border:1px solid #465439;font:13px var(--mono)}
      .research-flow .past .flow-node{background:#233417;border-color:#8eba44;color:var(--lime)}
      .research-flow .flow-marker{pointer-events:none;position:absolute;top:0;left:0;display:flex;justify-content:center;transform:translateX(${step*100}%);transition:transform .48s cubic-bezier(.2,.8,.25,1)}
      .flow-marker .flow-node{background:var(--lime);color:#10160b;border-color:#deffa5;box-shadow:0 0 0 5px #c0ff4214,0 0 23px #bfff4244}
      @media(max-width:1050px){
        .flow-head{padding:14px;font-size:15px}.flow-head>span{display:grid;gap:4px}
        .research-flow ol{flex-direction:column;margin:16px 20px}
        .research-flow li{width:100%;height:68px}
        .research-flow li button{height:100%;flex-direction:row;padding:0;text-align:left;font-size:16px}
        .research-flow li:nth-child(-n+6):before{top:50%;left:21px;width:2px;height:100%}
        .research-flow .flow-marker{justify-content:flex-start;align-items:center;transform:translateY(${step*100}%)}
      }
      @media(prefers-reduced-motion:reduce){.research-flow .flow-marker{transition:none}}
      `}</style>
    </div>
  </section>;
}
