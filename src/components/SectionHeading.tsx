import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

export function TypedHeading({title,className}:{title:string;className:string}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [count,setCount] = useState(0);
  useEffect(()=>{
    const node=heading.current;
    if(!node) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(reduced.matches || !("IntersectionObserver" in window)){
      setCount(title.length);
      return;
    }
    let timer=0;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return;
      observer.disconnect();
      let position=0;
      const type=()=>{
        setCount(++position);
        if(position<title.length) timer=window.setTimeout(type,65);
      };
      timer=window.setTimeout(type,140);
    },{threshold:0.25});
    const finish=()=>{
      observer.disconnect();
      window.clearTimeout(timer);
      setCount(title.length);
    };
    observer.observe(node);
    reduced.addEventListener("change",finish);
    return ()=>{
      observer.disconnect();
      window.clearTimeout(timer);
      reduced.removeEventListener("change",finish);
    };
  },[title]);
  const accentStart = title === "Who is Aslam Pathan?" ? title.indexOf("Aslam") : title.lastIndexOf(" ") + 1;
  return <h2 ref={heading} className={className} aria-label={title}>
    {title.slice(0,Math.min(count,accentStart))}<span style={{color:"var(--lime)"}}>{title.slice(accentStart,count)}</span>{count<title.length && <span aria-hidden="true" style={{visibility:"hidden",position:"relative"}}>
      {count>0 && <i style={{position:"absolute",left:0,top:"12%",height:".85em",width:".045em",background:"var(--lime)",visibility:"visible",animation:"blinkCursor .7s steps(2) infinite"}}/>}{title.slice(count)}
    </span>}
  </h2>;
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={align === "center" ? "text-center" : "text-left"}>
      <div
        className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-signal ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="accent-line" />
        {eyebrow}
      </div>
      <TypedHeading title={title} className="mt-3 font-display text-3xl font-semibold text-mist-100 sm:text-4xl text-balance" />
      {subtitle && (
        <p
          className={`mt-2.5 max-w-2xl text-mist-400 ${align === "center" ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
