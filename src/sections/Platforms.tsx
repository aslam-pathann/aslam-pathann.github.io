import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { useGlassHover } from "../hooks/useGlassHover";
import { platforms } from "../data/content";

const logos:Record<string,string>={
  'TryHackMe':'/profiles/tryhackme.svg','Hack The Box':'/profiles/hackthebox.svg',
  'HackerOne':'/profiles/hackerone.svg','Bugcrowd':'/profiles/bugcrowd.svg','Com Olho':'/profiles/comolho.png',
  'picoCTF':mark('<path fill="#14446c" d="M9 11h46v32H35l-9 10V43H9z"/><text x="32" y="32" fill="white" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="16">pico</text><text x="43" y="56" fill="#137e88" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="14">CTF</text>'),
  'PortSwigger Web Security Academy':mark('<rect x="5" y="5" width="54" height="54" rx="12" fill="#ff6633"/><path d="M31 9v12H17v12h29v11H32v11M31 21h14L20 44h12" fill="none" stroke="white" stroke-width="4" stroke-linejoin="round"/>')
};
function mark(body:string){
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+body+'</svg>');
}
function PlatformCard({ name, note }: { name: string; note: string }) {
  const { ref, onMouseMove } = useGlassHover<HTMLDivElement>();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className="glass-card flex h-full flex-col justify-between gap-6 rounded-2xl p-5"
    >
      <span className="glass-card-sheen" aria-hidden="true" />
      <span className="practice-logo" aria-hidden="true">
        <img src={logos[name]} alt="" width="42" height="42" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.hidden=true}}/>
        <b>{name==='picoCTF'?'picoCTF':name==='PortSwigger Web Security Academy'?'PS':name.slice(0,2)}</b>
      </span>
      <div className="relative z-[1]">
        <h3 className="font-display text-base font-semibold text-mist-100">{name}</h3>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-500">{note}</p>
      </div>
    </div>
  );
}

export default function Platforms() {
  return (
    <section className="border-b border-mist-100/[0.06] py-[clamp(3.5rem,6vw,5.5rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <style>{`
          .practice-logo{position:relative;display:grid;place-items:center;width:68px;height:68px;background:linear-gradient(140deg,#fff,#dbe5d8);border:1px solid #fff;border-radius:17px;box-shadow:0 4px #859480,0 10px 18px #0008;transform-style:preserve-3d}
          .practice-logo img{width:46px;height:46px;object-fit:contain;transform:translateZ(9px);filter:drop-shadow(0 3px 2px #0002)}
          .practice-logo img:not([hidden])+b{display:none}.practice-logo b{color:#112112;font:700 13px var(--mono)}
          @media(prefers-reduced-motion:no-preference){
            .practice-logo{transition:transform .32s,box-shadow .32s}
            .glass-card:is(:hover,:active) .practice-logo{transform:perspective(360px) translateY(-5px) rotateX(var(--logo-pitch,10deg)) rotateY(var(--logo-yaw,-15deg));box-shadow:0 5px #78866a,0 14px 25px #0009,0 0 22px #bcff4230}
          }
        `}</style>
        <SectionHeading
          eyebrow="Practice"
          title="Platforms & Practice"
        />

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform, i) => (
            <Reveal key={platform.name} delay={i * 0.05}>
              <PlatformCard name={platform.name} note={platform.note} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
