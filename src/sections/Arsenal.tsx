import { Code2, Radar, Cpu, ScanLine, Boxes } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { useGlassHover } from "../hooks/useGlassHover";
import { arsenal } from "../data/content";

const categoryIcons: Record<string, typeof Code2> = {
  "Security Tools": Radar,
  "Operating Systems": Cpu,
  Specializations: ScanLine,
  "Other Tools": Boxes,
};

function ArsenalCard({ category, items }: { category: string; items: string[] }) {
  const { ref, onMouseMove } = useGlassHover<HTMLDivElement>();
  const Icon = categoryIcons[category] ?? Code2;

  return (
    <div ref={ref} onMouseMove={onMouseMove} className="glass-card h-full rounded-2xl p-6">
      <span className="glass-card-sheen" aria-hidden="true" />
      <div className="relative z-[1] flex items-center gap-3">
        <div className="arsenal-emblem">
          <Icon className="h-6 w-6 text-signal-bright" strokeWidth={1.7} aria-hidden="true" />
        </div>
        <h3 className="font-display text-base font-semibold text-mist-100">{category}</h3>
      </div>
      <div className="relative z-[1] mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="chip-hover rounded-full border border-mist-100/10 bg-mist-100/[0.02] px-3 py-1.5 font-mono text-xs text-mist-300 hover:border-signal/40 hover:bg-signal-soft hover:text-signal-bright"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Arsenal() {
  const categories = Object.entries(arsenal);

  return (
    <section id="arsenal" className="border-b border-mist-100/[0.06] py-[clamp(3.5rem,6vw,5.5rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <style>{`
          #arsenal .arsenal-emblem{position:relative;isolation:isolate;display:grid;place-items:center;flex:none;width:56px;height:60px;transform-style:preserve-3d;filter:drop-shadow(0 5px 3px #0008)}
          .arsenal-emblem:before,.arsenal-emblem:after{content:'';position:absolute;inset:0;clip-path:polygon(50% 0,98% 23%,98% 77%,50% 100%,2% 77%,2% 23%);background:linear-gradient(150deg,#ebffbf,#bfff40 31%,#4b6c1c 65%,#97cd37)}
          .arsenal-emblem:after{inset:2px 3px 6px;background:radial-gradient(ellipse at 30% 10%,#3d5128,#101809 76%)}
          #root #arsenal .arsenal-emblem svg{position:relative;z-index:1;color:var(--lime);margin-bottom:4px;filter:drop-shadow(0 0 5px #bdff4255)}
          #root #arsenal .chip-hover{border-radius:7px;box-shadow:0 2px 0 #030503;display:inline-flex;align-items:center;gap:7px;max-width:100%}
          #arsenal .chip-hover:before{content:'';width:4px;height:4px;border-radius:50%;background:#81936b;flex:none}
          #arsenal .chip-hover:hover:before{background:var(--lime);box-shadow:0 0 7px var(--lime)}
          @media(prefers-reduced-motion:no-preference){
            .arsenal-emblem,#arsenal .chip-hover{transition:transform .28s,filter .28s,box-shadow .28s}
            #arsenal .glass-card:is(:hover,:active) .arsenal-emblem{transform:perspective(320px) rotateX(var(--logo-pitch,12deg)) rotateY(var(--logo-yaw,-14deg)) translateY(-4px) scale(1.06);filter:drop-shadow(0 8px 8px #baff422b)}
            #root #arsenal .chip-hover:hover{transform:perspective(220px) translateY(-3px) rotateX(10deg);box-shadow:0 3px #405422,0 7px 14px #0007}
          }
        `}</style>
        <SectionHeading
          eyebrow="Toolkit"
          title="My Arsenal"
          subtitle="The tools, operating systems and techniques I use in security research."
        />

        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {categories.map(([category, items], i) => (
            <Reveal key={category} delay={i * 0.06}>
              <ArsenalCard category={category} items={items} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
