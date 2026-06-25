# Muhammad Arbi — Cinematic Portfolio

A premium, desktop-first, single-scroll **digital exhibition** built around Muhammad Arbi's real achievements. Rather than a traditional resume page, the experience presents a young developer's story as a cinematic journey: a persistent, evolving crystalline 3D sculpture grows in complexity as the visitor scrolls through nine pinned sections.

> "The youngest in the room. Rarely the quietest mind."

## Design Direction — "Obsidian Observatory"
Void-black gallery, lit only by **Ignition Cyan (`#22D3EE`)** and **Electric Blue (`#3B82F6`)**. Oversized Cormorant Garamond serif display type, Space Mono exhibit plaques, and scroll-as-camera motion. Black is treated as the gallery, not the background; light is the only luxury.

## Tech Stack
| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript + Vite 7 |
| 3D / WebGL | Three.js · React Three Fiber · drei · postprocessing (Bloom, Vignette) |
| Animation | GSAP ScrollTrigger · Framer Motion · Lenis smooth-scroll |
| Styling | Tailwind CSS 4 (OKLCH tokens) |
| Shaders | Custom GLSL (simplex-noise distortion + fresnel) |

This is a **100% static, frontend-only** project. There is no backend, database, or server-side secret — so it can be hosted on any static host.

## Project Structure
```
client/
  index.html              ← fonts + meta + favicon
  src/
    data/content.ts        ← single source of truth (all resume content)
    three/
      Scene.tsx            ← fixed WebGL canvas + bloom
      Sculpture.tsx        ← evolving crystal, shards, particles, shaders
    components/            ← NavRail, Plaque, Logo, Intro
    hooks/useReveal.ts     ← GSAP scroll reveals
    lib/scroll.ts          ← global scroll-progress signal
    pages/Home.tsx         ← the nine cinematic sections
    index.css              ← Obsidian Observatory design tokens
vercel.json               ← Vercel static deploy config
vite.config.ts            ← build → dist/public
```

## Local Development
```bash
pnpm install      # or: npm install
pnpm run dev      # http://localhost:3000
```

## Build
```bash
pnpm run build    # outputs static files to dist/public
```

---

## Deploying to Vercel (recommended)
This repo ships with `vercel.json` already configured. Two ways:

**Option A — Dashboard (easiest)**
1. Push this code to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel reads `vercel.json` automatically:
   - Build Command: `vite build`
   - Output Directory: `dist/public`
4. Click **Deploy**. Done.

**Option B — CLI**
```bash
npm i -g vercel
vercel        # follow prompts; settings come from vercel.json
vercel --prod
```

---

## Deploying to GitHub Pages
GitHub Pages serves from a sub-path (`/<repo-name>/`), so set Vite's `base` first.

1. In `vite.config.ts`, add inside `defineConfig({ ... })`:
   ```ts
   base: "/<your-repo-name>/",
   ```
2. Build and publish the `dist/public` folder:
   ```bash
   pnpm run build
   npm i -D gh-pages
   npx gh-pages -d dist/public
   ```
3. In your repo: **Settings → Pages → Branch: `gh-pages` / root**.

> Tip: Vercel needs no `base` change; only GitHub Pages does because of the sub-path.

---

## Updating Content
All text comes from **`client/src/data/content.ts`** — edit that one file to change any headline, timeline entry, project, skill, or achievement. No other code changes required.

## Notes
- **Desktop-first** by design; mobile automatically switches to a lighter, lower-DPR render and hides the side rail.
- Honors `prefers-reduced-motion`: animations and smooth-scroll are disabled for users who request it.
- All content is factual and derived solely from the provided resume.
