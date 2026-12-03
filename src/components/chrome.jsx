// Site-wide chrome: preloader, custom cursor, nav, scroll progress, grain.
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useScroll, useSpring } from "motion/react";
import data from "../data/portfolio";
import { Magnetic } from "./fx";

/* ---------- Preloader: counter 0→100 then curtain wipes up ---------- */
export function Preloader({ onDone }) {
  const [n, setN] = useState(0);
  const [show, setShow] = useState(true);
  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 9));
      setN(v);
      if (v === 100) {
        clearInterval(id);
        setTimeout(() => setShow(false), 350);
      }
    }, 45);
    return () => clearInterval(id);
  }, []);
  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="preloader"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="preloader-logo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {data.shortName}
          </motion.div>
          <div className="preloader-bar">
            <motion.div className="preloader-fill" style={{ scaleX: n / 100 }} />
          </div>
          <div className="preloader-count">{n}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Cursor: dot + lagging ring, grows over interactive things ---------- */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 300, damping: 28, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 300, damping: 28, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!e.target.closest?.("a, button, [data-cursor='hover']"));
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", d);
    window.addEventListener("mouseup", u);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", d);
      window.removeEventListener("mouseup", u);
    };
  }, [x, y]);

  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} />
      <motion.div
        className="cursor-ring"
        style={{ x: rx, y: ry }}
        animate={{ scale: down ? 0.7 : hover ? 2.2 : 1, opacity: hover ? 0.9 : 0.5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </>
  );
}

/* ---------- Scroll progress bar ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

/* ---------- Nav: hides on scroll down, shows on scroll up ---------- */
const LINKS = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];
export function Nav({ lenis }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(
    () =>
      scrollY.on("change", (v) => {
        const prev = scrollY.getPrevious() ?? 0;
        setHidden(v > prev && v > 200);
      }),
    [scrollY]
  );
  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    if (lenis?.current) lenis.current.scrollTo(href, { offset: -40 });
    else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <motion.nav
        className="nav"
        animate={{ y: hidden && !open ? "-120%" : "0%" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Magnetic>
          <a href="#top" className="nav-logo" onClick={(e) => go(e, "#top")}>
            {data.shortName}
            <span className="accent">.</span>
          </a>
        </Magnetic>
        <ul className="nav-links">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={(e) => go(e, href)} className="roll-link">
                <span data-text={label}>{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <button className={`burger ${open ? "open" : ""}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <span />
          <span />
        </button>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {LINKS.map(([label, href], i) => (
              <motion.a
                key={href}
                href={href}
                onClick={(e) => go(e, href)}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.07 }}
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Grain() {
  return <div className="grain" aria-hidden />;
}
