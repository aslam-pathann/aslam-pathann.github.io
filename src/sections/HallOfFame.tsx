import { useState } from "react";
import { Award, ArrowUpRight, Search, Trophy } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { hallOfFame } from "../data/content";

const groups = ["All", "Hall of Fame", "Certificates"];
const entries = hallOfFame.map(item => ({
  ...item,
  domain: new URL(item.href).hostname.replace(/^www\./,""),
  group: item.cta === "View Certificate" ? 2 : 1
}));

export default function HallOfFame() {
  const [group, select] = useState(0);
  const [query, search] = useState("");
  const visible = entries.filter(e => (!group || e.group === group) &&
    (e.org+" "+e.domain).toLowerCase().includes(query.trim().toLowerCase()));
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
      .honor{position:relative;isolation:isolate;overflow:hidden;padding:22px;display:block;max-width:550px;border:1px solid #aecfff26;border-radius:18px;background:linear-gradient(125deg,#101f32,#08101e);transition:transform .28s,border-color .28s,box-shadow .28s}
      .honor:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(240px at var(--x,50%) var(--y,50%),currentColor,transparent);opacity:0;transition:opacity .3s}
      .honor:hover:before,.honor:focus-visible:before{opacity:.14}
      .honor:hover,.honor:focus-visible{transform:translateY(-5px);border-color:currentColor;box-shadow:0 15px 32px #0006}
      .honor .mark{display:grid;place-items:center;width:44px;height:44px;border:1px solid currentColor;border-radius:14px;background:#ffffff06;transition:transform .3s}
      .honor:hover .mark{transform:rotate(-9deg) scale(1.08)}
      .honor h3{margin:18px 0 3px;font:600 23px 'Space Grotesk',sans-serif;letter-spacing:-.03em;color:#f1f7ff;overflow-wrap:anywhere}
      .honor small{font:12px monospace;color:#adbed3;overflow-wrap:anywhere}
      .honor footer{border-top:1px solid #abcfff22;margin-top:20px;padding-top:15px;font:500 13px Inter,sans-serif}
      .honor footer svg{transition:transform .3s}
      .honor:hover footer svg{transform:translate(3px,-3px)}
      @media(max-width:660px){.honors-tools label{width:100%}.honors-tools button{padding:10px 8px;font-size:12px}.honors-tabs{gap:5px}}
      @media(prefers-reduced-motion:reduce){.honor,.honor *{transform:none!important}}
      `}</style>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Recognition" title="Hall of Fame & Recognition"
          subtitle="Explore public acknowledgments and certificates from my security research." />
        <div className="honors-tools">
          <div className="honors-tabs">
            {groups.map((name,i)=><button key={name} type="button" aria-pressed={group===i} onClick={()=>select(i)}>
              {name} <span>{entries.filter(e=>!i||e.group===i).length}</span>
            </button>)}
          </div>
          <label><Search size={17}/><input type="search" placeholder="Search name or domain" aria-label="Search recognition by name or domain" value={query} onChange={e=>search(e.target.value)}/></label>
        </div>
        <p role="status" className="text-sm text-slate-400">{visible.length} of {entries.length} organizations</p>
        {!visible.length && <button className="mt-5 text-teal-300" onClick={()=>{search("");select(0)}}>No matches. Clear filters</button>}
        <div className="honors-grid">
          {visible.map(e=>{
            const Icon=e.group===1?Trophy:Award;
            return <a className="honor" key={e.href} href={e.href} target="_blank" rel="noopener noreferrer"
              style={{color:e.group===1?"#71efd5":"#ffcf83"}}
              onPointerMove={event=>{
                const node=event.currentTarget, rect=node.getBoundingClientRect();
                node.style.setProperty("--x",event.clientX-rect.left+"px");
                node.style.setProperty("--y",event.clientY-rect.top+"px");
              }}>
              <div className="honors-row"><span className="mark"><Icon size={22}/></span>
                <small>{e.reports ? e.reports+(e.reports===1?" report":" reports") : e.group===1?"Hall of Fame":"Certificate"}</small>
              </div>
              <h3>{e.org}</h3><small>{e.domain}</small>
              <footer className="honors-row">{e.cta}<ArrowUpRight size={18}/></footer>
            </a>
          })}
        </div>
      </div>
    </section>
  );
}
