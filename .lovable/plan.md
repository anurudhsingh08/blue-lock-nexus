# Cinematic homepage and 3D intro for Blue Lock Nexus

## What you will get

- A short opening scene (about 6 seconds) the first time someone opens the homepage in a visit: dark navy stadium, electric-blue and cyan floodlights, drifting fog and particles, a spinning 3D football inside glowing energy rings, striker silhouettes at the edges, then the BLUE LOCK NEXUS name reveal.
- A **Skip Intro** button visible from the first moment, and an **ENTER THE NEXUS** button at the end. Both close the scene and land on the existing homepage. The scene also closes by itself if nothing is pressed.
- The existing top banner upgraded to match: floodlight beams, slow fog, floating particles and silhouettes behind the current headline, buttons and counters, which stay as they are.
- A small "Replay intro" link in the footer.
- No sound, no fast flashing. All motion is slow fades and sweeps.

Everything below the banner (characters, search, teams, rankings, flashcards, story, PWC, quiz, footer), the character database and every profile page stay untouched.

## What I found in the project

- The homepage is `src/routes/index.tsx`, composing separate sections from `src/components/nexus/`. The banner is `hero.tsx` with a code-drawn animated backdrop defined in `src/styles.css`.
- React 19 with TanStack Start, pages rendered on the server first. No 3D library is installed yet.
- Three.js with React Three Fiber version 9 is compatible with this setup, so the 3D route is the main proposal, with a CSS version as fallback.
- Saved project rules: no AI-generated pictures, original art only, unofficial fan project. So the silhouettes and football will be drawn in code, not generated or downloaded.

## 1. Existing files reused or changed

| File | Change |
| --- | --- |
| `src/routes/index.tsx` | Add one line mounting the intro above the existing sections. Nothing removed or reordered. |
| `src/components/nexus/hero.tsx` | Add new backdrop layers behind the existing content. Headline, buttons, counters and section id unchanged. |
| `src/styles.css` | New utilities and keyframes (floodlight beams, fog drift, particle float, brand reveal) built on the current colour tokens. Existing rules kept. |
| `src/components/nexus/site-footer.tsx` | Add the "Replay intro" link. |
| `src/routes/__root.tsx` | A tiny early script so returning visitors in the same visit never see the intro flash. |
| `AGENTS.md`, `roadmap.md` | Record the 3D decision and track the work. |

Not touched: `nexus-data.ts`, character routes, profile components, database logic, favourites, tests for them.

## 2. New files and dependencies

New folder `src/components/nexus/intro/`:

- `intro-overlay.tsx` — the full-screen intro shell: Skip Intro, brand reveal, ENTER THE NEXUS, timing, focus handling, closing.
- `intro-scene.tsx` — the 3D scene only (football, rings, floodlights, fog, particles). The only file that imports the 3D library.
- `intro-fallback.tsx` — the CSS version of the same scene.
- `striker-silhouettes.tsx` — original silhouettes drawn as vector shapes, shared by intro, fallback and banner.
- `stadium-backdrop.tsx` — the CSS floodlights, fog and particles used in the banner.

New in `src/lib/`:

- `intro-mode.ts` — the plain rule that picks "3D", "CSS" or "still" from device signals, plus the remembered "seen this visit" flag.

New test: `src/test/intro-mode.test.ts`.

Dependencies: `three`, `@react-three/fiber` (version 9), and `@types/three` for development. No extra effect or helper libraries, to keep the download small. No models, textures, audio or paid services.

## 3. Isolating and lazy-loading the 3D

```text
index.tsx
  └─ IntroOverlay            (plain HTML/CSS, always light)
       ├─ IntroFallback      (CSS scene, shown first and as fallback)
       └─ lazy(IntroScene)   (3D, browser only, loaded on demand)
```

- The 3D file is loaded with a lazy import behind a browser-only boundary, so it is never part of the server-rendered page or the main download, and other pages never load it.
- The CSS scene shows immediately; the 3D scene fades in over it once ready. If the 3D download is slow or fails, the visitor simply keeps the CSS scene.
- An error boundary around the 3D scene means a 3D failure can never break the homepage.
- When the intro closes, the 3D scene is removed completely and its memory released. The banner afterwards uses CSS only.

## 4. Preserving the homepage and routes

- The intro is an overlay on top of the homepage, not a new page, so the address, search-engine content and all section links stay the same.
- Homepage content is still delivered in full underneath; search engines and link previews see the existing page.
- "Seen" is remembered for the browser visit, so going to the character database and back does not replay it.
- While the intro is open, the page behind does not scroll and keyboard focus stays in the intro; on close, focus moves to the homepage headline. Escape also skips.
- Banner changes are added as background layers only.

## 5. Mobile performance and fallbacks

| Situation | What is shown |
| --- | --- |
| Capable device | 3D scene |
| No 3D support, 3D error, or lost graphics context | CSS scene |
| Low-memory or data-saver device | CSS scene |
| "Reduce motion" setting on | Still brand screen with ENTER THE NEXUS, no movement |

Android-friendly limits for the 3D scene:

- Sharpness capped (pixel ratio 1.5 on desktop, 1.25 on phones), no anti-aliasing on phones.
- No shadows, no post-processing; glow is faked with soft additive sprites.
- Football and rings built in code with low detail; about 300 particles on phones, 800 on desktop, drawn in one batch.
- Rendering pauses when the tab is hidden.
- Hard time limit: the intro ends by itself after about 8 seconds even if frames are slow.

## 6. Stages, risks and checks

Stages:

1. Rule for choosing 3D / CSS / still, with its test; intro shell with Skip, Enter, auto-close and remembered state.
2. CSS scene and silhouettes; banner backdrop upgrade.
3. 3D scene, lazy loading, error and lost-context handling.
4. Footer replay link, polish of timing and brand reveal.
5. Checks and fixes.

Risks:

- 3D library adds download size: limited by lazy loading and showing the CSS scene first.
- Weak Android phones may stutter: covered by the limits above and the automatic CSS fallback.
- Intro could annoy repeat visitors: once per visit, Skip always visible, short length.
- A brief flash of the homepage before the intro on first load: prevented by the early script in the page head.
- The emulated test browser cannot measure real phone speed; a check on your own Android phone after the build is still worthwhile.

Checks I will run:

- Existing automatic tests plus the new rule test.
- In a browser at phone (360 wide) and desktop sizes: intro appears, Skip works, ENTER THE NEXUS lands on the homepage, auto-close works, no replay on return, footer replay works.
- With 3D switched off: CSS scene appears. With reduce-motion on: still screen appears.
- Screenshots of the 3D scene to confirm it is not blank.
- Homepage sections, menu, character database, filters and a profile page still work, and no sideways scrolling on phone.
- The browser check of last session's database and phone-menu changes, which was interrupted, is repeated in the same run.

## Technical details

- `IntroOverlay` is rendered on the server as a CSS shell; an inline head script sets `data-intro-seen` on `<html>` from `sessionStorage` before paint so CSS hides it for returning visitors without a hydration mismatch.
- `IntroScene` via `React.lazy` inside `<ClientOnly>` and `<Suspense fallback={null}>`; `/` keeps SSR (no `ssr: false`).
- Mode rule inputs: `prefers-reduced-motion`, a WebGL context probe, `navigator.deviceMemory`, `navigator.connection.saveData`; pure function, unit-tested.
- Canvas: `dpr` clamp, `antialias` off on coarse pointers, `powerPreference: "high-performance"`, `webglcontextlost` listener switching to the CSS scene; per-frame values in refs, one `useFrame`, delta clamped.
- Football: icosahedron-based mesh with a code-generated panel pattern; rings: thin torus meshes with additive material; fog: scene fog plus large soft sprites; particles: one `Points` object.
- Colours read from the existing CSS tokens so the theme stays the single source.
- AGENTS.md gets one rule: 3D lives only in `src/components/nexus/intro/intro-scene.tsx`, lazy-loaded, with the 3d-game skill noted.
