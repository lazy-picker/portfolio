# Aryan Patkar — Portfolio

A Da Vinci notebook–style personal portfolio: aged parchment, sepia ink,
hand-drawn gears and slowly turning mechanical sketches. Built with
**Next.js 15**, **React 19**, **Tailwind CSS v4** and **Framer Motion**.
Zero external assets — every gear, gauge, sketch and ornament is inline SVG.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to GitHub Pages

This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`)
that builds and deploys the static export to GitHub Pages on every push to
`main`.

1. Push to `main`.
2. In GitHub repo settings, set **Pages → Source** to **GitHub Actions**.
3. The site publishes at `https://<username>.github.io/portfolio/`.

## Deploy to Vercel

You can also deploy on Vercel:

```bash
npx vercel
```

Or import the repo at [vercel.com/new](https://vercel.com/new).

## Where to edit things

| What | File |
| --- | --- |
| Name, email, GitHub / LinkedIn URLs | `lib/data.ts` |
| Project cards (title, repo, blurb, tags) | `lib/data.ts` → `projects` |
| Skills / instrument groups | `lib/data.ts` → `stack` |
| Marquee words | `lib/data.ts` → `marquee` |
| Section copy | `components/About.tsx`, `components/Contact.tsx` |
| Colours, fonts, paper texture, animations | `app/globals.css` (`@theme`) |
| Gear geometry | `lib/gear.ts` |

## The moving parts

- **Gears** — procedurally generated SVG paths (`lib/gear.ts`), spun with CSS
  (`spin-slow`, `spin-medium`, `spin-fast`, `spin-reverse`, `spin-hover`).
- **Ink sketches** — hand-drawn underlines that draw themselves on scroll
  (`components/SketchUnderline.tsx`), corner marks and ornamental rules.
- **Gauge** — sketched dial with a gently swaying needle (`components/Gauge.tsx`).
- **Drifting ink and paper grain** — layered SVG turbulence, fibre lines and a
  slow multiply-blended drift (`app/globals.css`, `components/Background.tsx`).
- **Wax seal, stamps and drop caps** — CSS-only period details.
- **Tilt cards** — pointer-driven 3D tilt (`components/TiltCard.tsx`).
- All animation is disabled under `prefers-reduced-motion`.

## Structure

```
app/            layout, page, global styles, favicon
components/     Hero, Projects, About, Stack, Contact + gear/gauge/sketch parts
lib/            content data and procedural gear geometry
public/         empty by design (assets are inline SVG)
```
