import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import data from "./data/portfolio";
import { Cursor, Grain, Nav, Preloader, ScrollProgress } from "./components/chrome";
import Hero from "./components/Hero";
import { About, Contact, Education, Experience, Marquee, Skills, Work } from "./components/Sections";

export default function App() {
  const [ready, setReady] = useState(false);
  const lenis = useRef(null);

  // Theme colours from the data file -> CSS variables
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--accent", data.theme.accent);
    r.setProperty("--accent2", data.theme.accent2);
    document.title = `${data.name} — ${data.role}`;
  }, []);

  // Buttery smooth scrolling (also handles in-page #anchor links)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.09, anchors: { offset: -40 } });
    lenis.current = l;
    let raf;
    const loop = (t) => {
      l.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
    };
  }, []);

  // Lock scroll during preloader
  useEffect(() => {
    if (ready) lenis.current?.start();
    else lenis.current?.stop();
  }, [ready]);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Grain />
      <ScrollProgress />
      <Nav lenis={lenis} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}
