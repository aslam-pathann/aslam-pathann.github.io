import { useEffect, useState, useRef } from "react";

function LetterTitle(){
  const title="Appreciation Letters.";
  const [count,setCount]=useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches ? title.length : 0);
  useEffect(()=>{
    if(count>=title.length) return;
    const timer=window.setTimeout(()=>setCount(count+1), count ? 82 : 160);
    return ()=>window.clearTimeout(timer);
  },[count]);
  return <h1 aria-label={title}>
    <span aria-hidden="true" style={{visibility:"hidden"}}>{title}</span>
    <b aria-hidden="true">{title.slice(0,Math.min(count,13))}<span>{title.slice(13,count)}</span>{count<title.length && <i/>}</b>
  </h1>;
}

const letters = [
  ["DSCI","Data Security Council of India","dsci.in","dsci"],
  ["iAudit Global","Bronze Recognition · 5 accepted reports","www.iaudit.global","iaudit"],
  ["Whir","Whir Inc.","getwhir.com","whir"],
  ["PodBanter","15March LLC","podbanter.com","podbanter"],
];

export const letterCount = letters.length;

export default function Letters() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index,setIndex] = useState(0);
  const change = (step:number) => setIndex(i=>(i+step+letters.length)%letters.length);
  const [title,,,fileName] = letters[index];
  const full = './letters/'+fileName+'.jpg';
  return <section id="appreciation-letters">
    <style>{`
      #root main #appreciation-letters{padding:124px 5% 68px;scroll-margin:0;background:radial-gradient(ellipse at 25% 0%,#23361177,transparent 55%),#090b09}
      .letters{max-width:1180px;margin:auto;color:#f5f7f0}
      .letters small,.letters a{font:500 13px var(--mono);color:var(--lime)}
      .letters small{letter-spacing:.14em}
      #root .letters h1{font-size:clamp(36px,6vw,76px);line-height:1.08;letter-spacing:-.05em;margin:14px 0 38px;position:relative}
      .letters h1 span{color:var(--lime)}
      .letters h1 b{position:absolute;inset:0;font:inherit;letter-spacing:inherit}
      .letters h1 i{position:absolute;background:var(--lime);width:3px;height:.86em;margin:.1em 0 0 .04em}
      .letter-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px}
      @media(min-width:740px){.letters .letter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(min-width:1180px){.letters .letter-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
      .letter-grid article{display:flex;flex-direction:column}
      .letter-grid article>p{flex:1}
      .letter-grid article{padding:15px;border:1px solid #ffffff24;border-radius:18px;background:#101410;transition:.35s}
      .letter-grid article:is(:hover,:focus-within){transform:translateY(-6px);border-color:var(--lime);box-shadow:0 14px 38px #a6ff2917}
      .letter-preview{display:grid;place-items:center;position:relative;overflow:hidden;background:radial-gradient(#374633,#191f19);border-radius:10px;padding:25px;height:360px}
      .letter-preview img{height:310px;max-width:100%;object-fit:contain;transition:.48s;filter:drop-shadow(0 10px 12px #0008)}
      .letter-grid article:is(:hover,:focus-within) img{transform:scale(1.07) rotate(-1deg)}
      .letter-preview:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#fff7,transparent 65%);transform:translateX(-110%)}
      article:is(:hover,:focus-within) .letter-preview:after{transform:translateX(110%);transition:.8s}
      #root .letters h3{font-size:25px;margin:19px 4px 4px}
      .letters p{color:#b9c4b7;font-size:14px;margin:0 4px 12px}
      .letters a:hover{text-decoration:underline}
      #root .letters .letter-open{display:flex;justify-content:space-between;padding:14px;margin-top:20px;border-radius:8px;background:var(--lime);color:#101410;font-weight:700;transition:.25s}
      #root .letters .letter-open:hover{background:#e1ffa8;text-decoration:none}
      .letters .letter-preview{width:100%;cursor:zoom-in}
      .letters dialog{margin:auto;width:min(98vw,1280px);max-height:96dvh;padding:12px;background:#0d110c;color:white;border:1px solid #53702b;border-radius:12px}
      .letters dialog::backdrop{background:#020402e8;backdrop-filter:blur(7px)}
      .letters dialog img{width:100%;height:max(150px,calc(94dvh - 144px));object-fit:contain}
      .letters dialog div{display:flex;align-items:center;justify-content:space-between;padding:6px 0;font:500 14px var(--mono)}
      .letters dialog button{height:44px;width:48px;border:1px solid #baff4259;color:var(--lime);font-size:24px;border-radius:6px}
      .letters dialog button:hover{color:#081004;background:var(--lime)}
      .letters dialog a{color:var(--lime)}body:has(.letters dialog[open]){overflow:hidden}
      @media(prefers-reduced-motion:reduce){.letters *,.letters *:after{transition:none!important;transform:none!important}.letter-preview:after{display:none}}
    `}</style>
    <div className="letters">
      <small>SECURITY RESEARCH / {String(letters.length).padStart(2,"0")} LETTERS</small>
      <LetterTitle/>
      <div className="letter-grid">{letters.map(([name,issuer,domain,file],i)=>{
        const open=()=>{setIndex(i);viewer.current?.showModal()};
        const image = "./letters/"+file+".jpg";
        const kind = "letter";
        return <article key={file}>
          <button className="letter-preview" onClick={open} aria-label={"Enlarge "+name}>
            <img src={image} alt={name+" appreciation "+kind+" for Pathan Aslam"}/>
          </button>
          <h3>{name}</h3><p>{issuer}</p>
          <a href={"https://"+domain+"/"} target="_blank" rel="noopener noreferrer">{domain} ↗</a>
          <button className="letter-open" onClick={open} aria-label={"View "+name+" letter"}>View letter <span aria-hidden="true">⤢</span></button>
        </article>
      })}</div>
      <dialog ref={viewer} aria-label="Letter viewer" onKeyDown={e=>{
        if(e.key==='ArrowRight')change(1);
        if(e.key==='ArrowLeft')change(-1);
      }}>
        <div><strong aria-live="polite">{title} · {index+1}/{letters.length}</strong><button aria-label="Close" onClick={()=>viewer.current?.close()}>×</button></div>
        <img src={full} alt={title+" appreciation letter for Pathan Aslam"}/>
        <div><button aria-label="Previous" onClick={()=>change(-1)}>‹</button><a href={full} target="_blank" rel="noopener noreferrer">Full size ↗</a><button aria-label="Next" onClick={()=>change(1)}>›</button></div>
      </dialog>
    </div>
  </section>
}
