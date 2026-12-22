# Andrei Scutelnicu — Portfolio

[![CI](https://github.com/andreiscutelnicu/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/andreiscutelnicu/portfolio/actions/workflows/ci.yml)

Source for **[andreiscutelnicu.vercel.app](https://andreiscutelnicu.vercel.app)**: a portfolio page and four standalone projects in one Vite app.

![Portfolio home page](public/og/home.jpg)

## Projects

| | |
|---|---|
| **[EMPORIUM](https://andreiscutelnicu.vercel.app/emporium)**<br>A storefront for a fictional luxury house of fantasy artefacts. It's a multi-page React app with a data router, a typed catalogue, search, a cart, checkout and view transitions between product pages. | ![EMPORIUM](public/og/emporium.jpg) |
| **[REDLINE R-01](https://andreiscutelnicu.vercel.app/redline)**<br>A launch page for a fictional sensing device. Dark industrial art direction, a power-on hero, a rotary console that works with drag and keyboard, a scroll-driven poster and a full-window slider. | ![REDLINE R-01](public/og/redline.jpg) |
| **[Aden](https://andreiscutelnicu.vercel.app/aden)**<br>An atmospheric editorial site about a megalithic world. Custom scroll reveals, a scroll-speed water ripple built on an SVG displacement filter, a constellation path banner and a rotating observatory dial. | ![Aden](public/og/aden.jpg) |
| **[Lab](https://andreiscutelnicu.vercel.app/lab)**<br>UI and interaction studies: sliders, a masonry grid, a tilt card, a rotary knob, a live line chart, a pinned horizontal track, and sets of CSS-only, scripted and new-platform studies. | ![Lab](public/og/lab.jpg) |

## Notes

- **Small runtime.** The runtime dependencies are `react`, `react-dom`, `@vercel/analytics` and `react-router`. `react-router` loads only inside EMPORIUM's lazy chunk. Each standalone page is its own `React.lazy` chunk, and the generated HTML for each route preloads it.
- **Motion that doesn't shift layout.** Animations touch only `transform`, `opacity`, `clip-path` and `mask`. Per-frame motion runs in `requestAnimationFrame` and writes CSS variables, not React state. Scroll reveals use IntersectionObserver, and every effect has a `prefers-reduced-motion` path.
- **LCP-aware heroes.** Chrome records LCP on an element's first paint, so a hero that starts fully clipped is never counted. REDLINE's power-on shutter uses an animated mask so the hero still counts.
- **Accessible custom controls.** REDLINE's bezel is a `role="slider"` you can drive with the keyboard. Hidden slides are `inert`, focus rings stay visible, and `scroll-padding-top` keeps focused elements clear of sticky headers.
- **Link previews for an SPA.** A small Vite plugin (`route-meta` in [`vite.config.ts`](vite.config.ts)) writes a static `index.html` for each route, with its own title, canonical URL, Open Graph and Twitter tags. The data comes from a single source, [`src/routeMeta.ts`](src/routeMeta.ts).
- **Self-hosted fonts.** The font subsets mirror Google's `unicode-range` splits and are served from the same origin.
- **Typed app architecture.** EMPORIUM separates routing ([`app/`](src/emporium/app)), catalogue data and queries ([`catalog/`](src/emporium/catalog)), cart state ([`cart/`](src/emporium/cart)), and layout and pages. Links are built from typed path helpers, never hand-written strings.

## Tests

- **Unit tests (Vitest).** EMPORIUM's cart rules, catalogue data, sorting, recommendations, search and price formatting.
- **Browser tests (Playwright + axe).** These run against the production build at desktop and phone sizes. Every page must load without JavaScript errors and with zero axe violations against WCAG 2.2 AA. End-to-end flows cover reserving a lot in EMPORIUM, keeping it after a reload and removing it, and opening and closing the portfolio's client panels from the keyboard.
- **Component tests (Storybook + Vitest).** Every story is rendered in Chromium and checked with axe. Stories with interactions also run them, such as removing a lot from the bag and choosing a search result with the keyboard.
- **Visual tests (Chromatic).** EMPORIUM's stories are snapshotted at phone and desktop widths, and each pull request shows any visual change for review before merge.

CI runs lint, unit tests, the build, the component tests, the browser tests and the visual tests on every pull request.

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
npm run test:stories  # component and accessibility tests from the stories
npm run storybook  # EMPORIUM components at localhost:6006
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

## Process

Built with AI coding agents (Claude Code, and GitHub Copilot early on) working to the conventions in [`CLAUDE.md`](CLAUDE.md). Changes reach `main` through pull requests.

## Credits and rights

- **Code.** Not licensed for reuse.
- **Concepts, art direction and writing.** Mine.
- **Project imagery.** I created the Aden, REDLINE and EMPORIUM images with AI image tools and processed them for these pages.
- **Client work.** The screenshots show sites I worked on. The sites, names and logos belong to their owners.
- **Lab.** The AI-assistant logos in the testimonials study belong to their companies. The slider study's placeholder photos are being replaced with generated images.
- **Fonts.** Anton, Archivo, Calistoga, Cinzel, IBM Plex Mono, Inter and Viaoda Libre are used under the SIL Open Font License 1.1. Their licences are in [`public/fonts/`](public/fonts).

If you own something shown here and want it credited or removed, email [andreiscutelnicu88@gmail.com](mailto:andreiscutelnicu88@gmail.com).
