import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import data from "../data/portfolio";
import { CountUp, FadeUp, Magnetic, ScrollText, SectionTitle, SplitReveal, Tilt } from "./fx";

/* ============ Velocity marquee: speeds up & flips with scroll ============ */
const wrap = (min, max, v) => ((((v - min) % (max - min)) + (max - min)) % (max - min)) + min;

function VelocityRow({ items, baseVelocity }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);
  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });
  const row = [...items, ...items];
  return (
    <div className="marquee-row">
      <motion.div className="marquee-track" style={{ x }}>
        {row.map((s, i) => (
          <span key={i} className="marquee-item">
            {s} <span className="marquee-star">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  const all = data.skills.flatMap((g) => g.items);
  if (!all.length) return null;
  const half = Math.ceil(all.length / 2);
  return (
    <section className="marquee">
      <div className="marquee-tilt">
        <VelocityRow items={all.slice(0, half)} baseVelocity={-3} />
        <VelocityRow items={all.slice(half)} baseVelocity={3} />
      </div>
    </section>
  );
}

/* ============ About ============ */
export function About() {
  return (
    <section className="section" id="about">
      <SectionTitle index={1} title="About me" />
      <ScrollText text={data.about} />
      {data.stats.length > 0 && (
        <div className="stats">
          {data.stats.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.1} className="stat">
              <div className="stat-value">
                <CountUp value={s.value} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </FadeUp>
          ))}
        </div>
      )}
    </section>
  );
}

/* ============ Work: pinned horizontal scroll of tilt cards ============ */
function useIsDesktop() {
  const [d, setD] = useState(() => window.matchMedia("(min-width: 900px)").matches);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 900px)");
    const f = () => setD(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return d;
}

function ProjectCard({ p, i }) {
  const [a, b] = p.gradient ?? [data.theme.accent2, data.theme.accent];
  return (
    <Tilt className="card">
      <div className="card-art" style={{ "--c1": a, "--c2": b }}>
        {p.image ? <img src={p.image} alt={p.title} /> : <div className="card-blob" />}
        <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
        {p.metric && <span className="card-metric">{p.metric}</span>}
      </div>
      <div className="card-body">
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        {(p.link || p.repo) && (
          <div className="card-links">
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer">
                Live ↗
              </a>
            )}
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer">
                Code ↗
              </a>
            )}
          </div>
        )}
      </div>
    </Tilt>
  );
}

export function Work() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const desktop = useIsDesktop();
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const sx = useSpring(x, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // Re-measure whenever the track's size changes (web fonts loading, images, resize),
    // so the last card always scrolls fully into view.
    const measure = () => setDist(Math.max(0, track.scrollWidth - window.innerWidth));
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    [...track.children].forEach((c) => ro.observe(c));
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [desktop]);

  if (!data.projects.length) return null;

  if (!desktop)
    return (
      <section className="section" id="work">
        <SectionTitle index={2} title="Selected work" />
        <div className="cards-stack">
          {data.projects.map((p, i) => (
            <FadeUp key={p.title}>
              <ProjectCard p={p} i={i} />
            </FadeUp>
          ))}
        </div>
      </section>
    );

  return (
    <section className="work-pin" id="work" ref={ref} style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="work-sticky">
        <motion.div className="work-track" ref={trackRef} style={{ x: sx }}>
          <div className="work-intro">
            <SectionTitle index={2} title="Selected work" />
            <p className="muted">Highlights from building data & backend systems at scale. Keep scrolling →</p>
          </div>
          {data.projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </motion.div>
        <motion.div className="work-progress" style={{ scaleX: scrollYProgress }} />
      </div>
    </section>
  );
}

/* ============ Experience: line draws itself as you scroll ============ */
export function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  if (!data.experience.length) return null;
  return (
    <section className="section" id="experience">
      <SectionTitle index={3} title="Experience" />
      <div className="timeline" ref={ref}>
        <div className="timeline-rail">
          <motion.div className="timeline-fill" style={{ scaleY }} />
        </div>
        {data.experience.map((e, i) => (
          <motion.div
            className="job"
            key={e.company + e.period}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
          >
            <motion.span
              className="job-dot"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.2 }}
            />
            <div className="job-head">
              <div>
                <h3 className="job-company">{e.company}</h3>
                <div className="job-role">{e.role}</div>
              </div>
              <div className="job-meta">
                <span>{e.period}</span>
                <span className="muted">{e.location}</span>
              </div>
            </div>
            <ul className="job-points">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="tags">
              {e.tech.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ============ Skills: chips pop in with a stagger, wobble on hover ============ */
export function Skills() {
  if (!data.skills.length) return null;
  return (
    <section className="section" id="skills">
      <SectionTitle index={4} title="Toolbox" />
      <div className="skill-groups">
        {data.skills.map((g, gi) => (
          <FadeUp key={g.group} delay={gi * 0.08} className="skill-group">
            <h4>{g.group}</h4>
            <motion.div
              className="chips"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {g.items.map((s) => (
                <motion.span
                  key={s}
                  className="chip"
                  data-cursor="hover"
                  variants={{
                    hidden: { opacity: 0, scale: 0.5, y: 20 },
                    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 18 } },
                  }}
                  whileHover={{ scale: 1.12, rotate: [0, -4, 4, 0], transition: { duration: 0.35 } }}
                >
                  {s}
                </motion.span>
              ))}
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ============ Education + certifications ============ */
export function Education() {
  const certs = data.certifications ?? [];
  if (!data.education.length && !certs.length) return null;
  return (
    <section className="section" id="education">
      <SectionTitle index={5} title="Learning" />
      <div className="edu-grid">
        {data.education.map((e) => (
          <FadeUp key={e.school}>
            <Tilt className="edu-card" max={6}>
              <span className="edu-label">Education</span>
              <h3>{e.school}</h3>
              <p>{e.degree}</p>
              <span className="muted">{e.period}</span>
            </Tilt>
          </FadeUp>
        ))}
        {certs.map((c, i) => (
          <FadeUp key={c} delay={0.1 * (i + 1)}>
            <Tilt className="edu-card" max={6}>
              <span className="edu-label">Certification</span>
              <h3>{c}</h3>
            </Tilt>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ============ Contact + footer ============ */
function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{t} IST</span>;
}

export function Contact() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(data.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <section className="contact" id="contact" ref={ref}>
      <motion.div style={{ scale }} className="contact-inner">
        <FadeUp>
          <span className="section-index">(06) — What's next?</span>
        </FadeUp>
        <SplitReveal as="h2" text="Let's build" className="contact-big" />
        <SplitReveal as="h2" text="something big." className="contact-big outline" delay={0.3} />
        <div className="contact-actions">
          <Magnetic strength={0.5}>
            <a className="contact-orb" href={`mailto:${data.email}`}>
              <span>Say hello</span>
            </a>
          </Magnetic>
          <button className="copy-btn" onClick={copy}>
            {copied ? "Copied ✓" : data.email}
          </button>
          {data.resumeUrl && (
            <a className="btn btn-ghost" href={data.resumeUrl} target="_blank" rel="noreferrer">
              <span>Résumé ↗</span>
            </a>
          )}
        </div>
      </motion.div>
      <footer className="footer">
        <div className="footer-socials">
          {data.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="roll-link">
              <span data-text={s.label}>{s.label}</span>
            </a>
          ))}
        </div>
        <div className="footer-meta">
          <span>
            {data.location} · <LocalTime />
          </span>
          <span>
            © {new Date().getFullYear()} {data.name}
          </span>
        </div>
      </footer>
    </section>
  );
}
