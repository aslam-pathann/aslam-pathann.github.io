import { hallOfFame, profile } from "../data/content";

function Scanner(){
  return <div className="scanner" aria-hidden="true" onPointerMove={e=>{
    const box=e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--dx",((e.clientX-box.left)/box.width-.5)*24+"px");
    e.currentTarget.style.setProperty("--dy",((e.clientY-box.top)/box.height-.5)*24+"px");
  }} onPointerLeave={e=>{e.currentTarget.style.removeProperty("--dx");e.currentTarget.style.removeProperty("--dy")}}>
    <svg viewBox="0 0 540 540" fill="none" stroke="currentColor">
      <defs>
        <linearGradient id="shell" x2="1" y2="1">
          <stop stopColor="#efffa3"/><stop offset=".3" stopColor="#bbff32"/><stop offset="1" stopColor="#4f9008"/>
        </linearGradient>
        <pattern id="etch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V6" stroke="#091407" strokeWidth="2"/>
        </pattern>
        <linearGradient id="laser"><stop stopColor="#cdff40" stopOpacity="0"/><stop offset=".5" stopColor="white"/><stop offset="1" stopColor="#cdff40" stopOpacity="0"/></linearGradient>
      </defs>
      <g opacity=".35">
        <circle cx="270" cy="270" r="228" strokeDasharray="1 7" strokeWidth="9"/>
        <circle cx="270" cy="270" r="211"/>
        <circle cx="270" cy="270" r="154" strokeDasharray="3 5"/>
        <path d="M270 8V532M8 270H532" strokeDasharray="4 6"/>
      </g>
      <g className="rotor">
        <circle cx="270" cy="270" r="238" strokeDasharray="155 218.85" strokeWidth="2"/>
        <circle cx="270" cy="270" r="200" stroke="#ff8446" strokeDasharray="4 101" strokeWidth="8"/>
        <circle cx="270" cy="32" r="5" fill="currentColor"/>
      </g>
      <path d="M22 68V22H68 M472 22H518V68 M518 472V518H472 M68 518H22V472" strokeWidth="2"/>
      <g className="beetle">
      {[1,-1].map(side=><g key={side} transform={'translate(270 270) scale('+side+' 1)'}>
        <path d="M19 -98L37 -141L78 -164M61 -46L116 -80L124 -121M83 5L142 -14L176 10M78 68L131 103L145 154" strokeWidth="5"/>
        <path d="M62 -40L111 -66L120 -90 M88 15L140 -2L160 12 M73 77L123 108L134 141" strokeWidth="2" opacity=".65"/>
        {[[78,-164],[124,-121],[176,10],[145,154],[142,-14],[131,103]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="#0a1006" strokeWidth="3"/>)}
        <path d="M3 -114Q42 -114 47 -83L4 -73Z" fill="#1f3216" strokeWidth="2"/>
        <path d="M11 -98L32 -103L28 -92L11 -88Z" fill="#ff8544" stroke="none"/>
        <path d="M4 -65L49 -75L75 -49L79 -27L7 -41Z" fill="url(#shell)"/>
        <path d="M9 -30L82 -14Q107 93 10 148L4 116Z" fill="url(#shell)" strokeWidth="2"/>
        <path d="M27 -20L80 -10Q95 62 41 113L58 65L56 14Z" fill="url(#etch)" stroke="none"/>
        <path d="M15 94L39 67V30L19 7V-9M18 66L27 55V37L18 27" stroke="#132007" strokeWidth="4"/>
        <circle cx="19" cy="-8" r="5" fill="#132007"/>
        <path d="M86 -24L59 -81L39 -86" stroke="#f0ffbc" strokeWidth="2"/>
      </g>)}
      </g>
      <path className="laser" d="M32 270H508" stroke="url(#laser)" strokeWidth="2"/>
      <g fill="currentColor" stroke="none" fontSize="12" fontFamily="monospace" letterSpacing="2">
        <text x="38" y="48">FIG. 01</text><text x="395" y="502">BUG HUNTER</text>
      </g>
    </svg>
  </div>
}

const theme = `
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
.call-sign img{width:46px;height:46px;object-fit:cover;border-radius:5px;filter:grayscale(1);border:1px solid #768360}
#home h1{font:700 clamp(76px,8.7vw,116px)/.89 'Space Grotesk',sans-serif;letter-spacing:-.085em;margin:26px 0;text-transform:uppercase}
#home h1 span{display:block;color:var(--lime)}
#home h2{font:600 clamp(18px,2vw,25px)/1.4 'Space Grotesk',sans-serif;letter-spacing:-.03em}
#home h2:after{content:"_";color:var(--lime);animation:blinkCursor 1.2s steps(2) infinite}
#home p{max-width:422px;color:#b2b9ad;font-size:16px;line-height:1.65;margin:14px 0 27px}
.hunt-links{flex-wrap:wrap}
.hunt-links a{padding:15px 19px;border:1px solid #515846;border-radius:4px;transition:.22s}
.hunt-links a:first-child{background:var(--lime);color:#0a1005;border-color:var(--lime);font-weight:700}
.hunt-links a:hover{transform:translateY(-3px);box-shadow:0 0 25px #baff4229;border-color:var(--lime)}
.scanner{color:var(--lime);background:radial-gradient(circle,#8eff121a,transparent 68%)}
.scanner svg{width:100%;display:block}
.rotor{transform-origin:center;animation:huntSpin 34s linear infinite}
.beetle{transform:translate(var(--dx,0),var(--dy,0));transition:transform .35s ease-out;filter:drop-shadow(0 0 10px #abff2130)}
.laser{animation:sweep 5s ease-in-out infinite alternate;filter:drop-shadow(0 0 5px #aeff00)}
@keyframes sweep{from{transform:translateY(-170px)}to{transform:translateY(170px)}}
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
@media(max-width:960px){.hunt{grid-template-columns:54% 46%}#home h1{font-size:8.9vw}.readout a{flex-direction:column;gap:5px}#root header nav ul a{padding-inline:8px;font-size:12px}}
@media(max-width:740px){#root #home{padding-top:78px}.hunt{grid-template-columns:100%;padding:24px 0;gap:22px}.scanner{width:min(100%,430px);justify-self:center}#home h1{font-size:min(19vw,100px);margin:22px 0}#home p{font-size:15px}.hunt-links a{padding:13px 11px;font-size:12px}.readout b{font-size:16px}.readout a{font-size:10px;text-align:center}.call-sign{font-size:11px}#root #about p.text-lg{padding-left:14px;font-size:15px}}
@media(prefers-reduced-motion:reduce){.rotor,.laser,#home h2:after{animation:none!important}.beetle{transform:none}}
#root header a.bg-signal{color:#101608}
`;

export default function Hero(){
  return <section id="home">
    <style>{theme}</style>
    <div className="hunt">
      <div>
        <div className="call-sign"><img src="./assets/profile.png" alt="Aslam Pathan" />0xaslam_xploit ~ $ whoami</div>
        <h1>Aslam <span>Pathan</span></h1>
        <h2>Bug Hunter &amp; Security Researcher</h2>
        <p>I test web apps and APIs for security flaws, document how they affect users, and work with teams to fix them.</p>
        <div className="hunt-links">
          <a href="#hall-of-fame">Hall of Fame ↓</a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="#arsenal">Toolkit</a>
        </div>
      </div>
      <Scanner />
    </div>
    <div className="readout">
      <a href="#hall-of-fame"><b>{hallOfFame.length}</b> Organizations</a>
      <a href="#about"><b>Top 1%</b> TryHackMe</a>
      <a href="#focus"><b>Web + API</b> Security</a>
    </div>
  </section>
}
