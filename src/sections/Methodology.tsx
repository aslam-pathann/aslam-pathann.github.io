import { useEffect, useRef, useState } from "react";
import { Bug, Check, Send, Pause, Play } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { methodology } from "../data/content";

export default function Methodology() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible,setVisible] = useState(false);
  const [paused,setPaused] = useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [step,setStep] = useState(0);
  const last = methodology.length - 1;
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
    const timer=window.setTimeout(()=>setStep(step===last?0:step+1),step===last?2900:1950);
    return ()=>window.clearTimeout(timer);
  },[step,last,visible,paused]);
  return <section className="border-b border-mist-100/[0.06] py-[clamp(3.5rem,6vw,5.5rem)]">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading eyebrow="Methodology" title="My Research Approach"
        subtitle="A consistent, repeatable workflow applied to every target — from first recon to responsible disclosure." />
      <div className="research-flow" ref={panel}>
        <div className="flow-head">
          <span><small>{String(step+1).padStart(2,'0')} / {String(methodology.length).padStart(2,'0')}</small> {methodology[step]}</span>
          <button type="button" onClick={()=>setPaused(!paused)}>{paused?<Play size={14}/>:<Pause size={14}/>}{paused?'Play':'Pause'}</button>
        </div>
        <ol>
          {methodology.map((name,i)=><li key={name} className={i<step?'past':i===step?'current':''}>
            <button type="button" aria-current={step===i?'step':undefined} onClick={()=>{setStep(i);setPaused(true)}}>
              <span className="flow-node" aria-hidden="true">{i<step?<Check size={17}/>:i!==step?String(i+1).padStart(2,'0'):null}</span>
              <span>{name}</span>
            </button>
          </li>)}
          <li aria-hidden="true" className="flow-marker" style={{transitionDuration:step===0?'0s':undefined}}>
            <span className="flow-node">{step===last?<Send size={19}/>:<Bug size={20}/>}</span>
          </li>
        </ol>
      </div>
      <style>{`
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
