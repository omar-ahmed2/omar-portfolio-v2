# Omar Ahmed — Portfolio

**[Omar Ahmed’s portfolio](https://omar-portfolio-v2.vercel.app/)** · front-end developer working in React, Co-Founder and CTO of ELKAWERA (elkawera.com).

English by default, with an [Arabic version](https://omar-portfolio-v2.vercel.app/ar/),
dark/light modes, and the Thmanyah typeface.

## Stack

- **React 18 + TypeScript (TSX)** — Vite
- **Tailwind CSS** — theme tokens (`lime`, `orange`, `ink`, `mut`, `page`) map to CSS
  variables in `src/styles/index.css`; the special effects (brush strokes, neon glows,
  grid backdrop, marquee) live there too under the design-system classes
- **CSS and IntersectionObserver** for section reveals and brush movement. Motion respects `prefers-reduced-motion`.

## Structure

```
src/
  data/content.ts     all copy (AR + EN), projects, experience, contacts — edit here
  data/icons.ts       inline SVG icon set (generated from Lucide + Simple Icons)
  components/         Icon, Brush, Topbar, SectionHead, Marquee, Backdrop
  sections/           Home, Stack, Work, Experience, Contact
  hooks/useSite.ts    language switch, theme, and preview parameters
  hooks/useAnimations.ts  motion and section reveals
  styles/index.css    Tailwind + the design system
public/
  fonts/              Thmanyah woff2 (not committed — see below)
  assets/proj/        project screenshots
```

## Run

```bash
npm install
./scripts/fetch-fonts.sh   # one time: downloads the official Thmanyah files
npm run dev
```

Build: `npm run build` → `dist/`, with prerendered English and Arabic pages.
Type check: `npm run typecheck`.

## Fonts (important)

The site uses the official **Thmanyah** fonts (Serif Display, Serif Text, Sans) from
[font.thmanyah.com](https://font.thmanyah.com). Their license allows use on websites and
apps but **forbids redistributing the font files**, so the `.woff2` files are gitignored
and `scripts/fetch-fonts.sh` downloads them from the official source instead.
Without that step the site falls back to system serif/sans.

## Notes

- Contact form opens WhatsApp with the composed message (no backend needed).
- `/` serves English and `/ar/` serves Arabic.
- `?theme=light`, `?snap=1`, and `?only=home|stack|work|experience|contact` are preview options.
