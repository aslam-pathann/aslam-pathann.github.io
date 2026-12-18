import { useEffect, useRef, useState } from "react";
import { Award, Maximize2, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { hallOfFame } from "../data/content";

const awards: {name:string; site?:string; id?:string; file:string; date:string; issuer:string}[] = [
  {name:"SaveMySalary", site:"savemysalary.com", file:"salary", date:"October 2026", issuer:"Heap Cortex"},
  {name:"CyberDudeBivash", site:"cyberdudebivash.in", file:"cyber", date:"16 November 2026", issuer:"AI Security Hub"},
  {name:"Quick Heal", site:"www.quickheal.co.in", file:"quick", date:"14 October 2026", issuer:"Quick Heal Technologies"},
  {name:"LG Electronics", site:"www.lg.com", file:"lg", date:"28 September 2026", issuer:"Product Security Response Team"},
  {name:"TOLVYN", site:"tolvyn.io", file:"tolvyn", date:"28 September 2026", issuer:"Certificate of Appreciation"},
  {name:"Devsly", site:"devsly.io", file:"devsly-certificate", date:"18 November 2026", issuer:"Devsly Security Team"},
  {name:"LeakSnitch", site:"leaksnitch.com", file:"leaksnitch", date:"10 August 2026", issuer:"Certificate of Recognition"},
  {name:"Sistava", site:"sistava.com", file:"sistava", date:"December 2026", issuer:"Certificate of Recognition"},
  {name:"Zee Entertainment",file:"zee",date:"17 July 2026",issuer:"Responsible Disclosure Program",id:"88a703e9-1925-4bfd-8507-aca6d1e58962"},
  {name:"Sir Ganga Ram Hospital",file:"sir",date:"27 April 2025",issuer:"Responsible Vulnerability Disclosure Program",id:"add50183-39f6-4100-a504-a1ba3429f78a"},
  {name:"DS Group",file:"ds",date:"28 January 2025",issuer:"Certificate Research Program",id:"29f808fa-6661-4165-9c70-dd8f5a99b588"},
  {name:"ClearTax", file:"clear", date:"26 February 2026", issuer:"Responsible Disclosure"},
  {name:"Max Healthcare", file:"max", date:"16 February 2026", issuer:"Responsible Disclosure"},
  {name:"ixigo", file:"ixigo", date:"11 December 2025", issuer:"Bug Bounty Program"},
  {name:"TATA Motors", file:"tata", date:"26 December 2024", issuer:"Security Research Program"},
  {name:"HDFC Life", file:"hdfc", date:"Certificate of Appreciation", issuer:"HDFC Life Insurance"}
];
const url = (file:string)=> "./certificates/"+file+(file==="tolvyn"?".jpg":".webp")+"?hd=101";

function TypedHeading(){
  const label="Certificates.";
  const [count,setCount]=useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches ? label.length : 0);
  useEffect(()=>{
    if(count>=label.length) return;
    const timer=window.setTimeout(()=>setCount(count+1),count===0?180:110);
    return ()=>window.clearTimeout(timer);
  },[count]);
  return <h1 aria-label={label} className={count<label.length?"writing":""}>
    {label.slice(0,Math.min(count,6))}<span className="cert-accent">{label.slice(6,count)}</span>
  </h1>;
}

export const certificateCount = awards.length;

export default function Certificates(){
  const [index,setIndex]=useState(0);
  const viewer=useRef<HTMLDialogElement>(null);
  const current=awards[index];
  const change=(by:number)=>setIndex(i=>(i+by+awards.length)%awards.length);
  return <section id="certificates">
    <style>{`
    @media(min-width:768px) and (max-width:1160px){
      #root header nav a[data-link=section]{padding-inline:5px;font-size:11px}
      #root header nav{padding-inline:10px}
      #root header nav ul{gap:0}
      #root header nav>a span{display:none}
      #root header nav a[data-link=social]{padding:9px}
    }
    #root main #certificates{padding:118px 5% 52px;background:radial-gradient(ellipse at 80% 0%,#24361066,transparent 50%),#090b09;scroll-margin:0}
    .certs{max-width:1120px;margin:auto}
    .certs h1{font:700 clamp(40px,6vw,76px)/1.1 var(--display-face);letter-spacing:-.04em;margin:12px 0 32px}
    .certs small,.certs time{font:500 12px var(--mono);color:var(--lime)}
    .certs small{display:flex;align-items:center;gap:10px;letter-spacing:.14em}
    .certs h1{min-height:1.1em}
    .certs h1.writing:after{content:"";display:inline-block;width:.045em;height:.86em;vertical-align:-.06em;background:var(--lime);margin-left:.07em;animation:blinkCursor .7s steps(2) infinite}
    .cert-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
    @media(min-width:901px){.cert-card h3{font-size:clamp(18px,1.75vw,24px)}.cert-pic{height:clamp(175px,16vw,218px)}}
    .cert-card{background:linear-gradient(140deg,#1b2118,#0f120f);border:1px solid #37402f;border-radius:14px;padding:16px;display:flex;flex-direction:column;transition:transform .3s,border-color .3s,box-shadow .3s;min-width:0}
    .cert-card:is(:hover,:focus-within){transform:translateY(-4px);border-color:var(--lime);box-shadow:0 12px 36px #baff4110}
    .cert-pic{position:relative;overflow:hidden;display:grid;place-items:center;background:#070906;border-radius:7px;cursor:zoom-in;height:clamp(210px,22vw,286px)}
    .cert-pic img{position:absolute;width:100%;height:100%;object-fit:contain;transition:transform .4s;transform:scale(.96)}
    .cert-card:hover img{transform:scale(1)}
    .cert-pic:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,#ffffff60,transparent 70%);transform:translateX(-100%);transition:transform .7s}
    .cert-pic:hover:after{transform:translateX(100%)}
    .certs time{display:block;margin:20px 0 5px;color:var(--lime)}
    .cert-card h3{font-size:clamp(21px,2.1vw,28px);font-weight:700;line-height:1.2}
    .cert-card p{font-size:14px;color:#bcc5b7;margin:4px 0 12px}
    .cert-card a,.certs dialog a,.cert-row{display:flex;align-items:center;gap:7px;font:500 13px var(--mono);color:#ccdabf}
    .cert-card a{margin-top:auto;overflow-wrap:anywhere}
    .certs a:hover{color:var(--lime)}
    .cert-open,.certs dialog button{display:flex;align-items:center;justify-content:center;gap:10px;color:var(--lime);border:1px solid #baff4259;padding:13px;border-radius:6px;font:600 13px var(--mono);transition:.24s}
    .cert-open{margin-top:20px}
    .cert-open:is(:hover,:focus-visible),.certs dialog button:hover{background:var(--lime);color:#081004;box-shadow:0 0 22px #bfff4229}
    .cert-row{margin-top:12px;justify-content:space-between;border-bottom:1px solid #30362b;padding:14px 0;flex-wrap:wrap}
    .certs dialog{margin:auto;background:#0d110c;color:white;width:min(96vw,1280px);max-height:95dvh;padding:16px;border:1px solid #53702b;border-radius:12px}
    .certs dialog::backdrop{background:#020402e8;backdrop-filter:blur(7px)}
    .certs dialog img{width:100%;height:calc(93dvh - 164px);object-fit:contain}
    .certs dialog .cert-row{margin:0;padding:6px 0;border:none}
    body:has(.certs dialog[open]){overflow:hidden}
    @media(max-width:1000px){.cert-grid{grid-template-columns:1fr 1fr}}
    @media(max-width:620px){.cert-grid{grid-template-columns:1fr}.cert-pic{height:auto;aspect-ratio:1.5}.cert-card.portrait .cert-pic{height:auto;aspect-ratio:.71}.certs dialog{padding:8px}}
    @media(min-width:621px){
      #root .cert-grid{align-items:stretch;grid-auto-rows:1fr}
      #root .cert-grid .cert-card{height:100%;box-sizing:border-box;container-type:inline-size}
      #root .cert-grid .cert-card h3{font-size:clamp(18px,7cqi,26px);line-height:1.2;letter-spacing:-.02em;overflow-wrap:anywhere}
      #root .cert-grid .cert-card p{flex:1;line-height:1.5}
      #root .cert-grid .cert-card .cert-pic{height:clamp(200px,74cqi,286px);flex:none}
    }
    `}</style>
    <div className="certs">
      <small><Award size={18}/> RESPONSIBLE DISCLOSURE</small>
      <TypedHeading />
      <div className="cert-grid">{awards.map((item,i)=>{
        const open=()=>{setIndex(i);viewer.current?.showModal()};
        return <article className={item.file==="quick"?"cert-card portrait":"cert-card"} key={item.file}>
          <button className="cert-pic" onClick={open} aria-label={"Enlarge "+item.name}><img src={url(item.file)} alt={item.name+(item.file==="sistava"?" certificate of recognition":item.file==="lg"?" letter":" certificate")+(item.file==="sistava"?" for Pathan Aslam":" of appreciation for Pathan Aslam")}/></button>
          <span className="award-date">{item.date.replace(/^\d{1,2}\s+/, '')}</span><h3>{item.name}</h3><p>{item.issuer}</p>
          <a href={item.site ? "https://"+item.site+"/" : item.id ? "https://cyber.comolho.com/verify-certificate/"+item.id+"/" : hallOfFame.find(e=>e.org===item.name)?.href} target="_blank" rel="noopener noreferrer">{item.site || "Verify on Com Olho"}<ArrowUpRight size={15}/></a>
          <button className="cert-open" onClick={open}><Maximize2 size={16}/> View certificate</button>
        </article>
      })}</div>
      <dialog ref={viewer} aria-label="Certificate viewer" onKeyDown={e=>{
        if(e.key==="ArrowRight")change(1);
        if(e.key==="ArrowLeft")change(-1);
      }}>
        <div className="cert-row"><strong aria-live="polite">{current.name} · {index+1}/{awards.length}</strong><button aria-label="Close" onClick={()=>viewer.current?.close()}><X size={18}/></button></div>
        <img src={url(current.file)} alt={current.name+" certificate for Pathan Aslam"}/>
        <div className="cert-row"><button aria-label="Previous" onClick={()=>change(-1)}><ChevronLeft size={18}/></button>
        <a href={url(current.file)} target="_blank" rel="noopener noreferrer">Full size ↗</a>
        <button aria-label="Next" onClick={()=>change(1)}><ChevronRight size={18}/></button></div>
      </dialog>
    </div>
  </section>
}
