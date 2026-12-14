import SocialLinks from "../components/SocialLinks";
import { useEffect, useRef, useState } from "react";
import { hallOfFame } from "../data/content";

function Earth(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;
    const c=canvas?.getContext("2d");
    if(!canvas || !c) return;
    // Simplified continental outlines in longitude and latitude.
    c.resetTransform();
    const land=new Path2D(`
      M-17 15L-10 31L10 37L32 31L43 11L51 12L43 -2L40 -16L34 -25L28 -34L18 -35L11 -17L8 4L-7 5Z
      M44 -13L50 -12L47 -25L43 -25Z
      M-10 36L-9 44L-2 44L-5 49L10 55L18 54L28 60L19 66L11 57L5 60L15 68L30 71L42 66L65 72L71 66L100 78L115 72L128 73L145 69L162 70L180 66L174 61L160 60L157 51L151 61L138 54L142 46L130 42L128 35L123 40L118 38L123 30L119 24L107 20L109 11L105 9L100 15L104 2L99 6L96 16L90 23L80 8L76 9L70 23L60 25L49 30L56 22L51 16L44 12L35 30L26 37L22 36L19 41L14 45L17 38L9 44L2 42L-1 37Z
      M-6 50L-3 59L1 52Z M-11 51L-9 55L-6 54L-6 51Z M130 31L140 39L145 45L141 35Z
      M95 6L106 -5L114 -7L104 -7Z M108 1L118 7L119 -4L112 -4Z M120 19L126 8L122 6Z M130 -2L151 -6L146 -10Z
      M113 -22L122 -17L131 -11L138 -16L143 -10L154 -27L148 -38L133 -32L115 -35Z M166 -46L178 -36L174 -43Z
      M-168 66L-155 72L-133 69L-120 73L-101 71L-91 74L-79 70L-95 60L-83 53L-77 63L-54 51L-67 47L-75 40L-81 31L-80 25L-85 30L-96 29L-96 19L-87 22L-89 15L-78 8L-84 8L-104 19L-117 32L-124 42L-124 50L-143 60L-164 55L-157 62Z
      M-80 8L-70 12L-52 4L-49 -1L-35 -7L-41 -21L-53 -34L-67 -55L-74 -51L-71 -20L-81 -5Z
      M-73 78L-52 83L-16 80L-25 68L-45 60L-52 68Z M-24 64L-16 67L-13 64Z`);
    const points:number[][]=[];
    const rad=Math.PI/180;
    for(let lat=-78;lat<82;lat+=1.55){
      const r=Math.cos(lat*rad);
      for(let lon=-180;lon<180;lon+=1.55/r){
        if(lat<-70 || c.isPointInPath(land,lon,lat))
          points.push([r*Math.sin(lon*rad),-Math.sin(lat*rad),r*Math.cos(lon*rad)]);
      }
    }
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0,last=0,elapsed=0,cycle=-1;
    let target=points[0];
    const project=([x,y,z]:number[],angle:number)=>{
      const u=x*Math.cos(angle)-z*Math.sin(angle);
      return [178*(u*Math.cos(.22)+y*Math.sin(.22)),178*(y*Math.cos(.22)-u*Math.sin(.22)),x*Math.sin(angle)+z*Math.cos(angle)];
    };
    const draw=(now=0)=>{
      if(!reduced.matches) frame=requestAnimationFrame(draw);
      if(now && now-last<40)return;
      elapsed+=Math.min(60,now-last);
      const time=reduced.matches?2800:elapsed;
      const angle=.64+time*.00015;
      const pass=Math.floor(time/5000),t=time%5000;
      // Choose a visible land dot at the moment the beam reaches it.
      if(pass!==cycle){
        cycle=pass;
        const aim=[[65,-38],[-64,24],[30,-82],[-35,-22]][pass%4];
        let best=Infinity;
        for(const p of points){
          const [x,y,z]=project(p,angle+(2000-t)*.00015);
          const distance=(x-aim[0])**2+(y-aim[1])**2;
          if(z>.72 && distance<best){target=p;best=distance}
        }
      }
      last=now;
      const sin=Math.sin(angle),cos=Math.cos(angle);
      c.setTransform(2,0,0,2,360,360);
      c.clearRect(-180,-180,360,360);
      c.save();c.rotate(-.22);
      c.fillStyle="#c7ff65";
      for(const [x,y,z] of points){
        const depth=x*sin+z*cos;
        if(depth<=0)continue;
        c.globalAlpha=.36+.64*depth;
        c.beginPath();c.arc((x*cos-z*sin)*178,y*178,.65+depth,0,7);c.fill();
      }
      c.restore();
      const [x,y]=project(target,angle);
      const hit=project(target,angle+(2000-t)*.00015)[1];
      const beam=t<2000?-180+(hit+180)*t/2000:hit+(180-hit)*Math.min(1,(t-2000)/1400);
      c.save();
      c.beginPath();c.arc(0,0,178,0,Math.PI*2);c.clip();
      if(t<3400){
        const glow=c.createLinearGradient(0,beam-62,0,beam);
        glow.addColorStop(0,"#28ffed00");glow.addColorStop(1,"#42fff699");
        c.fillStyle=glow;c.fillRect(-180,beam-62,360,62);
        c.shadowBlur=14;c.shadowColor="#44fff1";c.fillStyle="#d4fffc";c.fillRect(-180,beam-1,360,2);
      }
      c.restore();
      const locked=t>=2000 && t<4700;
      const accent=locked?"#ff805e":"#62fff1";
      c.save();
      if(locked){
        c.save();c.translate(x,y);
        const pulse=((t-2000)%1150)/1150;
        c.strokeStyle=accent;c.lineWidth=2;c.globalAlpha=1-pulse;
        c.beginPath();c.arc(0,0,18+33*pulse,0,7);c.stroke();
        c.globalAlpha=1;c.fillStyle="#100e16";c.beginPath();c.arc(0,0,16,0,7);c.fill();c.stroke();
        c.lineCap="round";
        for(let i=0;i<4;i++){
          c.beginPath();c.moveTo(12,22);c.lineTo(22,22);c.lineTo(22,12);c.stroke();c.rotate(Math.PI/2);
        }
        // Small beetle silhouette inside the tracking reticle.
        c.fillStyle=accent;c.beginPath();c.ellipse(0,2,6,7,0,0,7);c.fill();
        c.beginPath();c.arc(0,-5,3.5,0,7);c.fill();
        for(const side of [-1,1]){
          for(const n of [-1,0,1]){
            c.beginPath();c.moveTo(side*5,2+n*3);c.lineTo(side*9,2+n*6);c.stroke();
          }
          c.beginPath();c.moveTo(side*2,-6);c.lineTo(side*5,-10);c.stroke();
        }
        c.restore();
      }
      c.fillStyle="#061119f5";c.strokeStyle=accent;c.lineWidth=1.2;
      c.beginPath();c.roundRect(-87,92,174,33,8);c.fill();c.stroke();
      c.font="bold 15px monospace";c.textAlign="center";c.fillStyle=accent;
      c.fillText(locked?"[ BUG DETECTED ]":"[ SCANNING"+".".repeat(1+Math.floor(t/350)%3)+" ]",0,114);
      c.restore();
    };
    const reset=()=>{cancelAnimationFrame(frame);last=0;draw()};
    reset();
    reduced.addEventListener("change",reset);
    return ()=>{cancelAnimationFrame(frame);reduced.removeEventListener("change",reset)};
  },[]);
  return <div className="scanner" role="img" aria-label="Simulated bug hunt on a rotating Earth with a scanning beam and tracking marker">
    <canvas ref={ref} width="720" height="720"/>
    <svg viewBox="0 0 540 540" fill="none" aria-hidden="true">
      <defs><path id="earth-ring" d="M45 270a225 225 0 1 1 450 0a225 225 0 1 1 -450 0"/></defs>
      <g stroke="#c0ff42">
        <circle cx="270" cy="270" r="258" opacity=".45" strokeDasharray="1 7" strokeWidth="6"/>
        <circle cx="270" cy="270" r="202" opacity=".32"/>
        <g opacity=".15" transform="rotate(-12.6 270 270)">
          {[45,95,140,178].map(r=><ellipse key={r} cx="270" cy="270" rx={r} ry="178"/>)}
          {[-135,-90,-45,0,45,90,135].map(y=><path key={y} d={'M'+(270-Math.sqrt(178**2-y*y))+' '+(270+y)+'h'+2*Math.sqrt(178**2-y*y)}/>)}
        </g>
      </g>
      <g className="rotor" fill="currentColor">
        <text textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="22" letterSpacing="5">
          <textPath href="#earth-ring" startOffset="25%">BUG HUNTER</textPath>
          <textPath href="#earth-ring" startOffset="75%" fill="#efffdc">WEB SECURITY RESEARCHER</textPath>
        </text>
        <circle cx="37" cy="270" r="5"/><circle cx="503" cy="270" r="5"/>
      </g>
    </svg>
  </div>
}

export const theme = `
#root{--lime:#c0ff42;--mono:'JetBrains Mono',monospace;--edge:#30362b;--paper:#090b09;--light:#f2f4e9}
#root>div,#root header,#root>div>footer{background:#090b09}
#root .atmosphere{display:none}
#root header{border-bottom:1px solid var(--edge);background:#090b09f5}
#root nav a{font-family:var(--mono);border-radius:4px}
#root nav a[aria-current=true]:before{content:"> ";color:var(--lime)}
#root :is(.text-signal,.text-signal-bright,.text-emerald-400),#root nav a:hover{color:var(--lime)}
#root :is(.bg-signal,.bg-signal-bright,.btn-primary,.accent-line){background:var(--lime);color:#091004}
#root .btn-primary,#root .btn-secondary,#root .btn-ghost{border-radius:5px;font-family:var(--mono);box-shadow:none}
#root main{counter-reset:chapter;color:var(--light)}
#root main>section{background:var(--paper);border-color:var(--edge);scroll-margin-top:68px}
#root main>section:nth-child(even){background:#0e110e}
#root main>section:not(#home){counter-increment:chapter}
#root main>section:not(#home) h2{font-size:clamp(30px,4vw,54px);line-height:1.1;letter-spacing:-.055em;color:var(--light)}
#root main>section:not(#home) h2:before{content:"/" counter(chapter,decimal-leading-zero) " ";font:500 .4em var(--mono);letter-spacing:0;color:var(--lime);vertical-align:middle}
#root main :is(.text-mist-400,.text-mist-500){color:#abb1a4}
#root #home,#root #contact{background:radial-gradient(ellipse at 75% 50%,#20310c70,transparent 52%),linear-gradient(#c6ff4608 1px,transparent 1px),linear-gradient(90deg,#c6ff4608 1px,transparent 1px),#080a08;background-size:auto,46px 46px,46px 46px,auto}
#root #home{padding:108px 0 0;overflow:hidden;scroll-margin-top:0}
.hunt,.readout{margin:auto;width:min(88%,1090px);display:grid;align-items:center}
.hunt{grid-template-columns:51% 49%;padding:28px 0 52px;gap:0}
.call-sign,.hunt-links,.readout a{display:flex;align-items:center;gap:13px;font:500 13px var(--mono)}
.call-sign{color:var(--lime);letter-spacing:.06em}
.call-sign{width:fit-content;gap:16px;font-size:clamp(10px,2.8vw,13px)}
.hunter-avatar{position:relative;display:grid;place-items:center;flex:none;width:clamp(62px,8vw,82px);aspect-ratio:1;border-radius:50%;background:#101712;box-shadow:0 0 0 1px #bdff4433,0 0 24px #aaff421a;transition:box-shadow .35s,transform .35s}
.hunter-avatar:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 20deg,var(--lime),transparent 24%,transparent 40%,#53efd1 50%,transparent 74%,transparent 90%,var(--lime));animation:avatar-ring 9s linear infinite}
@keyframes avatar-ring{to{transform:rotate(1turn)}}
.hunter-photo{position:absolute;inset:2px;overflow:hidden;border-radius:50%;border:4px solid #101510;background:#201b23}
.hunter-photo img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform .45s ease}
.hunter-photo:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 34%,#eaffeb66,transparent 66%);transform:translateX(-120%)}
.hunter-avatar:after{content:"";position:absolute;right:4%;bottom:5%;width:17%;aspect-ratio:1;border-radius:50%;background:var(--lime);box-shadow:0 0 0 3px #0b100a,0 0 13px #bdff4277}
.call-sign:is(:hover,:active) .hunter-avatar{transform:translateY(-2px) scale(1.06);box-shadow:0 0 0 1px #baff4288,0 0 28px #aaff423d}
.call-sign:is(:hover,:active) .hunter-photo img{transform:scale(1.23) rotate(-4deg)}
.call-sign:is(:hover,:active) .hunter-photo:after{transform:translateX(120%);transition:transform .8s}
@media(prefers-reduced-motion:reduce){.hunter-avatar:before{animation:none}.call-sign:is(:hover,:active) .hunter-avatar{transform:none}.call-sign:is(:hover,:active) .hunter-photo img{transform:scale(1.12)}.hunter-photo:after{display:none}}
#home h1{font:700 min(6.35vw,78px)/1.15 'Space Grotesk',sans-serif;letter-spacing:-.065em;margin:26px 0;white-space:nowrap;min-height:1.15em}
#home h1 span{color:var(--lime)}
#home .typing:after{content:"";display:inline-block;width:.045em;height:.86em;vertical-align:-.06em;background:var(--lime);margin-left:.07em;animation:blinkCursor .7s steps(2) infinite}
#home h2{display:grid;font:600 clamp(18px,2vw,25px)/1.4 'Space Grotesk',sans-serif;letter-spacing:-.03em}

#home p{max-width:422px;color:#b2b9ad;font-size:16px;line-height:1.65;margin:14px 0 27px}
.terminal-line{white-space:pre;width:max-content;overflow:hidden;border-right:2px solid transparent}
@keyframes terminalType{from{width:0}to{width:calc(25ch + 1.5em + 2px)}}
@keyframes terminalCaret{0%,65%{border-color:var(--lime)}66%,100%{border-color:transparent}}
@media(prefers-reduced-motion:no-preference){.terminal-line{animation:terminalType 1.5s steps(25) both,terminalCaret .55s step-end 3}}
.hunt-links{flex-wrap:wrap;gap:10px}
.hunt-links>span{flex-basis:100%;color:var(--lime);letter-spacing:.08em}
.hunt-links a{display:inline-flex;align-items:center;gap:7px}
.hunt-links a:is(:hover,:focus-visible){color:var(--lime);background:#baff4210}
@media(max-width:420px){.hunt-links{gap:6px}.hunt-links a{padding:12px 7px;gap:4px;font-size:11px}}
.hunt-links a{padding:15px 19px;border:1px solid #515846;border-radius:4px;transition:.22s}
.hunt-links a:hover{transform:translateY(-3px);box-shadow:0 0 25px #baff4229;border-color:var(--lime)}
.scanner canvas{position:absolute;inset:16.6667%;width:66.6666%;height:66.6666%;border-radius:50%;background:radial-gradient(circle at 32% 25%,#205977,#092c43 47%,#020916 76%);box-shadow:inset 3px 2px 14px #6cf5ff88,0 0 35px #1ebbb64a;border:1px solid #70efe9}
.scanner svg{position:relative}
.scanner{position:relative;color:var(--lime);background:radial-gradient(circle,#8eff121a,transparent 68%)}
.scanner svg{width:100%;display:block}
.rotor{transform-origin:center;animation:huntSpin 34s linear infinite}



@keyframes huntSpin{to{transform:rotate(360deg)}}
@keyframes blinkCursor{50%{opacity:0}}
.readout{grid-template-columns:repeat(3,1fr);border-top:1px solid #414734}
.readout a{padding:26px 0;color:#bdc4b6;justify-content:center;flex-wrap:wrap}
.readout b{font-size:23px;color:var(--lime)}
.readout a:hover{background:#bdff420c}
#root main .glass-card,#root #hall-of-fame .honor{background:linear-gradient(120deg,#171c15,#0c0f0c);border:1px solid #343a2e;border-radius:5px;transition:.25s}
#root main .glass-card:hover,#root #hall-of-fame .honor:hover{border-color:var(--lime);transform:translateY(-4px);box-shadow:0 10px 28px #0006}
#root #about p.text-lg{border-left:2px solid var(--lime);padding-left:22px;color:#cdd2c6;font-size:17px}
#root #hall-of-fame .honor:not([href*="verify-certificate"]){color:var(--lime)!important}
#root #hall-of-fame .mark,#root #hall-of-fame .honors-tools>* button,#root #hall-of-fame label{border-radius:4px}
#root .honors-tools button[aria-pressed=true]{background:var(--lime)}
#root #hall-of-fame .honor footer{background:none;font-family:var(--mono)}
#root #arsenal .chip-hover{font-family:var(--mono);border-radius:3px}
#root #arsenal .chip-hover:hover{background:var(--lime);color:#080b05}
#root #focus .glass-card{border-top:2px solid #9cb877}
#root #focus h3{font-size:22px;letter-spacing:-.03em}
#root #contact{background-position:center}
#root #contact h2{font-size:clamp(40px,6vw,84px)}
#root :focus-visible{outline-color:var(--lime)}
@media(max-width:960px){.hunt{grid-template-columns:54% 46%}#home h1{font-size:6.7vw}.readout a{flex-direction:column;gap:5px}#root header nav ul a{padding-inline:8px;font-size:12px}}
@media(max-width:740px){#root #home{padding-top:78px}.hunt{grid-template-columns:100%;padding:24px 0;gap:22px}.scanner{width:min(100%,430px);justify-self:center}#home h1{font-size:min(12.4vw,84px);margin:22px 0}#home p{font-size:15px}.hunt-links a{padding:13px 11px;font-size:12px}.readout b{font-size:16px}.readout a{font-size:10px;text-align:center}.call-sign{gap:12px;font-size:clamp(10px,3vw,11px)}#root #about p.text-lg{padding-left:14px;font-size:15px}}
@media(prefers-reduced-motion:reduce){.rotor,#home h2:after{animation:none!important}}
#root header a.bg-signal{color:#101608}
`;

function TypedIntro(){
  const name="Pathan Aslam";
  const title="Bug Hunter & Security Researcher";
  const total=name.length+title.length;
  const [count,setCount]=useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches ? total : 0);
  useEffect(()=>{
    if(count>=total) return;
    const timer=window.setTimeout(()=>setCount(count+1),count===0 || count===name.length ? 220 : count<name.length ? 115 : 58);
    return ()=>window.clearTimeout(timer);
  },[count,total]);
  return <><h1 aria-label={name} className={count<name.length?"typing":""}>{name.slice(0,Math.min(count,7))}<span>{name.slice(7,count)}</span></h1>
    <h2 aria-label={title}>
      <span aria-hidden="true" style={{gridArea:"1 / 1",visibility:"hidden"}}>{title}</span>
      <span style={{gridArea:"1 / 1"}} className={count>=name.length && count<total?"typing":""}>{title.slice(0,Math.max(0,count-name.length))}</span>
    </h2></>;
}

export default function Hero(){
  return <section id="home">
    <style>{theme}</style>
    <div className="hunt">
      <div>
        <div className="call-sign"><span className="hunter-avatar"><span className="hunter-photo"><img src="./assets/profile.png" alt="Pathan Aslam" /></span></span><span className="terminal-line">0xaslam_xploit ~ $ whoami</span></div>
        <TypedIntro />
        <p>I test web apps and APIs for security flaws, document how they affect users, and work with teams to fix them.</p>
        <SocialLinks />
      </div>
      <Earth />
    </div>
    <div className="readout">
      <a href="#hall-of-fame"><b>{hallOfFame.length}</b> Organizations</a>
      <a href="#about"><b>Top 1%</b> TryHackMe</a>
      <a href="#focus"><b>Web + API</b> Security</a>
    </div>
  </section>
}
