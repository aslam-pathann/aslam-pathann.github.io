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
import Achievements from "./sections/Achievements";
import HallOfFame from "./sections/HallOfFame";
import Arsenal from "./sections/Arsenal";
import SecurityFocus from "./sections/SecurityFocus";
import Methodology from "./sections/Methodology";
import Platforms from "./sections/Platforms";
import ResponsibleDisclosure from "./sections/ResponsibleDisclosure";
import YouTubeSection from "./sections/YouTubeSection";
import Contact from "./sections/Contact";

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

      <main id="main-content">
        {gallery ? <>
          <style>{theme}{`
            #root main #hall-of-fame{padding-top:120px;min-height:90vh;scroll-margin-top:0}
            #root #hall-of-fame h2:before{content:none}
            .return-home{display:block;width:fit-content;margin:0 auto 56px;color:var(--lime);font:500 14px var(--mono);padding:14px 20px;border:1px solid var(--edge);border-radius:5px}
            .return-home:hover{border-color:var(--lime)}
          `}</style>
          {gallery === "#appreciation-letters" ? <Letters /> : gallery === "#certificates" ? <Certificates /> : <HallOfFame />}
          <a className="return-home" href="/#home">← Back to portfolio</a>
        </> : <>
        <Hero />
        <About />
        <Achievements />
        <SecurityProfiles />
        <Arsenal />
        <SecurityFocus />
        <Methodology />
        <Platforms />
        <ResponsibleDisclosure />
        <YouTubeSection />
        <Contact />
        </>}
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
