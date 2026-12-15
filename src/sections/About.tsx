import { Globe, Webhook, Bug, Bot, Crosshair } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { useGlassHover } from "../hooks/useGlassHover";
import { profile } from "../data/content";

const interests = [
  "Web Application Security",
  "API Security Testing",
  "Bug Bounty Hunting",
  "AI Security — Learning",
  "Offensive Security",
];

export default function About() {
  const { ref, onMouseMove } = useGlassHover<HTMLDivElement>();

  return (
    <section id="about" className="border-b border-mist-100/[0.06] py-[clamp(3.5rem,6vw,5.5rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="About" title="Who is Aslam Pathan?" />

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal delay={0.1}>
            <div className="space-y-4 text-lg leading-relaxed text-mist-200">
              {profile.aboutLong.split("\n\n").map((paragraph,i) => (
                <p key={i} className={i===0 ? "text-mist-100" : undefined}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div ref={ref} onMouseMove={onMouseMove} className="glass-card rounded-2xl p-6">
              <span className="glass-card-sheen" aria-hidden="true" />
              <h3 className="relative z-[1] font-mono text-xs uppercase tracking-[0.2em] text-mist-500">
                Primary Interests
              </h3>
              <style>{`
                .interest-list{display:grid;gap:9px;margin-top:18px;position:relative;z-index:1}
                .interest-list li{display:flex;align-items:center;gap:12px;padding:10px;border:1px solid #35402e;border-radius:10px;background:linear-gradient(110deg,#1b2416,#0c100b);color:#edf4e5;font:500 15px/1.35 'Space Grotesk',sans-serif}
                .interest-list .interest-icon{display:grid;place-items:center;width:35px;height:35px;flex:none;border-radius:9px;background:#bcff4212;color:var(--lime);box-shadow:inset 0 0 0 1px #bdff4226}
                .interest-list li:is(:hover,:active){border-color:#bdff42aa;box-shadow:inset 3px 0 var(--lime),0 6px 16px #0003;color:var(--lime)}
                .interest-list li:is(:hover,:active) .interest-icon{color:#10160d;background:var(--lime);box-shadow:0 0 16px #bcff4238}
                .interest-list em{font:500 10px var(--mono);padding:4px 6px;border-radius:5px;background:#c0ff4210;color:var(--lime);margin-left:auto}
                @media(prefers-reduced-motion:no-preference){.interest-list li,.interest-icon{transition:.25s}.interest-list li:hover{transform:translateX(4px)}.interest-list li:hover .interest-icon{transform:perspective(150px) rotateY(-18deg) scale(1.08)}}
              `}</style>
              <ul className="interest-list">
                {interests.map((item,i)=>{
                  const Icon=[Globe,Webhook,Bug,Bot,Crosshair][i] ?? Globe;
                  const [title,status]=item.split(' — ');
                  return <li key={item}><span className="interest-icon"><Icon size={19} aria-hidden="true"/></span>{title}{status && <em>{status}</em>}</li>;
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
