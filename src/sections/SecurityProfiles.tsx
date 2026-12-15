import { ArrowUpRight } from "lucide-react";
import { TypedHeading } from "../components/SectionHeading";

type Profile = {name:string; note:string; logo:string; handle:string; url:string};
const profiles: Profile[] = [
  {
    "name": "TryHackMe",
    "note": "Top 1% | Hands-on Security Labs",
    "logo": "tryhackme.svg",
    "handle": "aslampathan1280",
    "url": "https://tryhackme.com/p/aslampathan1280"
  },
  {
    "name": "Hack The Box",
    "note": "Penetration Testing & CTF Challenges",
    "logo": "hackthebox.svg",
    "handle": "",
    "url": "https://profile.hackthebox.com/"
  },
  {
    "name": "Cyber Com Olho",
    "note": "Vulnerability Research & Bug Bounty",
    "logo": "comolho.png",
    "handle": "pathanaslam1280",
    "url": "https://cyber.comolho.com/researcher/profile/pathanaslam1280/"
  },
  {
    "name": "HackerOne",
    "note": "Responsible Vulnerability Disclosure",
    "logo": "hackerone.svg",
    "handle": "pathanaslam1280",
    "url": "https://hackerone.com/pathanaslam1280?type=user"
  },
  {
    "name": "Bugcrowd",
    "note": "Bug Bounty & Security Research",
    "logo": "bugcrowd.svg",
    "handle": "0xaslam_xploit",
    "url": "https://bugcrowd.com/h/0xaslam_xploit"
  }
];

export default function SecurityProfiles(){
  return <section id="security-profiles" aria-labelledby="profiles-command">
    <style>{`
      #security-profiles{padding:clamp(48px,6vw,86px) 0;border-bottom:1px solid var(--edge)}
      #security-profiles .profiles-command{color:var(--lime);font:500 14px var(--mono);letter-spacing:.04em}
      #root #security-profiles h2:before{display:none}
      #security-profiles .profile-list{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:30px}
      #security-profiles .profile-card{display:flex;flex-direction:column;position:relative;padding:18px 15px;border-radius:14px;border:1px solid #364235;background:linear-gradient(145deg,#172016,#0b0f0d 68%);transition:.25s}
      #security-profiles a.profile-card:is(:hover,:focus-visible){transform:translateY(-5px);border-color:var(--lime);box-shadow:0 12px 32px #baff4214}
      .profile-card img{width:50px;height:50px;border-radius:12px;padding:9px;object-fit:contain;background:#fff;transition:.3s}
      .profile-card img[src*="hackthebox"],.profile-card img[src*="tryhackme"]{background:#202b3b}
      .profile-card svg{position:absolute;right:16px;top:18px;color:var(--lime);transition:.25s}
      .profile-card:hover svg{transform:translate(2px,-2px)}
      .profile-card:hover img{transform:scale(1.08)}
      #security-profiles h3{font-size:19px;font-weight:600;margin:20px 0 8px;color:#f6faf3}
      #security-profiles .profile-note{font:14px/1.55 Inter,sans-serif;color:#bac6bc;margin:0 0 22px}
      #security-profiles .profile-user{margin-top:auto;border-top:1px solid #394334;padding-top:14px;font:500 12px var(--mono);color:var(--lime);overflow-wrap:anywhere}
      @media(max-width:1050px){#security-profiles .profile-list{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:720px){#security-profiles .profile-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:480px){#security-profiles .profile-list{grid-template-columns:1fr}#security-profiles .profile-card{padding-left:80px}#security-profiles .profile-card img{position:absolute;left:14px}#security-profiles h3{margin:0 22px 6px 0}#security-profiles .profile-note{margin-bottom:12px}}
      @media(prefers-reduced-motion:reduce){#security-profiles .profile-card,#security-profiles .profile-card *{transition:none!important;transform:none!important}}
      #security-profiles .profile-action{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:7px;min-height:44px;margin-top:14px;border:1px solid #bfff4266;border-radius:8px;background:#bdff4209;font:600 12px var(--mono);color:var(--lime)}
      #security-profiles .profile-action svg{position:static;color:inherit}
      #security-profiles .profile-card:is(:hover,:focus-visible,:active) .profile-action{color:#10160d;background:var(--lime);box-shadow:0 5px 20px #c0ff4226}
      @media(prefers-reduced-motion:no-preference){.profile-action{transition:.25s}.profile-action:after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,#ffffff80,transparent 70%);transform:translateX(-110%)}.profile-card:is(:hover,:focus-visible) .profile-action:after{transform:translateX(110%);transition:transform .65s}}
    `}</style>
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div id="profiles-command" className="profiles-command">$ cat security_profiles</div>
      <TypedHeading title="Cybersecurity Profiles" className="mt-3 font-display text-3xl font-semibold text-mist-100 sm:text-4xl"/>
      <div className="profile-list">{profiles.map(({name,note,logo,handle,url})=>{
        const body=<><span className="profile-emblem"><img src={"/profiles/"+logo} alt="" width="50" height="50"/></span><h3>{name}</h3><p className="profile-note">{note}</p><span className="profile-user">{handle?"@"+handle:"HTB portal"}</span><span className="profile-action"><span aria-hidden="true">&gt;_</span>{handle?"View profile":"Open HTB"}<ArrowUpRight size={16} aria-hidden="true"/></span></>;
        return url ? <a className="profile-card" href={url} key={name} target="_blank" rel="noopener noreferrer">{body}</a> : <article key={name} className="profile-card">{body}</article>
      })}</div>
    </div>
  </section>
}
