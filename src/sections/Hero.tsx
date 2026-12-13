import { useEffect, useRef } from "react";
import { hallOfFame, profile } from "../data/content";

function animate(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const c = ctx;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0, time=0, last=0, visible=true, tilt=0, target=0;
  const points = Array.from({length:4800},(_,i)=>{
    const y=1-2*i/4800, r=Math.sqrt(1-y*y), a=i*2.399963;
    return [r*Math.cos(a),y,r*Math.sin(a)];
  });
  function draw(now=0){
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (!motion.matches) frame=requestAnimationFrame(draw);
    if (now && now-last<32) return;
    time+=Math.max(0,Math.min(50,now-last))*.00025;
    last=now;
    tilt+=(target-tilt)*.08;
    const size=Math.min(1400,Math.round(canvas.clientWidth*devicePixelRatio));
    if(canvas.width!==size) canvas.width=canvas.height=size;
    c.setTransform(size/700,0,0,size/700,size/2,size/2);
    c.clearRect(-350,-350,700,700);
    const glow=c.createRadialGradient(0,0,0,0,0,325);
    ["#071527","#082846","#196fa555","#008aff00"].forEach((v,i)=>glow.addColorStop([0,.57,.68,1][i],v));
    c.fillStyle=glow;c.fillRect(-350,-350,700,700);
    c.rotate(-.28+tilt);
    const hue=c.createLinearGradient(-200,-160,200,150);
    hue.addColorStop(0,"#87ffdb");hue.addColorStop(.52,"#3ddaff");hue.addColorStop(1,"#818aff");
    c.fillStyle=hue;c.strokeStyle=hue;
    for(const [x,y,z] of points){
      const u=x*Math.cos(time)-z*Math.sin(time), w=x*Math.sin(time)+z*Math.cos(time);
      const wave=Math.sin(14*y+4*u+3*Math.sin(w*3+time*2)+time*3);
      const r=210+wave*9, d=1.1+(1-w*w)*1.6+wave*.65;
      c.globalAlpha=w<0?.1:.56+.36*wave;
      c.fillRect(u*r,y*r,d,d);
    }
    for(let i=0;i<3;i++){
      c.save();c.rotate(i*1.04-.24);
      c.globalAlpha=.32;c.beginPath();c.ellipse(0,0,310-i*13,86+i*26,0,0,Math.PI*2);c.stroke();
      const a=time*(i+1)+i*2;
      c.globalAlpha=1;c.fillStyle="#edffff";c.shadowColor="#52ffff";c.shadowBlur=16;
      c.beginPath();c.arc((310-i*13)*Math.cos(a),(86+i*26)*Math.sin(a),4,0,7);c.fill();c.restore();
    }
    c.globalAlpha=1;
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;draw()});
  observer.observe(canvas);
  const reset=()=>{last=0;draw()};
  const move=(e:PointerEvent)=>{target=(e.offsetX/canvas.clientWidth-.5)*.8};
  const leave=()=>{target=0};
  canvas.addEventListener("pointermove",move);
  canvas.addEventListener("pointerleave",leave);
  document.addEventListener("visibilitychange",reset);
  motion.addEventListener("change",reset);
  window.addEventListener("resize",reset);
  draw();
  return ()=>{
    cancelAnimationFrame(frame);observer.disconnect();
    canvas.removeEventListener("pointermove",move);
    canvas.removeEventListener("pointerleave",leave);
    document.removeEventListener("visibilitychange",reset);
    motion.removeEventListener("change",reset);
    window.removeEventListener("resize",reset);
  };
}

export default function Hero(){
  const art=useRef<HTMLCanvasElement>(null);
  useEffect(()=>art.current ? animate(art.current) : undefined,[]);
  return (
    <section id="home">
      <style>{`#home{background:radial-gradient(ellipse at 76% 48%,#0b2843,transparent 49%),#040912;position:relative;isolation:isolate;overflow:hidden;padding:112px 0 0;color:#f3f8ff}
#home:before{content:"";position:absolute;inset:0;z-index:-1;background-image:linear-gradient(#75cffa0b 1px,transparent 1px),linear-gradient(90deg,#75cffa0b 1px,transparent 1px);background-size:56px 56px;mask-image:linear-gradient(90deg,transparent,#000)}
.orbit-wrap,.orbit-strip{width:min(88%,1160px);margin:auto;display:grid;align-items:center}
.orbit-wrap{grid-template-columns:53% 47%;min-height:clamp(510px,66vh,740px)}
.orbit-copy{position:relative;z-index:1;animation:arrive .8s ease-out}
@keyframes arrive{from{opacity:0;transform:translateY(18px)}}
.orbit-label,.orbit-strip{font:500 11px/1.55 'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:.12em;color:#75fbd9}
.orbit-label{display:flex;align-items:center;gap:12px}
.orbit-label img{border-radius:50%;width:44px;height:44px;object-fit:cover;border:1px solid #52daba}
.orbit-label i{width:7px;height:7px;border-radius:50%;background:#54ffd2;box-shadow:0 0 13px #38ffbd}
#home h1{font:700 clamp(78px,8.6vw,130px)/.92 'Space Grotesk',sans-serif;letter-spacing:-.075em;margin:25px 0}
#home h1 span{display:block;width:fit-content;color:transparent;background:linear-gradient(110deg,#71ffd5,#49dafa 55%,#789bff);background-clip:text}
#home h2{font:500 clamp(19px,2vw,29px)/1.3 'Space Grotesk',sans-serif;letter-spacing:-.035em}
#home p{color:#afbed0;max-width:440px;margin:14px 0 26px;line-height:1.65}
.orbit-links{display:flex;gap:12px;flex-wrap:wrap}
.orbit-links a{display:flex;gap:14px;align-items:center;font:600 14px Inter,sans-serif;padding:15px 21px;border:1px solid #ffffff35;border-radius:9px;transition:.25s}
.orbit-links a:first-child{color:#03191c;background:#6af6d2}
.orbit-links a:hover{transform:translateY(-3px);box-shadow:0 6px 30px #42ffd72b;border-color:#6af6d2}
.orbit-art{height:auto;width:127%;max-width:none;margin-left:-13%;aspect-ratio:1}
.orbit-strip{grid-template-columns:repeat(3,1fr);border-block:1px solid #9ad7ff24;padding:24px 0;color:#adbed3;gap:12px}
.orbit-strip b{color:#78f7dc;font-weight:600;display:block;font-size:15px;letter-spacing:.03em}
.orbit-strip>*{padding-left:8%;border-left:1px solid #ffffff24}
.orbit-strip>:first-child{border:none;padding:0}
#root .glass-card{background:linear-gradient(130deg,#0e1b2bde,#070d19ed);border-color:#91dbff23;border-radius:18px;transition:transform .28s,border-color .28s,box-shadow .28s}
#root .glass-card:hover{border-color:#71fadb88;transform:translateY(-4px);box-shadow:0 14px 40px #0004}
#main-content section:not(#home){scroll-margin-top:72px}
#main-content section:not(#home) h2{letter-spacing:-.045em}
@media(max-width:800px){#home{padding-top:100px;background:radial-gradient(circle at 50% 70%,#0b2843,transparent 45%),#040912}.orbit-wrap{grid-template-columns:100%}.orbit-art{width:min(115%,470px);margin:-12px 0 -8px;justify-self:center}.orbit-strip{font-size:9px;letter-spacing:0}.orbit-strip b{font-size:12px}.orbit-links a{font-size:13px;padding:13px;gap:7px}.orbit-label{font-size:10px;letter-spacing:.06em}#home h1{font-size:clamp(66px,19vw,95px)}#home p{font-size:15px}}`}</style>
      <div className="orbit-wrap">
        <div className="orbit-copy">
          <div className="orbit-label"><img src="./assets/profile.png" alt="Aslam Pathan" /><i />Open to collaboration</div>
          <h1>Aslam <span>Pathan</span></h1>
          <h2>Web &amp; API Security Researcher</h2>
          <p>I hunt for vulnerabilities in web apps and APIs and work with security teams to get them fixed.</p>
          <div className="orbit-links">
            <a href="#hall-of-fame">Hall of Fame <span aria-hidden="true">↓</span></a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <canvas className="orbit-art" ref={art} aria-hidden="true" width="700" height="700" />
      </div>
      <div className="orbit-strip">
        <a href="#focus"><b>Bug bounty</b>Security focus</a>
        <a href="#hall-of-fame"><b>{hallOfFame.length} organizations</b>Recognition</a>
        <a href="#about"><b>Top 1%</b>TryHackMe</a>
      </div>
    </section>
  );
}
