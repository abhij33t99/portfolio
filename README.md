# Abhijeet Karmakar — Portfolio

React + Vite + [Motion](https://motion.dev) + [Lenis](https://lenis.darkroom.engineering) smooth scroll.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Updating content
**Edit `src/data/portfolio.js` — that's it.** Every section reads from it:
name, role, rotating hero words, about text, stats, skills, highlight cards,
experience, education, certifications, socials, and theme colours.

- Add/remove array items and the layout adapts. Set an array to `[]` to hide its section.
- Card art: use `gradient: ["#hex", "#hex"]` or `image: "/projects/x.png"` (put the file in `public/`).
- Résumé button: drop `resume.pdf` in `public/` and set `resumeUrl: "/resume.pdf"`.

## Where the animations live
| Effect | File |
|---|---|
| Preloader, custom cursor, hide-on-scroll nav, circular mobile menu, scroll progress, film grain | `src/components/chrome.jsx` |
| Particle constellation (repels cursor), scramble text, letter reveal, rotating words, parallax hero | `src/components/Hero.jsx` |
| Scroll-velocity marquee, pinned horizontal scroll, 3D tilt cards, self-drawing timeline, spring chips, contact | `src/components/Sections.jsx` |
| Reusable primitives: `Magnetic`, `Scramble`, `SplitReveal`, `ScrollText`, `CountUp`, `Tilt`, `FadeUp` | `src/components/fx.jsx` |

Respects `prefers-reduced-motion`.

## Deploy
Static output, so it works on GitHub Pages, Vercel, or Netlify. For GitHub Pages under a sub-path, set `base: "/repo-name/"` in `vite.config.js`.
