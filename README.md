# Money Smart Kids India — Module 1 · Class 1

**Barter, Trade & Why Money Was Invented** — a teacher-paced, fully animated lesson player for ages 6–14, built with **Next.js 15 (App Router) + TypeScript + Tailwind + Framer Motion**.

The teacher steps through **38 animated scenes** (mapped 1:1 to the 13 storyboard slides, in exact order). The left "theatre stage" plays a lively, child-friendly animation for each beat; the right "teacher panel" shows the facilitation cue, expected responses, facilitator notes, and suggested timing.

Every scene, example, and animation is drawn **strictly from the Facilitation Script + Storyboard** — nothing invented, same order throughout.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Build a production bundle:

```bash
npm run build
npm run start
```

## Deploy to Vercel

This project is Vercel-ready with **zero configuration**.

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel → **New Project** → import the repo.
3. Framework preset auto-detects **Next.js**. Leave build command (`next build`) and output as default.
4. Click **Deploy**.

(Or from the CLI: `npm i -g vercel` then `vercel`.)

## How a teacher drives it

- **Next scene →** (or `→` / `Space`) advances one beat.
- **← Previous** (or `←`) goes back.
- **⟲ Restart** (or `R`) returns to the title and resets the elapsed clock.
- The **journey rail** at the top jumps straight to any of the 13 slides.
- Round 1 has a built-in **3-minute timer** (start / pause / resume) for the barter simulation.
- The two maths slides have a **Reveal the answer** button.

## Performance notes ("faster components")

- **Self-hosted fonts** via `next/font/local` (Fraunces + Nunito) — no Google Fonts request at build or runtime.
- **`LazyMotion` + `m` components** (Framer Motion) load only the DOM animation feature set, trimming the bundle.
- Only the **active scene** is mounted; scenes crossfade via `AnimatePresence`.
- Static-rendered route; first-load JS is small.
- All ambient/looping motion respects **`prefers-reduced-motion`**.

## Project structure

```
app/
  layout.tsx        # self-hosted fonts, metadata
  page.tsx          # renders <LessonPlayer/>
  globals.css       # theatre palette + base styles
  fonts/            # self-hosted woff2 (Fraunces, Nunito)
components/
  LessonPlayer.tsx  # orchestrator: state, keyboard, timer, layout
  JourneyRail.tsx   # 13-slide progress rail
  TeacherPanel.tsx  # cue / expected / note / minutes
  Controls.tsx      # prev / next / restart
  primitives/       # animated building blocks (Actor, TradeChain, Cards, etc.)
lib/
  scenes.tsx        # all 38 scenes (exact storyboard content, in order)
  types.ts          # Scene type + slide titles
  motion.ts         # shared spring/variant definitions
```

To extend the lesson, add or edit entries in `lib/scenes.tsx` — each scene is a typed object with `slide`, `phase`, `title`, `mins`, `cue`, optional `expect`/`note`, and a `Stage` component composed from the primitives.
