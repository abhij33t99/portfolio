// Reusable animation primitives used across sections.
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  animate,
} from "motion/react";

/* ---------- Magnetic: element is pulled toward the cursor ---------- */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      data-cursor="hover"
    >
      {children}
    </motion.div>
  );
}

/* ---------- Scramble: text decodes from random glyphs ---------- */
const GLYPHS = "!<>-_\\/[]{}—=+*^?#%&@$ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export function Scramble({ text, delay = 0, duration = 1200, className = "", trigger = true }) {
  const [out, setOut] = useState(text.replace(/\S/g, " "));
  useEffect(() => {
    if (!trigger) return;
    let raf;
    let start;
    const timer = setTimeout(() => {
      const tick = (t) => {
        start ??= t;
        const p = Math.min((t - start) / duration, 1);
        const revealed = Math.floor(p * text.length);
        setOut(
          text
            .split("")
            .map((ch, i) =>
              ch === " " || i < revealed ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            )
            .join("")
        );
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [text, delay, duration, trigger]);
  return <span className={className}>{out}</span>;
}

/* ---------- SplitReveal: letters slide up from a mask, staggered ---------- */
export function SplitReveal({ text, className = "", delay = 0, stagger = 0.035, as = "span" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const Tag = motion[as];
  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text}>
      {text.split(" ").map((word, wi, arr) => (
        <span className="split-word" key={wi} aria-hidden>
          {word.split("").map((ch, ci) => (
            <span className="split-mask" key={ci}>
              <motion.span
                className="split-char"
                initial={{ y: "110%", rotate: 8 }}
                animate={inView ? { y: "0%", rotate: 0 } : {}}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: delay + (wi * 4 + ci) * stagger,
                }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
          {wi < arr.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}

/* ---------- ScrollText: words light up as you scroll past ---------- */
export function ScrollText({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`scroll-text ${className}`}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="scroll-word">
      {children}{" "}
    </motion.span>
  );
}

/* ---------- CountUp: number animates when scrolled into view ---------- */
export function CountUp({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(v) });
    return () => c.stop();
  }, [inView, value]);
  return (
    <span ref={ref}>
      {Math.round(n)}
      {suffix}
    </span>
  );
}

/* ---------- Tilt: 3D tilt + spotlight following the cursor ---------- */
export function Tilt({ children, className = "", max = 12 }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 150, damping: 15 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };
  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ rotateX: rx, rotateY: ry, "--gx": gx, "--gy": gy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
      <div className="tilt-spot" />
    </motion.div>
  );
}

/* ---------- FadeUp: generic reveal-on-scroll wrapper ---------- */
export function FadeUp({ children, delay = 0, className = "", y = 40 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- SectionTitle: numbered heading with reveal ---------- */
export function SectionTitle({ index, title }) {
  return (
    <div className="section-title">
      <FadeUp>
        <span className="section-index">({String(index).padStart(2, "0")})</span>
      </FadeUp>
      <SplitReveal as="h2" text={title} />
    </div>
  );
}
