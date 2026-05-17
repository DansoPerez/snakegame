# Snake Next

A modern, responsive web-based Snake game built with Next.js (App Router), TypeScript, Tailwind CSS, and HTML5 Canvas.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
npm run build   # production build
npm run start   # run production server
npm run lint    # ESLint
```

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Rendering | HTML5 `<canvas>` + `requestAnimationFrame` |
| State | React hooks; mutable game state in `useRef` |
| Leaderboard (planned) | Vercel KV or Supabase |
| Deployment | Vercel |

## Current Status

| Area | Status |
|------|--------|
| Next.js + TypeScript + Tailwind | Done |
| Game engine / canvas | Done |
| UI (menu, HUD, pause, game over) | Done |
| Global leaderboard / API | Done (in-memory; persists per server instance) |
| Mobile swipe + on-screen D-pad | Done |
| Themes (Neon, Minimal, Retro) | Done |
| Audio + haptics | Done |
| PWA / power-ups | Not started |

**v1.0 MVP** is playable. Run `npm run dev` and open `/` or `/play`.

## Target Architecture

```
app/
  layout.tsx                 # Server: metadata, fonts, theme provider shell
  page.tsx                   # Server: landing + top-3 leaderboard preview
  play/
    page.tsx                 # Client route wrapper → <SnakeGame />
  api/
    leaderboard/
      route.ts               # GET top 10, POST score (rate-limited)
components/
  game/                      # Client: canvas, HUD, overlays
  ui/                        # Menus, modals, buttons
lib/
  game/                      # Pure TS: grid, snake, food, collision (testable)
  storage/                   # localStorage high score
  leaderboard/               # API client types
hooks/
  useGameLoop.ts
  useSwipeControls.ts
  useKeyboardControls.ts
```

Keep game rules in **pure functions** under `lib/game/` so the canvas loop stays thin and logic is unit-testable without React.

## Roadmap

### Phase 0 — Foundation (½–1 day)

| Task | Deliverable |
|------|-------------|
| Rename branding | `metadata` title/description → “Snake Next” |
| App shell | Root layout: full-height flex, safe areas for mobile |
| Design tokens | Tailwind theme vars (grid, snake, food, HUD) |
| Env scaffold | `.env.example` for leaderboard DB keys |

**Done when:** `npm run build` passes; landing page is a shell ready for the main menu.

---

### Phase 1 — The Engine (Week 1)

**Goal:** Playable snake on canvas with keyboard controls.

**Core logic (`lib/game/`)**

- Grid config (e.g. 20×20); cell size from canvas CSS dimensions
- Types: `Direction`, `Point`, `Snake`, `GameState` (`playing` | `paused` | `gameOver`)
- Tick-based movement or `requestAnimationFrame` + delta time (cap at 60 FPS)
- Start length 3; no instant reverse; random food on unoccupied cells
- Eat → grow + score; speed increases with score (capped)
- Game over on wall or self collision

**Canvas (`components/game/GameCanvas.tsx`)**

- `"use client"`; `useRef` for canvas and mutable state (avoid per-frame `setState`)
- Draw snake, food, optional grid; re-render React only for score/HUD

**Controls**

- Arrow keys + WASD; `preventDefault` while playing

**Acceptance criteria**

- [ ] Snake moves; cannot reverse in one keypress
- [ ] Food respawns on free cells; score increments
- [ ] Speed ramps to a cap
- [ ] Game over on wall and body collision
- [ ] ~60 FPS on desktop Chrome

**Milestone:** `/play` route with working canvas prototype.

---

### Phase 2 — Modern UI & Mobile (Week 2)

**Goal:** Full screen flow, responsive canvas, touch play, local high score.

| Screen | Location |
|--------|----------|
| Main menu | `/` — title, Play, theme toggle |
| Game | `/play` — canvas + HUD |
| Pause | Overlay; ESC + button |
| Game over | Score, Play Again, Main Menu |

- HUD: current score + personal best (`localStorage`)
- Responsive canvas: square aspect ratio, `devicePixelRatio` for retina
- Mobile: swipe gestures, optional on-screen D-pad, `touch-action: none`
- Persist `snake_high_score` in `localStorage`

**Acceptance criteria**

- [ ] Menu → Play → Game Over → Play Again / Menu
- [ ] Pause/resume without corrupting game state
- [ ] Usable at 375px width; swipe works on iOS/Android

**Milestone:** Shippable offline MVP (no global leaderboard).

---

### Phase 3 — Social & Polish (Week 3)

**Goal:** Global leaderboard, audio/haptics, themes, QA.

**Backend (pick one)**

| Option | Pros | Cons |
|--------|------|------|
| Vercel KV | Simple sorted sets, Vercel-native | Vercel-centric |
| Supabase | SQL, room to grow | Extra setup |

**API (`app/api/leaderboard/route.ts`)**

- `GET` — top 10 (top 3 for home preview)
- `POST` — `{ name, score }` with validation and rate limiting
- Server-only env vars

**Polish**

- Home: Server Component fetches top 3 (revalidate ~60s)
- Game over: name submit + celebration on new record
- Audio: eat, game over, UI click; optional BGM; mute toggle
- Haptics: `navigator.vibrate()` on eat/death when supported
- Themes: Neon, Minimal, Retro LCD via CSS variables / `data-theme`

**Acceptance criteria**

- [ ] Leaderboard persists; spam POST rejected
- [ ] Landing shows top 3 without leaking secrets
- [ ] Three themes work with canvas colors
- [ ] Lighthouse 90+ on `/` and `/play`

**Milestone:** **v1.0** — PRD MVP complete.

---

### Phase 4 — Post-MVP (Weeks 4–6)

| Priority | Feature |
|----------|---------|
| P1 | Power-ups: speed boost, ghost walls, 3× multiplier |
| P1 | Difficulty modes (walls on/off, grid presets) |
| P2 | Daily challenge (seeded RNG) |
| P2 | Animations (head direction, food pulse) |
| P3 | Accessibility (ARIA, focus trap, high-contrast theme) |

---

### Phase 5 — PWA & Launch (Week 7+)

- Web app manifest and icons
- Service worker for offline shell + assets
- Queue leaderboard submits when back online
- Deploy to Vercel with env vars documented

---

## Product Summary (PRD)

### Core Gameplay (MVP)

- Fixed grid; snake moves automatically in current direction
- Desktop: arrows / WASD; mobile: swipe or on-screen buttons
- Cannot reverse direction instantly
- Food spawns randomly; eating grows snake and increases score
- Speed increases with score (capped)
- Game over: wall or self collision

### UI Screens

1. **Main menu** — Play, theme toggle, top-3 leaderboard preview
2. **Game view** — Canvas, score HUD, personal best, pause
3. **Game over** — Final score, name submit, Play Again / Main Menu

### Post-MVP Features

- Themes/skins (Neon, Minimal, Retro LCD)
- Power-ups (speed boost, ghost mode, score multiplier)
- Haptics and optional audio
- PWA with offline play and score sync

### Success Metrics

- Steady 60 FPS during gameplay
- Average session length > 3 minutes
- Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO)

## Quality Gates

1. `npm run build` passes with no TypeScript errors
2. Unit tests on `lib/game` (Vitest) for movement, collisions, food spawn
3. No `setState` per animation frame
4. Test on real mobile devices, not only DevTools

## Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Re-renders kill FPS | Mutable state in `useRef`; update React on discrete events only |
| Blurry canvas on retina | Scale by `devicePixelRatio` |
| Leaderboard spam | Rate limit + score sanity checks + name length cap |
| iOS audio blocked | Start audio on first user gesture |

## Definition of Done (v1.0)

- Core gameplay (grid, movement, food, growth, speed ramp, game over)
- Main menu, game view, pause, game over with local high score
- Server Components for landing/leaderboard; client components for game loop
- Global leaderboard API integrated
- Themes, audio, haptics, cross-browser QA

## Deploy on Vercel

The easiest way to deploy is the [Vercel Platform](https://vercel.com/new). See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying).

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Learn](https://nextjs.org/learn)
