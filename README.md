# Andrei Scutelnicu — Portfolio

[![CI](https://github.com/andreiscutelnicu/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/andreiscutelnicu/portfolio/actions/workflows/ci.yml)

Source for **[andreiscutelnicu.vercel.app](https://andreiscutelnicu.vercel.app)**, the portfolio of a senior frontend engineer with 12+ years of experience.

The site is a portfolio and four self-directed projects in one Vite app. I art-directed each project and built it from scratch: no UI kit, no animation library and no CSS framework.

![Portfolio home page](public/og/home.jpg)

## Projects

| | |
|---|---|
| **[EMPORIUM](https://andreiscutelnicu.vercel.app/emporium)**<br>A storefront for a fictional luxury house of fantasy artefacts. It's a multi-page React app with a data router, a typed catalogue, search, a cart, checkout and view transitions between product pages. | ![EMPORIUM](public/og/emporium.jpg) |
| **[REDLINE R-01](https://andreiscutelnicu.vercel.app/redline)**<br>A launch page for a fictional sensing device. Dark industrial art direction, a power-on hero, a rotary console that works with drag and keyboard, a scroll-driven poster and a full-window slider. | ![REDLINE R-01](public/og/redline.jpg) |
| **[Aden](https://andreiscutelnicu.vercel.app/aden)**<br>An atmospheric editorial site about a megalithic world. Custom scroll reveals, a scroll-speed water ripple built on an SVG displacement filter, a constellation path banner and a rotating observatory dial. | ![Aden](public/og/aden.jpg) |
| **[Lab](https://andreiscutelnicu.vercel.app/lab)**<br>Ongoing UI and interaction studies: sliders, a masonry grid, a tilt card, a rotary knob, a live line chart and a pinned horizontal track. | ![Lab](public/og/lab.jpg) |

## Measured quality

Lighthouse 13.8, mobile with simulated slow 4G. Each result is the median of five runs on the live page (11 December 2026).

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| REDLINE | 99 | 100 | 100 | 100 | 2.0 s | 0 |
| Aden | 99 | 96\* | 100 | 100 | 2.2 s | 0 |

\* Aden scores 96 when the audit catches text partway through its reveal animation. The settled page passes.

You can re-run the audits yourself: [REDLINE](https://pagespeed.web.dev/report?url=https%3A%2F%2Fandreiscutelnicu.vercel.app%2Fredline&form_factor=mobile), [Aden](https://pagespeed.web.dev/report?url=https%3A%2F%2Fandreiscutelnicu.vercel.app%2Faden&form_factor=mobile).

## Engineering notes

- **Small runtime.** The runtime dependencies are `react`, `react-dom`, `@vercel/analytics` and `react-router`. `react-router` loads only inside EMPORIUM's lazy chunk. Each standalone page is its own `React.lazy` chunk, and the generated HTML for each route preloads it.
- **Motion that doesn't shift layout.** Animations touch only `transform`, `opacity`, `clip-path` and `mask`. Per-frame motion runs in `requestAnimationFrame` and writes CSS variables, not React state. Scroll reveals use IntersectionObserver, and every effect has a `prefers-reduced-motion` path.
- **LCP-aware heroes.** Chrome records LCP on an element's first paint, so a hero that starts fully clipped is never counted. REDLINE's power-on shutter uses an animated mask so the hero still counts. Cutting the EMPORIUM home LCP from 4.6 s to 2.5 s is recorded in the commit history.
- **Accessible custom controls.** REDLINE's bezel is a `role="slider"` you can drive with the keyboard. Hidden slides are `inert`, focus rings stay visible, and `scroll-padding-top` keeps focused elements clear of sticky headers.
- **Link previews for an SPA.** A small Vite plugin (`route-meta` in [`vite.config.ts`](vite.config.ts)) writes a static `index.html` for each route, with its own title, canonical URL, Open Graph and Twitter tags. The data comes from a single source, [`src/routeMeta.ts`](src/routeMeta.ts).
- **Self-hosted fonts.** The font subsets mirror Google's `unicode-range` splits and are served from the same origin.
- **Typed app architecture.** EMPORIUM separates routing ([`app/`](src/emporium/app)), catalogue data and queries ([`catalog/`](src/emporium/catalog)), cart state ([`cart/`](src/emporium/cart)), and layout and pages. Links are built from typed path helpers, never hand-written strings.

## Tests

- **Unit tests (Vitest).** EMPORIUM's cart rules, catalogue data, sorting, recommendations, search and price formatting.
- **Browser tests (Playwright + axe).** These run against the production build at desktop and phone sizes. Every page must load without JavaScript errors and with zero axe violations against WCAG 2.2 AA. End-to-end flows cover reserving a lot in EMPORIUM, keeping it after a reload and removing it, and opening and closing the portfolio's client panels from the keyboard.

CI runs lint, unit tests, the build and the browser tests on every pull request.

## Stack

React 19, TypeScript 6, Vite 8, plain CSS (one scoped stylesheet per page, BEM naming), ESLint, deployed on Vercel.

## Running locally

```sh
npm install
npm run dev       # dev server
npm run build     # type-check and production build
npm run preview   # serve the build
npm run lint      # ESLint
npm test          # unit tests
npm run test:e2e  # browser and accessibility tests
```

## Structure

```
src/
  App.tsx          Top-level route switch
  portfolio/       Home page, one component per section
  content.ts       All portfolio copy
  routeMeta.ts     Per-route titles, descriptions and preview images
  emporium/        EMPORIUM storefront (own router, catalogue, cart)
  redline/         REDLINE R-01, one component per section
  aden/            Aden, one component per section
  lab/             Lab experiments
public/            Fonts, Open Graph images and processed WebP assets
```

## How it was built

I ran this project the way a tech lead runs a small team. The team was AI coding agents: Claude Code, and GitHub Copilot early on.

- **I set the standards.** The architecture rules, performance budget, accessibility requirements and motion constraints are written down in [`CLAUDE.md`](CLAUDE.md), and the agents work to them.
- **I art-directed every project.** Concepts, palettes, type, layout and motion were my decisions, and no visible design change ships without my sign-off.
- **I review every change.** Work happens on feature branches and reaches `main` only through pull requests that I review and merge. When a change didn't hold up, I sent it back or reverted it.
- **I verify the results.** I test on desktop, phones and Safari as well as Chrome. The scores above were measured on the live site, and CI runs the unit, browser and accessibility tests on every pull request.

Working this way let me take four art-directed projects from concept to production on my own, without lowering the bar.

## Credits and rights

- **Code.** It's public so it can be reviewed. It isn't licensed for reuse.
- **Concepts, art direction and writing.** Mine.
- **Project imagery.** I created the Aden, REDLINE and EMPORIUM images with AI image tools and processed them for these pages.
- **Client work.** The screenshots show sites I worked on. The sites, names and logos belong to their owners.
- **Lab.** The AI-assistant logos in the testimonials study belong to their companies. The slider study's placeholder photos are being replaced with generated images.
- **Fonts.** Anton, Archivo, Calistoga, Cinzel, IBM Plex Mono, Inter and Viaoda Libre are used under the SIL Open Font License 1.1. Their licences are in [`public/fonts/`](public/fonts).

If you own something shown here and want it credited or removed, email [andreiscutelnicu88@gmail.com](mailto:andreiscutelnicu88@gmail.com).
