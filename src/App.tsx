import { useLayoutEffect, useState } from "react";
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
const isGallery = () => window.location.hash === "#hall-of-fame";

export default function App() {
  const [gallery, setGallery] = useState(isGallery);

  useLayoutEffect(() => {
    const route = () => setGallery(isGallery());
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);

  useLayoutEffect(() => {
    document.title = gallery ? "Hall of Fame | Pathan Aslam" : homeTitle;
    const destination = document.getElementById(window.location.hash.slice(1));
    if (gallery || !destination) window.scrollTo({top:0,behavior:"instant"});
    else destination.scrollIntoView({behavior:"instant"});
  }, [gallery]);
  return (
    <div className="min-h-screen bg-ink-950">
      <a
        href={gallery ? "#hall-of-fame" : "#main-content"}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink-950"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Atmosphere />
      <Navbar key={gallery ? "gallery" : "portfolio"} />

      <main id="main-content">
        {gallery ? <>
          <style>{theme}{`
            #root main #hall-of-fame{padding-top:120px;min-height:90vh;scroll-margin-top:0}
            #root #hall-of-fame h2:before{content:none}
            .return-home{display:block;width:fit-content;margin:0 auto 56px;color:var(--lime);font:500 14px var(--mono);padding:14px 20px;border:1px solid var(--edge);border-radius:5px}
            .return-home:hover{border-color:var(--lime)}
          `}</style>
          <HallOfFame />
          <a className="return-home" href="#home">← Back to portfolio</a>
        </> : <>
        <Hero />
        <About />
        <Achievements />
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
