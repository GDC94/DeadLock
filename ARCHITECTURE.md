# Architecture

deadlock-studios is a **site-as-experience**: a persistent animation shell hosts
routes that are pure compositions of four component families. Almost everything
hangs off one orchestration spine. Understand the spine and you understand the
project.

## The mental model, in one sentence

A persistent animation shell (Lenis + GSAP + a transition curtain) hosts routes
that are pure compositions of four component families: WebGL engines, text
primitives, sections, and chrome.

## The spine (app shell)

Three files that are **not** pages — they are the stage the pages perform on:

```
app/layout.js               Server Component. Only metadata + <html>/<body>.
  └─ client-layout.js       THE HEART. "use client".
       ├─ <ReactLenis root>                 global smooth scroll (Lenis)
       ├─ gsap.ticker ⇄ Lenis ⇄ ScrollTrigger   three clocks synced by hand
       ├─ <Menu/>                           persistent chrome (survives route changes)
       └─ <TransitionProvider>
            └─ <div.page-wrapper>{children}  routes mount here
```

`client-layout.js` is the conductor. It keeps three clocks that normally fight
each other in phase: the `gsap.ticker`, Lenis's `raf`, and `ScrollTrigger.update()`.
All motion depends on this sync. It also tracks the `1000px` mobile breakpoint and
swaps Lenis tuning (`LENIS_MOBILE` vs `LENIS_DESKTOP`), and kills all
`ScrollTrigger`s on route change before unmount.

**Do not touch the ticker/Lenis/ScrollTrigger wiring without understanding all
three** — desyncing them breaks scroll-driven motion site-wide.

## The page transition (the "curtain")

`providers/TransitionProvider.jsx` wraps `next-transition-router` and renders a
**2×5 grid** of `.transition-block` elements (color `#49534e`) — the cinematic
curtain between routes:

- **`leave`** — the 10 blocks animate `scaleY: 0→1` with a staggered grid wipe
  (the curtain drops, covering everything).
- **`enter`** — the next page has already mounted behind the curtain; blocks
  animate `scaleY: 1→0`, then fire `dispatchMenuClose()` and `scrollToTop()`.
- Blocks `pointer-events` during the transition via the `is-blocking` class.

## Surfaces (routes)

Each `page.jsx` is **pure composition** — it imports section components and stacks
them. No business logic; they are scene scripts.

| Route        | Domain          | Signature components mounted |
|--------------|-----------------|------------------------------|
| `/` (home)   | Hero + Manifesto | `Preloader` · `Fluorescent` · `BlindingLight` · `FeaturedProjects` · `Team` · `Footer` |
| `/studio`    | The studio      | `Spiral` · `AnimeText` · `Accordion` · `Team` |
| `/catalog`   | Game catalog    | `CatalogSlideContent` (internal slider) |
| `/brief`     | Brief / process | `Copy` (heavy `variant="flicker"`) |
| `/connect`   | Contact         | `TrailContainer` · `Copy` |

`Team` and `Footer` are the genuinely reused sections (home + studio).

## Component taxonomy

Four families. They are not interchangeable.

**1. WebGL / shader engines** (Three.js + raymarch fragment shaders) — the heavy,
award-site layer:
- `Fluorescent` — full-screen raymarch fragment shader for the hero glow.
- `BlindingLight` — Three.js logo mesh that occludes a light traveling with scroll
  (parses the SVG `d` string → point subpaths → occluder mesh).
- `Spiral` — spiral tiles with view-dependent falloff.

**2. Text / motion primitives** — the animated typographic language:
- `Copy` — the workhorse. Waits for custom fonts, splits text into masked lines,
  animates on scroll or by delay, supports `variant="flicker"`. Used on every route.
- `AnimeText` · `Preloader` (split + mask) · `utils/scramble.js` (menu scramble effect).

**3. Section components** — content blocks:
- `FeaturedProjects` (horizontal wipe via computed CSS mask), `Team` (parallax +
  glass), `Accordion` (stacked glass panels), `TrailContainer`.

**4. Persistent chrome:**
- `Menu` (lives in the shell, scramble on links, same-route detection) ·
  `Footer` (IntersectionObserver + "smoke" parallax).

## Utilities (the glue)

```
utils/menuClose.js    CustomEvent "menu-close" — TransitionProvider → Menu, decoupled
utils/scrollToTop.js  scroll reset via Lenis
utils/scramble.js     createScrambleSplit / scrambleIn / scrambleOut
```

Note the pattern: `menuClose` uses a **CustomEvent** instead of prop-drilling. The
`TransitionProvider` dispatches `"menu-close"` and the `Menu` — which lives in a
separate branch of the shell tree — listens for it. Event-based decoupling for
components that live on separate branches of the shell.

## Motion stack

| Library | Role |
|---------|------|
| `lenis` | Smooth scroll, root provider, raf driver |
| `gsap` + `ScrollTrigger` | All tweens, scroll-linked animation, the ticker |
| `next-transition-router` | Route transition lifecycle (`leave`/`enter`) |
| `three` + `postprocessing` | WebGL engines (Fluorescent, BlindingLight, Spiral) |
