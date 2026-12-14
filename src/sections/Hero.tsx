import { Trophy, Award, Mail, ArrowUpRight } from "lucide-react";
import { certificateCount } from "./Certificates";
import { letterCount } from "./Letters";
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
    const hubs=[[72,22],[0,51],[139,36],[104,1],[55,25],[18,-34],[151,-34],[-74,41],[-122,38],[-46,-23],[-99,19],[-77,-12],[31,30],[116,40],[37,56]].map(([lon,lat])=>
      [Math.cos(lat*rad)*Math.sin(lon*rad),-Math.sin(lat*rad),Math.cos(lat*rad)*Math.cos(lon*rad)]);
    const paths=[[0,1],[0,3],[0,4],[3,2],[3,6],[4,5],[1,12],[7,1],[7,8],[8,10],[10,11],[11,9],[9,7],[2,8],[13,14],[12,4],[13,0],[14,1],[5,9]].map(([i,j])=>
      Array.from({length:61},(_,k)=>{
        const t=k/60;
        const v=hubs[i].map((n,m)=>n*(1-t)+hubs[j][m]*t);
        const scale=(1+.16*Math.sin(Math.PI*t))/Math.hypot(...v);
        return v.map(n=>n*scale);
      }));
    c.setTransform(2,0,0,2,540,540);
    const ocean=c.createRadialGradient(-60,-80,5,0,0,180);
    ocean.addColorStop(0,"#104958");ocean.addColorStop(.72,"#061c2a");ocean.addColorStop(.95,"#093042");ocean.addColorStop(1,"#38c8ce");
    const dots=c.createLinearGradient(-90,-160,80,165);
    dots.addColorStop(0,"#defe7c");dots.addColorStop(.48,"#54ffbd");dots.addColorStop(1,"#1495ec");
    let frame=0,last=0,time=0;
    const draw=(now=0)=>{
      if(!reduced.matches) frame=requestAnimationFrame(draw);
      if(now && now-last<32)return;
      time+=Math.min(65,now-last)/1000;last=now;
      const angle=1.04+time*.105,s=Math.sin(angle),q=Math.cos(angle);
      const project=([x,y,z]:number[])=>[178*(x*q-z*s),178*y,x*s+z*q];
      c.clearRect(-270,-270,540,540);
      c.save();c.rotate(-.22);
      const disc=(x:number,y:number,r:number)=>{
        c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
      };
      c.shadowColor="#10d8ec99";c.shadowBlur=55;c.fillStyle=ocean;disc(0,0,180);
      c.shadowBlur=0;c.fillStyle=dots;
      for(const [x,y,z] of points){
        const depth=x*s+z*q;
        if(depth>0){c.globalAlpha=.26+.74*depth;disc((x*q-z*s)*178,y*178,.55+depth*.98)}
      }
      c.globalAlpha=1;c.lineCap="round";
      paths.forEach((path,i)=>{
        const phase=(time*.38+i*.381)%1;
        const color=i%3===0?"#ceff48":"#60faff";
        c.strokeStyle=color;
        let prev=project(path[0]);
        for(let k=1;k<=60;k++){
          const p=project(path[k]);
          if(p[2]>0 && prev[2]>0){
            const tail=Math.max(0,1-(phase-k/60)*4);
            const light=k/60<=phase?tail:0;
            c.globalAlpha=Math.min(1,p[2]*4)*(.35+.65*light);
            c.lineWidth=1+1.8*light;
            c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(p[0],p[1]);c.stroke();
          }
          prev=p;
        }
        const [x,y,z]=project(path[Math.round(phase*60)]);
        if(z>.06){
          c.globalAlpha=1;c.shadowColor=color;c.shadowBlur=15;c.fillStyle="white";disc(x,y,2.3);c.shadowBlur=0;
        }
      });
      hubs.forEach((hub,i)=>{
        const [x,y,z]=project(hub);
        if(z<.1)return;
        const pulse=(time*.53+i*.27)%1;
        c.globalAlpha=1;c.fillStyle="#c7ff42";c.shadowColor="#baff33";c.shadowBlur=16;
        disc(x,y,i===0?6:4);c.shadowBlur=0;c.fillStyle="#fff";disc(x,y,2);
        c.strokeStyle="#cdff63";c.globalAlpha=1-pulse;c.lineWidth=1.5;
        c.beginPath();c.arc(x,y,6+pulse*14,0,7);c.stroke();
      });
      c.restore();
    };
    const reset=()=>{cancelAnimationFrame(frame);last=0;draw()};
    reset();
    reduced.addEventListener("change",reset);
    return ()=>{cancelAnimationFrame(frame);reduced.removeEventListener("change",reset)};
  },[]);
  return <div className="scanner" role="img" aria-label="Rotating Earth with light trails connecting pulsing network nodes">
    <canvas ref={ref} width="1080" height="1080"/>
    <svg viewBox="0 0 540 540" fill="none" aria-hidden="true">
      <defs><path id="earth-ring" d="M45 270a225 225 0 1 1 450 0a225 225 0 1 1 -450 0"/></defs>
      <g stroke="#c0ff42">
        <circle cx="270" cy="270" r="258" opacity=".45" strokeDasharray="1 7" strokeWidth="6"/>
        <circle cx="270" cy="270" r="202" opacity=".25" strokeDasharray="34 6 2 6"/>
        <g opacity=".08" transform="rotate(-12.6 270 270)">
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
#root main{color:var(--light)}
#root main>section{background:var(--paper);border-color:var(--edge);scroll-margin-top:68px}
#root main>section:nth-child(even){background:#0e110e}
#root main>section:not(#home) h2{font-size:clamp(30px,4vw,54px);line-height:1.1;letter-spacing:-.055em;color:var(--light)}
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
.scanner canvas{position:absolute;inset:0;width:100%;height:100%}
.scanner svg{position:relative}
.scanner{position:relative;color:var(--lime);background:radial-gradient(circle,#8eff121a,transparent 68%)}
.scanner svg{width:100%;display:block}
.rotor{transform-origin:center;animation:huntSpin 54s linear infinite}



@keyframes huntSpin{to{transform:rotate(360deg)}}
@keyframes blinkCursor{50%{opacity:0}}
.readout{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;padding:6px 0 36px;align-items:stretch}
.readout a{--tone:#c0ff42;--rim:#709e20;position:relative;min-width:0;padding:25px 22px;gap:22px;color:#f3f6ed;border-radius:19px;border:1px solid #526044;background:radial-gradient(ellipse at var(--sx,10%) var(--sy,0%),#caff5422,transparent 68%),linear-gradient(125deg,#20291b,#10140f 65%);box-shadow:inset 0 1px 0 #ffffff21,0 5px 0 #242e1d,0 6px 0 #455234,0 16px 24px #0007;transform-style:preserve-3d}
.readout a:nth-child(2){--tone:#d4ff84;--rim:#7caa3b}
.readout a:nth-child(3){--tone:#acf65b;--rim:#548b22}
.readout a:before{content:'';position:absolute;inset:0;border-radius:inherit;background:repeating-linear-gradient(120deg,transparent 0 7px,#d5ff8012 7px 8px);mask-image:linear-gradient(100deg,transparent 56%,black);pointer-events:none}
.readout .stat-mark{display:grid;place-items:center;flex:none;width:66px;aspect-ratio:1;border-radius:50%;color:#17220c;background:linear-gradient(145deg,#f7ffd8 0%,var(--tone) 42%,var(--rim));border:1px solid #e5ff9f;box-shadow:inset 0 0 0 4px #ffffff29,inset 0 0 0 6px #22310b55,0 2px 0 var(--rim),0 5px 0 #41571a,0 10px 14px #000a;transform:translateZ(18px) rotate(-7deg)}
.readout .stat-mark svg{filter:drop-shadow(0 1px 0 #edffc6);stroke-width:2.2}
.readout .stat-copy{display:grid;gap:6px;font:600 16px/1.25 'Space Grotesk',sans-serif;transform:translateZ(12px)}
.readout b{font:700 46px/1 'Space Grotesk',sans-serif;letter-spacing:-.05em;color:var(--lime);text-shadow:0 2px #58771d,0 5px 10px #0009}
.readout .stat-arrow{position:absolute;top:17px;right:17px;color:#cfdfbd;transform:translateZ(8px)}
.readout a:is(:hover,:focus-visible){border-color:var(--lime);box-shadow:inset 0 1px #ffffff38,0 5px #33451e,0 6px #799b41,0 18px 32px #0009,0 0 22px #bcff421a}
@media(prefers-reduced-motion:no-preference){
  .readout a,.readout .stat-mark,.readout .stat-copy,.readout .stat-arrow{transition:transform .24s ease-out,border-color .25s,box-shadow .25s}
  @media(hover:hover) and (pointer:fine){
    .readout a:hover{transform:perspective(850px) translateY(-5px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}
    .readout a:hover .stat-mark{transform:translateZ(32px) rotate(5deg) scale(1.06)}
    .readout a:hover .stat-copy{transform:translateZ(24px)}
    .readout a:hover .stat-arrow{transform:translate3d(3px,-3px,18px);color:var(--lime)}
  }
  .readout a:active{transform:translateY(4px) scale(.985);box-shadow:0 2px #526044}
}
@media(max-width:1050px){.readout a{gap:14px;padding:22px 14px}.readout .stat-copy{font-size:14px}}
@media(max-width:960px){.readout{gap:12px}.readout a{padding:18px 5px;text-align:center}.readout .stat-copy{margin-top:9px}.readout .stat-mark{width:54px}}
@media(max-width:600px){.readout{gap:8px;width:94%}.readout .stat-copy{font-size:clamp(11px,2.9vw,14px);margin-top:7px}.readout .stat-mark{width:44px}.readout .stat-mark svg{width:22px}.readout .stat-copy b{font-size:33px}.readout .stat-arrow{display:none}.readout a{padding:14px 3px;border-radius:13px}}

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
@media(max-width:740px){#root #home{padding-top:78px}.hunt{grid-template-columns:100%;padding:24px 0;gap:22px}.scanner{width:min(100%,430px);justify-self:center}#home h1{font-size:min(12.4vw,84px);margin:22px 0}#home p{font-size:15px}.hunt-links a{padding:13px 11px;font-size:12px}.call-sign{gap:12px;font-size:clamp(10px,3vw,11px)}#root #about p.text-lg{padding-left:14px;font-size:15px}}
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
  const visibleTitle = title.slice(0,Math.max(0,count-name.length));
  const accentStart = title.indexOf("Security");
  return <><h1 aria-label={name} className={count<name.length?"typing":""}>{name.slice(0,Math.min(count,7))}<span>{name.slice(7,count)}</span></h1>
    <h2 aria-label={title}>
      <span aria-hidden="true" style={{gridArea:"1 / 1",visibility:"hidden"}}>{title}</span>
      <span style={{gridArea:"1 / 1"}} className={count>=name.length && count<total?"typing":""}>{visibleTitle.slice(0,accentStart)}<span style={{color:"var(--lime)"}}>{visibleTitle.slice(accentStart)}</span></span>
    </h2></>;
}

export default function Hero(){
  return <section id="home">
    <style>{theme}</style>
    <div className="hunt">
      <div>
        <div className="call-sign"><span className="hunter-avatar"><span className="hunter-photo"><img src="./assets/profile.png" alt="Pathan Aslam" /></span></span><span className="terminal-line">0xaslam_xploit ~ $ whoami</span></div>
        <TypedIntro />
        <p>My bug bounty research focuses on web application and API security. I investigate flaws in access control, account recovery, and session management, then report them responsibly so teams can protect their users.</p>
        <SocialLinks />
      </div>
      <Earth />
    </div>
    <div className="readout" role="group" aria-label="Recognition totals">
      {[
        {label:"Hall of Fame",count:hallOfFame.length,href:"/hall-of-fame.html",Icon:Trophy},
        {label:"Certificates",count:certificateCount,href:"/certificates.html",Icon:Award},
        {label:"Appreciation Letters",count:letterCount,href:"/appreciation-letters.html",Icon:Mail},
      ].map(({label,count,href,Icon})=>(
        <a key={href} href={href}
          onPointerMove={e=>{
            if(e.pointerType!=="mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const card=e.currentTarget, rect=card.getBoundingClientRect();
            const x=(e.clientX-rect.left)/rect.width, y=(e.clientY-rect.top)/rect.height;
            card.style.setProperty("--rx",(0.5-y)*10+"deg");
            card.style.setProperty("--ry",(x-0.5)*12+"deg");
            card.style.setProperty("--sx",x*100+"%");
            card.style.setProperty("--sy",y*100+"%");
          }}
          onPointerLeave={e=>{for(const v of ["--rx","--ry","--sx","--sy"]) e.currentTarget.style.removeProperty(v)}}>
          <span className="stat-mark"><Icon size={31} aria-hidden="true"/></span>
          <span className="stat-copy"><b>{count}</b>{label}</span>
          <ArrowUpRight className="stat-arrow" size={17} aria-hidden="true"/>
        </a>
      ))}
    </div>
  </section>
}
