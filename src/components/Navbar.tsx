import { useEffect, useState } from "react";
import { Menu, X, Linkedin, ShieldCheck } from "lucide-react";
import { nav, profile } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = nav.map(item=>document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));
    const sync = () => {
      setScrolled(window.scrollY > 12);
      const line = Math.min(window.innerHeight * .4, 280);
      const current = sections.filter(el=>el.getBoundingClientRect().top<=line).pop();
      if(current) setActive("#"+current.id);
    };
    sync();
    window.addEventListener("scroll",sync,{passive:true});
    window.addEventListener("resize",sync);
    return ()=>{
      window.removeEventListener("scroll",sync);
      window.removeEventListener("resize",sync);
    };
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-ink-950/75 backdrop-blur-xl border-b border-mist-100/[0.07]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <style>{`
#root :is(header,.site-footer){background:linear-gradient(110deg,#10150ff5,#090c09f5 55%,#12180ef5);backdrop-filter:blur(18px);box-shadow:0 8px 32px #0003}
#root :is(header,.site-footer) a[data-link]{position:relative;isolation:isolate;overflow:hidden;white-space:nowrap;transition:color .2s,box-shadow .25s,background .25s,transform .2s;border-radius:6px}
#root :is(header,.site-footer) a[data-link=section]{display:block;padding:11px 15px;color:#c9d1c3}
#root :is(header,.site-footer) a[data-link=section]:before{content:"";position:absolute;inset:0;opacity:0;background:radial-gradient(72px at var(--spot,50%) 100%,#baff4538,transparent);transition:opacity .3s;z-index:-1}
#root :is(header,.site-footer) a[data-link=section]:after{content:"";position:absolute;bottom:0;left:14%;right:14%;height:2px;background:linear-gradient(90deg,transparent,#bfff42 30%,#f0ffc0 50%,#bfff42 70%,transparent);box-shadow:0 -2px 12px #baff4266;transform:scaleX(0);transition:transform .28s ease}
#root :is(header,.site-footer) a[data-link=section]:is(:hover,:focus-visible,[aria-current=true],:active){color:var(--lime);background:#baff420a}
#root :is(header,.site-footer) a[data-link=section]:is(:hover,:focus-visible,[aria-current=true],:active):before{opacity:1}
#root :is(header,.site-footer) a[data-link=section]:is(:hover,:focus-visible,[aria-current=true],:active):after{transform:scaleX(1)}
#root :is(header,.site-footer) a[data-link=section][aria-current=true]{box-shadow:inset 0 0 0 1px #c0ff4233}
#root :is(header,.site-footer) a[data-link=social]{color:#101708;background:var(--lime);font-weight:700;border:0;box-shadow:0 0 18px #c0ff421a}
#root :is(header,.site-footer) a[data-link=social]:after{content:"↗";transition:transform .25s}
#root :is(header,.site-footer) a[data-link=social]:before{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 25%,#ffffff99 50%,transparent 75%);transform:translateX(-110%);z-index:-1}
#root :is(header,.site-footer) a[data-link=social]:is(:hover,:focus-visible){box-shadow:0 0 22px #c0ff4240;transform:translateY(-2px)}
#root :is(header,.site-footer) a[data-link=social]:is(:hover,:focus-visible):before{transform:translateX(110%);transition:transform .65s}
#root :is(header,.site-footer) a[data-link=social]:is(:hover,:focus-visible):after{transform:translate(2px,-2px)}
#root :is(header,.site-footer) a[data-link]:active{transform:scale(.96)}
#root header nav>a svg{transition:transform .35s,filter .35s}
#root header nav>a:hover svg{transform:rotate(-14deg);filter:drop-shadow(0 0 5px #bcff44)}
#root #mobile-nav{background:#0c100b}
#root #mobile-nav[aria-hidden=true]{visibility:hidden}
#root #mobile-nav[aria-hidden=false]{max-height:calc(100dvh - 74px);overflow-y:auto}
#root #mobile-nav a[data-link=section]{padding:13px 16px}
#root #mobile-nav a[data-link=section]:after{inset:20% auto 20% 0;height:auto;width:3px;background:var(--lime)}
#root #mobile-nav[aria-hidden=false] li{animation:menuEnter .32s both}
#root #mobile-nav li:nth-child(2){animation-delay:35ms}
#root #mobile-nav li:nth-child(3){animation-delay:70ms}
#root #mobile-nav li:nth-child(4){animation-delay:105ms}
#root #mobile-nav li:nth-child(5){animation-delay:140ms}
#root #mobile-nav li:nth-child(6){animation-delay:175ms}
#root #mobile-nav li:nth-child(7){animation-delay:210ms}
@keyframes menuEnter{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}
@media(min-width:768px) and (max-width:1050px){#root header nav a[data-link=section]{padding:10px 7px;font-size:12px}#root header nav{padding-inline:14px}#root header nav a[data-link=social]{padding:9px;font-size:12px}}
@media(min-width:768px) and (max-width:880px){#root header nav>a span{font-size:11px}#root header nav a[data-link=section]{padding-inline:5px;font-size:11px}#root header nav a[data-link=social]:after{display:none}}
@media(prefers-reduced-motion:reduce){#root :is(header,.site-footer) *{animation:none!important;transition:none!important}}
      `}</style>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-mist-100"
        >
          <ShieldCheck className="h-5 w-5 text-signal" strokeWidth={1.75} aria-hidden="true" />
          <span>
            ASLAM<span className="text-signal">.</span>PATHAN
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                data-link="section"
                onPointerMove={e=>{
                  const link=e.currentTarget;
                  link.style.setProperty("--spot",e.clientX-link.getBoundingClientRect().left+"px");
                }}
                className={`rounded-full px-4 py-2 font-mono text-[13px] transition-colors ${
                  active === item.href
                    ? "text-signal-bright"
                    : "text-mist-400 hover:text-mist-100"
                }`}
                aria-current={active === item.href ? "true" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            data-link="social" href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-mist-100/15 bg-mist-100/[0.03] px-4 py-2 font-mono text-[13px] text-mist-100 transition-colors hover:border-signal/40 hover:text-signal-bright"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            LinkedIn
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mist-100/15 text-mist-100 lg:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-nav" aria-hidden={!open}
        className={`lg:hidden overflow-hidden border-b border-mist-100/[0.07] bg-ink-950/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                data-link="section"
                onPointerMove={e=>{
                  const link=e.currentTarget;
                  link.style.setProperty("--spot",e.clientX-link.getBoundingClientRect().left+"px");
                }}
                aria-current={active===item.href?"true":undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-3 font-mono text-sm ${
                  active === item.href ? "text-signal-bright" : "text-mist-300"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              data-link="social" href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-mist-100/15 px-4 py-3 font-mono text-sm text-mist-100"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              Connect on LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
