import SecurityProfiles from "./sections/SecurityProfiles";
import Letters from "./sections/Letters";
import { useLayoutEffect, useState } from "react";
import Certificates from "./sections/Certificates";
import Navbar from "./components/Navbar";
import Atmosphere from "./components/Atmosphere";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";

import Hero, { theme } from "./sections/Hero";
import About from "./sections/About";
import HallOfFame from "./sections/HallOfFame";
import Arsenal from "./sections/Arsenal";
import SecurityFocus from "./sections/SecurityFocus";
import Methodology from "./sections/Methodology";
import Platforms from "./sections/Platforms";

const homeTitle = document.title;
const galleryPath = "#" + location.pathname.slice(1).replace(/\.html$/, "");
const isGallery = () => ["#appreciation-letters","#hall-of-fame","#certificates"].includes(galleryPath) ? galleryPath : "";

function useSmoothScroll() {
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let target = 0;
    let wheelActive = false;
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      wheelActive = false;
    };
    const glide = (to: number, wheel = false) => {
      const start = window.scrollY;
      const time = performance.now();
      stop();
      target = Math.max(0, Math.min(to, document.documentElement.scrollHeight - innerHeight));
      wheelActive = wheel;
      const distance = target - start;
      const duration = wheel ? 250 : Math.min(950, 360 + Math.sqrt(Math.abs(distance)) * 8);
      const tick = (now: number) => {
        const t = motion.matches ? 1 : Math.min(1, Math.max(0, (now-time)/duration));
        const eased = wheel ? 1 - (1-t)**3 : t*t*(3-2*t);
        window.scrollTo({top:start + distance*eased, behavior:"instant"});
        if (t < 1) frame = requestAnimationFrame(tick);
        else stop();
      };
      frame = requestAnimationFrame(tick);
    };
    const wheel = (e: WheelEvent) => {
      if (motion.matches || !e.cancelable || e.defaultPrevented || e.ctrlKey || e.metaKey ||
          e.shiftKey || e.altKey || e.deltaX || !e.deltaY || document.body.style.overflow === "hidden" ||
          (e.deltaMode === 0 && (Math.abs(e.deltaY) < 60 || !Number.isInteger(e.deltaY))) ||
          (e.target instanceof Element && e.target.closest("input,textarea,select,#mobile-nav,[contenteditable]"))) {
        stop();
        return;
      }
      const delta = e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1);
      const from = wheelActive && (target-scrollY)*delta > 0 ? target : scrollY;
      e.preventDefault();
      glide(from + delta,true);
    };
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || event.defaultPrevented || event.button ||
          event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      if (event.target.closest('button[aria-label="Back to top"]')) {
        event.preventDefault();
        event.stopPropagation();
        glide(0);
        return;
      }
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.hash === "#main-content" || isGallery() || link.hash === "#hall-of-fame") return;
      const section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null,"",link.hash);
      const offset = document.querySelector("header nav")?.getBoundingClientRect().height ?? 76;
      glide(scrollY + section.getBoundingClientRect().top - offset);
    };
    window.addEventListener("wheel",wheel,{passive:false});
    document.addEventListener("click",click,true);
    const cancelEvents = ["pointerdown","touchstart","keydown","hashchange","popstate","resize"];
    cancelEvents.forEach(type=>window.addEventListener(type,stop,{passive:true}));
    return () => {
      stop();
      window.removeEventListener("wheel",wheel);
      document.removeEventListener("click",click,true);
      cancelEvents.forEach(type=>window.removeEventListener(type,stop));
    };
  },[]);
}

export default function App() {
  useSmoothScroll();
  const [gallery, setGallery] = useState(isGallery);

  useLayoutEffect(() => {
    const route = () => {
      if (["#appreciation-letters","#hall-of-fame","#certificates"].includes(location.hash)) {
        location.replace("/"+location.hash.slice(1)+".html");
        return;
      }
      setGallery(isGallery());
    };
    route();
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);

  useLayoutEffect(() => {
    document.title = gallery === "#appreciation-letters" ? "Appreciation Letters | Pathan Aslam" : gallery === "#certificates" ? "Certificates | Pathan Aslam" : gallery ? "Hall of Fame | Pathan Aslam" : homeTitle;
    const destination = document.getElementById(window.location.hash.slice(1));
    if (gallery || !destination) window.scrollTo({top:0,behavior:"instant"});
    else destination.scrollIntoView({behavior:"instant"});
  }, [gallery]);
  return (
    <div className="min-h-screen bg-ink-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink-950"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Atmosphere />
      <Navbar key={gallery || "portfolio"} />

      <style>{`
        @media (prefers-reduced-motion:no-preference){
          @keyframes scopeSweep{
            0%{transform:translateY(-100%);opacity:0}
            14%,65%{opacity:1}
            100%{transform:translateY(100vh);opacity:0}
          }
          @keyframes scopeReveal{from{opacity:.45;translate:0 8px}to{opacity:1;translate:0 0}}
          .route-sweep{position:fixed;z-index:110;pointer-events:none;inset:0 0 auto;height:72px;
            background:linear-gradient(transparent,#baff4214),repeating-linear-gradient(90deg,transparent 0 31px,#c0ff4212 31px 32px);
            mask-image:linear-gradient(transparent,black);animation:scopeSweep .58s cubic-bezier(.22,.64,.32,1) both}
          .route-sweep:after{content:'';position:absolute;inset:auto 0 0;height:2px;background:linear-gradient(90deg,transparent,#baff42 28%,#f4ffcf,#baff42 72%,transparent);box-shadow:0 -2px 14px #baff4288}
          .route-sweep + main > section:first-of-type{animation:scopeReveal .36s ease-out}
          #root header a[data-link]:is(:hover,:focus-visible){text-shadow:0 0 13px #baff4277}
        }
      `}</style>
      {document.referrer.startsWith(location.origin + '/') && <div className="route-sweep" aria-hidden="true"/>}
      <main id="main-content">
        {gallery ? <>
          <style>{theme}{`
            #root main #hall-of-fame{padding-top:120px;min-height:90vh;scroll-margin-top:0}
            #root .certs dialog{width:min(98vw,2048px)}
            #root .certs dialog img{height:max(160px,calc(94dvh - 132px));object-fit:contain}
            #root .cert-pic img,#root .letter-preview img{transform:none;filter:none;image-rendering:auto}
            #root .letter-preview{height:clamp(360px,35vw,480px);padding:12px;grid-template-rows:minmax(0,1fr)} #root .letter-preview img{height:100%;width:100%;object-fit:contain}
            #root #hall-of-fame h2:before{content:none}
          `}</style>
          {gallery === "#appreciation-letters" ? <Letters /> : gallery === "#certificates" ? <Certificates /> : <HallOfFame />}
        </> : <>
        <Hero />
        <About />
        <SecurityProfiles />
        <Arsenal />
        <style>{`#root .practice-logo:has(img[src$="tryhackme.svg"]){background:#172337;border-color:#536681}#root .practice-logo img[src$="tryhackme.svg"]{filter:none;transform:none;width:50px;height:50px}#root #focus .glass-card .h-11{background:#c0ff4210;border-color:#c0ff4240}#root #focus .glass-card svg{color:var(--lime)!important}`}</style>
        <Methodology />
        <SecurityFocus />
        <Platforms />
        </>}
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
