# FORGE 3D — AI Character Pipeline LMS

The complete AI-assisted 3D character creation course. 9 modules, 100% free resources. From concept art to game engine export.

## Stack
- React 18 + Vite
- No external UI libraries — pure CSS-in-JS
- Persistent progress via localStorage
- Zero backend required

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel (Recommended)

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel
```
Follow prompts. Vercel auto-detects Vite.

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import from GitHub
3. Select the repo — Vercel auto-detects Vite settings
4. Click Deploy → done ✓

Build settings (auto-detected, no changes needed):
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

## Features
- 9 complete modules with full resource libraries
- Persistent progress tracking (localStorage)
- Module detail views with tabs: Overview / Tools / Resources / Assignments
- Collapsible sidebar with per-module progress rings
- Community links section
- Recommended learning path guide
- Gritty game-art dark aesthetic

## Customization
All module content is in `src/App.jsx` in the `MODULES` array at the top.
Each module has: tools, videos, docs, assignments, outcome.
