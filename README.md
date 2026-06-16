# Deadlock Studios

An **experimental playground** — a site built for the sole purpose of testing, stress-testing, and learning every technology in its stack. Nothing here is precious. It exists so each tool can be pushed, broken, and understood in a real, integrated environment rather than in isolated demos.

If you want to know how `next-transition-router` behaves under a real Lenis smooth-scroll setup while GSAP drives a Three.js scene with postprocessing — this is where that gets answered.

## Why this exists

Reading docs teaches you the API. It does **not** teach you how the pieces fight each other when they share the same render loop, the same scroll position, and the same frame budget. This project is the integration lab where those interactions get exercised on purpose.

The goal is learning, not shipping. Experiments stay in the repo even when they're ugly.

## Tech stack

Every dependency below is here because it's under active experimentation.

### Framework & runtime

- **[Next.js](https://nextjs.org) `16.1.7`** — App Router, React Server Components, the latest routing and metadata APIs.
- **[React](https://react.dev) `19.2.3`** + **React DOM** — the current React, including the new compiler-era patterns and concurrent features.

### Animation & motion

- **[GSAP](https://gsap.com) `^3.14.2`** — the core animation engine: tweens, timelines, easing, staggers.
- **[@gsap/react](https://gsap.com/resources/React/) `^2.1.2`** — the `useGSAP()` hook for safe, auto-cleaning animation inside React's lifecycle.
- **[Lenis](https://lenis.darkroom.engineering) `1.3.8`** — smooth, programmatic scroll, synced with the animation loop.
- **[next-transition-router](https://github.com/ismamz/next-transition-router) `^0.2.11`** — animated page transitions on top of the App Router.

### 3D & rendering

- **[Three.js](https://threejs.org) `^0.183.2`** — WebGL scenes, geometry, materials, cameras.
- **[postprocessing](https://github.com/pmndrs/postprocessing) `^6.39.1`** — a composable post-effect pipeline (bloom, glitch, depth-of-field, etc.) layered over the Three.js render.

### UI bits

- **[react-icons](https://react-icons.github.io/react-icons/) `^5.6.0`** — icon set, pulled in as components.

### Tooling & platform

- **[pnpm](https://pnpm.io)** — the package manager (see `pnpm-lock.yaml`).
- **[Vercel](https://vercel.com)** — the intended deploy target for Next.js.

## What's being tested here

A non-exhaustive, ever-growing list of the questions this repo is poking at:

- Coordinating **GSAP timelines with a Three.js render loop** without dropping frames.
- Wiring **Lenis** smooth scroll into **ScrollTrigger**-style scroll-driven animation.
- Page transitions via **next-transition-router** that survive React 19 + App Router navigation.
- Stacking **postprocessing** effects and measuring the real cost on the frame budget.
- How far the **React 19** + **Next.js 16** combo can be pushed before something leaks.
- Performance, cleanup, memory, and `prefers-reduced-motion` behavior across all of the above.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

### Scripts

| Command      | What it does                          |
| ------------ | ------------------------------------- |
| `pnpm dev`   | Start the development server.         |
| `pnpm build` | Create a production build.            |
| `pnpm start` | Serve the production build locally.   |

## Project notes

- See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the module/caller map and the mental model behind the animation shell.
- See [`PRODUCT.md`](./PRODUCT.md) for the brand voice and product direction.

## Status

🧪 **Experimental.** Expect breaking changes, dead ends, and code kept around purely as a reference for "what happens if." That's the point.
