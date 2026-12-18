import { useState } from "react";
import { ArrowUpRight, Search, ChevronDown } from "lucide-react";
import existingLogos from "../data/recognitionLogos";
import SectionHeading from "../components/SectionHeading";
import { hallOfFame } from "../data/content";

const logos: Record<string,string> = { ...existingLogos, "sistava.com": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-3%204%2052%2052%22%3E%3Cpath%20d%3D%22M7.04%2026.63a7.98%207.98%200%200%201%207.98-7.98H31.12a7.98%207.98%200%200%201%207.98%207.98V37.37a7.98%207.98%200%200%201-7.98%207.98H22.06L15.02%2049.57V45.34a7.98%207.98%200%200%201-7.98-7.98z%22%20fill%3D%22none%22%20stroke%3D%22%23697aff%22%20stroke-width%3D%223.131%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M17.41%2028.48H28.74M17.41%2035.52H28.74M1.57%2028.20V35.80M44.58%2028.20V35.80%22%20fill%3D%22none%22%20stroke%3D%22%23697aff%22%20stroke-width%3D%223.131%22%20stroke-linecap%3D%22round%22%3E%3C%2Fpath%3E%3Cpath%20fill%3D%22%23697aff%22%20d%3D%22M27.86%2012.49a2.25%202.25%200%201%200%204.51%200a2.25%202.25%200%201%200-4.51%200z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E", "completionkit.com": "https://completionkit.com/assets/completion_kit/logo-41f91888.png" };

// Status applies to each report individually, not to the entire organization.
const reportHistory: Record<string, [string,string][]> = {
  "Save My Salary": [
    ["Email address allowed as a password","Reported"],
    ["Previous password reuse during password reset","Reported"],
    ["Missing email notification after password change","Reported"]
  ],
  "LeakSnitch": [
    ["Stored XSS in SVG profile picture uploads","Fixed"],
    ["Missing security notification after password change","Reported"],
    ["Existing sessions remain active after password change","Reported"],
    ["HTML injection in password reset emails via profile name","Reported"],
    ["Missing rate limiting on team invitation emails","Reported"],
    ["Current password reuse during password change","Reported"],
    ["Sensitive data visible after logout via browser history","Fixed"],
    ["Missing security notification after disabling 2FA","Not applicable"]
  ],
  "iAudit Global": [
    ["Authentication token stored in browser local storage","Accepted"],
    ["Current password reuse during password change","Accepted"],
    ["Missing password change notification email","Accepted"],
    ["Missing maximum password length validation during password change","Accepted"],
    ["Missing rate limiting on feedback submissions","Accepted"]
  ],
  "Sistava": [["Password Policy","Fixed"]],
  "CompletionKit": [["Missing email notification after password change or reset","Fixed"]],
  "TrekMail": [
    ["Missing maximum password length validation during registration and password change","Pending"]
  ],
  "Yorosis": [
    ["Stored HTML injection in welcome and invitation emails","Verified"]
  ],
  "Recap Innovations": [
    ["Disposable email accepted despite work or institutional email requirement","Fixed"]
  ],
  "HelloAeterna": [
    ["Unicode email normalization in magic link sign-in","Informational"]
  ],
  "Devsly": [
    ["Email verification not enforced during registration","Reported"],
    ["Current password reuse during password change","Reported"],
    ["Missing rate limiting on email change verification","Verified"],
    ["Open redirect after sign-in","Fixed"],
    ["Account enumeration through registration errors","Fixed"],
    ["DOM-based XSS in social preview","Credited"],
    ["DOM-based XSS in sitemap generator","Credited"],
    ["CSRF token issued to unauthenticated clients","Informational"],
    ["Unicode email normalization in password recovery","Not reproduced"]
  ]
};
const reviewedFindings: Record<string,string[]> = Object.fromEntries(
  Object.entries(reportHistory).map(([org,rows])=>[org,rows.map(([name])=>name)])
);
const findings: Record<string, string[]> = {
  ...reviewedFindings,
  "PodBanter": [
    "Weak password policy",
    "RSS token exposure in analytics",
    "Case-insensitive reset token validation"
  ],
  "Whir": [
    "Missing password change notification",
    "Weak password policy"
  ],
  "PESCHECK": [
    "Missing login rate limiting"
  ],
  "ISOMATE": [
    "Unicode email spoofing",
    "Stored cross-site scripting (XSS)",
    "Insufficient email change verification",
    "Session invalidation failure",
    "Missing password length limit",
    "Missing password change notification",
    "Missing admin re-authentication"
  ],
  "Social Climate": [
    "Cleartext transmission of sensitive data (CWE-319)"
  ],
  "Protectstar": [
    "Date of birth validation issue"
  ],
  "Comps.gg": [
    "Weak password policy"
  ],
  "MageArgus": [
    "Missing password reset notification"
  ],
  "Safe Secure Audit": [
    "Missing email verification at registration"
  ],
  "CyberDudeBivash": [
    "Broken access control and visitor data disclosure"
  ],
  "Panluma": [
    "Dangling DNS record (CNAME)"
  ],
  "MsgHub": [
    "SSRF protection bypass"
  ],
  "QR Vello": [
    "Weak password policy",
    "Missing password change notification",
    "Missing re-authentication for account deletion"
  ],
  "Kickbacks.ai": [
    "Password policy hardening"
  ],
  "hobbyDB": [
    "Weak password policy"
  ],
  "Tolvyn": [
    "Missing password change notification"
  ],
  "Transloadit": [
    "Weak password policy"
  ],
  "TheDploy": [
    "Missing password reset notification"
  ]
};
const letters: Record<string,string> = { PodBanter: "/letters/podbanter.jpg", Whir: "/letters/whir.jpg" };

const entries = hallOfFame.filter(item => item.cta !== "View Certificate").map(item => ({
  ...item,
  reports: reviewedFindings[item.org]?.length ?? item.reports,
  bugs: findings[item.org] ?? [],
  domain: new URL(item.href).hostname.replace(/^www\./,""),
})).sort((a,b)=>(b.reports ?? 0)-(a.reports ?? 0) || b.bugs.length-a.bugs.length);

export default function HallOfFame() {
  const [revealed, reveal] = useState("");
  const [query, search] = useState("");
  const visible = entries.filter(e => 
    [e.org,e.domain,...e.bugs].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <section id="hall-of-fame" className="py-20 border-b border-white/10">
      <style>{`
      #hall-of-fame{background:radial-gradient(ellipse at top,#11405654,transparent 60%),#050b15}
      .honors-tools,.honors-tabs,.honors-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .honors-tools,.honors-row{justify-content:space-between}
      .honors-tools{margin:32px 0 18px;gap:16px}
      .honors-tools button,.honors-tools label{display:flex;align-items:center;gap:8px;border:1px solid #a4caff30;border-radius:10px;padding:11px 14px;color:#c2cee0;font:500 14px Inter,sans-serif}
      .honors-tools button:hover,.honors-tools label:focus-within{border-color:#62eed2}
      .honors-tools button[aria-pressed=true]{color:#081923;background:#79f5d5}
      .honors-tools input{background:none;outline:none;min-width:0;width:100%}
      .honors-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:16px;margin-top:12px}
      .honor{position:relative;isolation:isolate;overflow:hidden;padding:22px;display:flex;flex-direction:column;max-width:550px;border:1px solid #aecfff26;border-radius:18px;background:linear-gradient(125deg,#101f32,#08101e);transition:transform .28s,border-color .28s,box-shadow .28s}
      .honor:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(240px at var(--x,50%) var(--y,50%),currentColor,transparent);opacity:0;transition:opacity .3s}
      .honor:hover:before,.honor:focus-visible:before{opacity:.14}
      .honor:hover,.honor:focus-visible{transform:translateY(-5px);border-color:currentColor;box-shadow:0 15px 32px #0006}
      #root #hall-of-fame .honor .mark{display:grid;place-items:center;width:58px;height:58px;border-radius:14px;background:#fff;border:1px solid #ffffff88;box-shadow:0 4px 16px #0004;transition:transform .3s,box-shadow .3s}
      .mark img{width:42px;height:42px;object-fit:contain;border-radius:8px}
      #root #hall-of-fame .honor .mark{
        position:relative;isolation:isolate;overflow:visible;
        transition:transform .26s cubic-bezier(.2,.8,.25,1),box-shadow .32s;
      }
      .honor .mark::before,.honor .mark::after{
        content:"";position:absolute;pointer-events:none;opacity:0;transition:opacity .25s;
      }
      .honor .mark::before{
        inset:-6px;border-radius:19px;padding:2px;
        background:conic-gradient(from var(--halo,0deg),#c0ff4222 10%,#c0ff42 23%,white 25%,#c0ff4222 26% 60%,#62ffcc 73%,white 75%,#c0ff4222 76%);
        -webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);
        mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);
        mask-composite:exclude;
      }
      .honor .mark::after{
        inset:0;border-radius:inherit;background:linear-gradient(112deg,transparent 38%,#ffffffa8 50%,transparent 62%) 110% 0/280% 100% no-repeat;
      }
      @property --halo{syntax:"<angle>";inherits:false;initial-value:0deg}
      @keyframes logoOrbit{to{--halo:360deg}}
      @keyframes logoGlint{from{background-position:110% 0}to{background-position:-10% 0}}
      #root #hall-of-fame .honor:is(:hover,:focus-within,:active) .mark{
        transform:perspective(320px) translateY(-2px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(1.12);
        box-shadow:0 0 16px #bcff424d,0 8px 34px #91ff3438;
      }
      .honor:is(:hover,:focus-within,:active) .mark::before{opacity:1;animation:logoOrbit 2.8s linear infinite}
      .honor:is(:hover,:focus-within,:active) .mark::after{opacity:1;animation:logoGlint .78s ease-out forwards}
      @media(prefers-reduced-motion:reduce){
        .honor .mark::before,.honor .mark::after{animation:none!important}
        .honor .mark::after{display:none}
      }
      .honor h3{margin:18px 0 3px;font:600 23px 'Space Grotesk',sans-serif;letter-spacing:-.03em;color:#f1f7ff;overflow-wrap:anywhere}
      .honor small{font:12px monospace;color:#adbed3;overflow-wrap:anywhere}
      .honors-grid{align-items:start}
      .bug-toggle{position:relative;z-index:2;display:flex;gap:9px;align-items:center;width:100%;margin-top:14px;min-height:46px;padding:8px 11px;border:1px solid #c0ff4245;border-radius:10px;background:#08121f;color:#eef5fc;font:600 14px/1.35 Inter,sans-serif;text-align:left;cursor:pointer;transition:background .24s,border-color .24s,box-shadow .24s}
      .bug-toggle .report-scope{filter:drop-shadow(0 0 4px #baff4244)}
      @media(prefers-reduced-motion:no-preference){.bug-toggle:is(:hover,:focus-visible,[aria-expanded=true]) .report-scope{transform:rotate(90deg);filter:drop-shadow(0 0 6px #baff4288)}}
      .bug-toggle svg{color:var(--lime);flex:none;transition:transform .26s}
      .bug-toggle b{margin-left:auto;padding:3px 7px;border-radius:6px;color:var(--lime);background:#c0ff4218;font:600 12px var(--mono)}
      .bug-toggle:focus-visible{outline:2px solid var(--lime);outline-offset:3px}
      .bug-toggle:is(:hover,[aria-expanded=true]){background:linear-gradient(110deg,#1d3029,#0a1521);border-color:#c0ff4288;box-shadow:0 4px 18px #bfff420d}
      .bug-toggle[aria-expanded=true] b{background:var(--lime);color:#0a1513}
      .bug-toggle[aria-expanded=true] svg:last-child{transform:rotate(180deg)}
      .bug-drawer{position:relative;z-index:1;display:grid;grid-template-rows:0fr;visibility:hidden;opacity:0;transform:translateY(-6px);transition:grid-template-rows .32s,opacity .22s,transform .32s,visibility .32s}
      .bug-drawer[aria-hidden=false]{grid-template-rows:1fr;visibility:visible;opacity:1;transform:none}
      .public-findings{min-height:0;overflow:hidden}
      @keyframes findingIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}
      @media(prefers-reduced-motion:no-preference){
        .bug-drawer[aria-hidden=false] li{animation:findingIn .28s both}
        .bug-drawer[aria-hidden=false] li:nth-child(n+2){animation-delay:.07s}
        .bug-drawer[aria-hidden=false] li:nth-child(n+3){animation-delay:.14s}
      }
      @media(prefers-reduced-motion:reduce){.bug-drawer,.bug-toggle,.bug-toggle svg{transition:none}}
      .public-findings ul{list-style:none;padding:2px 12px;margin:8px 0 0;background:#060f1dd9;border:1px solid #abcfff20;border-radius:10px;counter-reset:finding}
      .public-findings li{display:flex;align-items:baseline;gap:10px;counter-increment:finding;color:#e7eff8;padding:10px 0;font:500 15px/1.45 'Space Grotesk',sans-serif;overflow-wrap:anywhere}
      .honor .bug-toggle{font:600 15px 'Space Grotesk',sans-serif}
      .public-findings li>span{min-width:0}
      .public-findings ul{background:linear-gradient(135deg,#131c17,#09100e);border-color:#c0ff422b}
      @media(prefers-reduced-motion:no-preference){.public-findings li{transition:background .2s,color .2s,box-shadow .2s}.public-findings li:hover{background:#c0ff420a;color:white;box-shadow:-9px 0 #c0ff420a,9px 0 #c0ff420a}}
      .public-findings li+li{border-top:1px solid #abcfff1f}
      .public-findings li::before{content:counter(finding,decimal-leading-zero);color:var(--lime);font:500 11px var(--mono);flex:none}
      .honor .letter-proof{position:relative;z-index:2;display:inline-block;margin-top:10px;font:12px var(--mono);text-decoration:underline}
      .honor .recognition-link:after{content:"";position:absolute;inset:0}
      .honor:focus-within{border-color:var(--lime)}
      .honor footer{border-top:1px solid #abcfff22;margin-top:20px;padding-top:15px;font:500 13px Inter,sans-serif}
      .honor footer svg{transition:transform .3s}
      .honor:hover footer svg{transform:translate(3px,-3px)}
      @media(max-width:660px){.honors-tools label{width:100%}.honors-tools button{padding:10px 8px;font-size:12px}.honors-tabs{gap:5px}}
      @media(prefers-reduced-motion:reduce){.honor,.honor *{transform:none!important}}
      `}</style>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Recognition" title="Hall of Fame & Recognition" />
        <div className="honors-tools">
          <p role="status" className="organization-count text-sm">{visible.length} of {entries.length} organizations</p>
          <label><Search size={17}/><input type="search" placeholder="Search name, domain or bug" aria-label="Search recognition by name, domain or bug" value={query} onChange={e=>{reveal("");search(e.target.value)}}/></label>
        </div>
        {!visible.length && <button className="mt-5 text-teal-300" onClick={()=>{search("")}}>No matches. Clear search</button>}
        <div className="honors-grid">
          {visible.map(e=>{
            const open = revealed === e.org;
            const panelId = "findings-" + entries.indexOf(e);
            return <article className="honor" key={e.href}
              onPointerEnter={event=>{if(event.pointerType==="mouse") reveal(e.org)}}
              onPointerLeave={event=>{if(event.pointerType==="mouse" && !event.currentTarget.querySelector(".letter-proof:focus")) reveal("")}}
              onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget)) reveal("")}}
              onKeyDown={event=>{if(event.key==="Escape"){
                if(event.currentTarget.querySelector(".letter-proof:focus")) event.currentTarget.querySelector<HTMLButtonElement>(".bug-toggle")?.focus();
                reveal("");
              }}}
              style={{color:"var(--lime)"}}
              onPointerMove={event=>{
                const node=event.currentTarget, rect=node.getBoundingClientRect();
                if(event.pointerType==="mouse"){
                  node.style.setProperty("--rx",(0.5-(event.clientY-rect.top)/rect.height)*18+"deg");
                  node.style.setProperty("--ry",((event.clientX-rect.left)/rect.width-0.5)*22+"deg");
                }
                node.style.setProperty("--x",event.clientX-rect.left+"px");
                node.style.setProperty("--y",event.clientY-rect.top+"px");
              }}>
              <div className="honors-row"><span className="mark"><img src={logos[e.domain.replace(/^help\./,"")]} alt="" width="42" height="42" /></span>
                <small>{reviewedFindings[e.org] ? e.bugs.length+(e.bugs.length===1?" report":" reports") : e.reports ? e.reports+(e.reports===1?" report":" reports") : "Hall of Fame"}</small>
              </div>
              <h3>{e.org}</h3><small>{e.domain}</small>
              <footer><a className="honors-row recognition-link" href={e.href} target="_blank" rel="noopener noreferrer" aria-label={e.cta+" — "+e.org}>{e.cta}<ArrowUpRight size={18}/></a></footer>
              {e.bugs.length>0 && <>
                <button type="button" className="bug-toggle" aria-controls={panelId} aria-expanded={open}
                  onClick={()=>reveal(open?"":e.org)}>
                  <svg className="report-scope" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                    <path d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5"/>
                    <circle cx="12" cy="12" r="6" strokeDasharray="23 4"/>
                    <path d="M12 12l7-7"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>
                  </svg>
                  <span>{open?"Hide Bug Reports":"Show Bug Reports"}</span>
                  <b>{e.bugs.length}</b>
                  <ChevronDown size={16} aria-hidden="true"/>
                </button>
                <div id={panelId} className="bug-drawer" aria-hidden={!open}>
                <div className="public-findings">
                <ul aria-label="Security reports">{e.bugs.map(bug=><li key={bug}><span>{bug}</span></li>)}</ul>
                {letters[e.org] && <a className="letter-proof" tabIndex={open?0:-1} href={letters[e.org]} target="_blank" rel="noopener noreferrer">View public letter ↗</a>}
              </div></div></>}
            </article>
          })}
        </div>
      </div>
    </section>
  );
}
