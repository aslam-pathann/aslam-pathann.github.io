import { ShieldCheck, Linkedin, Youtube } from "lucide-react";
import { nav, profile } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer border-t border-mist-100/[0.06] bg-ink-950">
      <style>{`
        #root>div>footer.site-footer{background:linear-gradient(110deg,#10150f,#090c09 55%,#12180e);border-top:1px solid #c0ff4233}
        #root .site-footer a{width:fit-content}
        #root .site-footer a[data-link]{font:500 13px var(--mono)}
        #root .site-footer a[data-link=section]{padding:9px 14px;margin-left:-14px}
        #root .site-footer a[data-link=social]{padding:12px 17px;min-width:145px;justify-content:space-between;font-weight:700}
        #root .site-footer h3{color:var(--lime)}
        .site-footer .font-display svg{transition:transform .35s,filter .35s}
        .site-footer .font-display:is(:hover,:focus-visible) svg{transform:rotate(-14deg);filter:drop-shadow(0 0 5px #bcff44)}
      `}</style>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 font-display text-base font-semibold text-mist-100">
              <ShieldCheck className="h-5 w-5 text-signal" strokeWidth={1.75} aria-hidden="true" />
              {profile.name}
            </a>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-mist-500">
              {profile.primaryTitle}
            </p>
            <p className="mt-4 max-w-sm text-sm text-mist-400">
              Research responsibly. Learn continuously. Secure everything.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-mist-500">Navigate</h3>
            <ul className="mt-4 space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} data-link="section"
                    aria-current={location.hash===item.href && ["#appreciation-letters","#certificates","#hall-of-fame"].includes(item.href)?"true":undefined}
                    onPointerMove={e=>{
                      const link=e.currentTarget;
                      link.style.setProperty("--spot",e.clientX-link.getBoundingClientRect().left+"px");
                    }} className="text-sm text-mist-400 transition-colors hover:text-signal-bright">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-mist-500">Connect</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={profile.links.linkedin}
                  data-link="social"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-mist-400 transition-colors hover:text-signal-bright"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={profile.links.youtube}
                  data-link="social"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-mist-400 transition-colors hover:text-signal-bright"
                >
                  <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-mist-100/[0.06] pt-6 text-xs text-mist-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}. Built for security research &amp; responsible disclosure.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-600">
            status: <span className="text-signal-bright">online</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
