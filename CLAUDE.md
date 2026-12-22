# CLAUDE.md

Persistent context for Claude Code sessions in this repository.

## Project overview

Personal portfolio of Andrei Scutelnicu, a frontend engineer. Craft, performance and accessibility are baseline requirements, not extras.

It combines professional client work with self-directed concept projects (Aden, REDLINE R-01), where Andrei handled both art direction and implementation, plus an in-progress experiments page (Lab).

Production: https://andreiscutelnicu.vercel.app (Vercel).

## Stack

- React 19 + TypeScript (~6.0) + Vite 8, built as a client-rendered SPA.
- Runtime dependencies: `react`, `react-dom`, `@vercel/analytics` and `react-router` (EMPORIUM only, inside its lazy chunk). Nothing else; keep it that way unless there's a strong reason.
- Plain CSS, one entry stylesheet per page (split into per-section files where large, see Styling). No CSS framework, CSS modules or animation library.
- ESLint 10 (`@eslint/js`, `typescript-eslint`, `react-hooks` v7, `react-refresh`). TypeScript uses `noUnusedLocals`, `noUnusedParameters` and `erasableSyntaxOnly`.
- Tests (dev dependencies only):
  - **Vitest** unit tests sit next to the code as `*.test.ts` (EMPORIUM cart, catalogue, search, price format). Keep logic worth testing in pure `.ts` functions (e.g. `cart/cartLines.ts`) so it can be tested without React.
  - **Playwright + axe** browser tests in `e2e/`, run against the production build on desktop and a phone. Every page must load without JS errors and with zero axe violations (WCAG 2.2 AA tags); the EMPORIUM bag flow and the portfolio's client panels are tested end to end. Tests run with reduced motion and wait for intros to settle.
  - Known issue: the Lab's axe test is marked `fixme` for colour contrast until its colours are decided.
  - **Storybook** (dev only, config in `.storybook/`) covers EMPORIUM components, REDLINE's button and each page's colour tokens. Stories sit next to the component as `*.stories.tsx`; EMPORIUM's token and CSS-class stories are in `emporium/stories/`. For another page's story set `parameters.pageClass` (e.g. `redline-page`). `StoryFrame` supplies the router and page root, `StoryCart` a fake bag. `npm run test:stories` renders every story in Chromium with axe and fails on violations.
  - **Chromatic** visual tests snapshot EMPORIUM's stories only (`npm run build-storybook:emporium` sets `STORYBOOK_SCOPE=emporium` in `.storybook/main.ts`) at 390 and 1440 px with reduced motion. TurboSnap re-snaps only stories touched by a change; changes on `main` are auto-accepted as baselines. Needs the `CHROMATIC_PROJECT_TOKEN` repo secret.
- CI (`.github/workflows/ci.yml`) runs lint, unit tests, build, story tests and browser tests on every PR and push to `main`, with Chromatic as a parallel job.

## Structure

```
index.html            Single entry. <!-- route-meta --> marker + inline pre-paint script
vite.config.ts        React plugin + `route-meta` build plugin (per-route HTML)
vercel.json           Rewrites /aden, /redline, /lab, /emporium(/*) to their own built index.html
src/
  main.tsx            Imports fonts.css and index.css, renders <App />
  App.tsx             Router (pathname switch) and <Analytics />
  portfolio/          Home page (PortfolioPage), one component per section, layout.ts helpers
  App.css, index.css  Portfolio page styles and theme tokens
  content.ts          All portfolio copy: profile, projects, skills
  routeMeta.ts        Per-route title/description/OG image (single source of truth)
  fonts.css           Self-hosted @font-face rules (files in public/fonts)
  use*.ts             Shared hooks: useInView, useScrollReveal, usePrefersReducedMotion, useTheme, useTextRipple
  GlitchCharacters, RippleText, ReflectionEffect, ThemeToggle   Shared components
  aden/               Aden page: AdenPage composes one component per section; copy in adenData.ts; styles/ per section
  redline/            REDLINE page, one component per section; styles/ per section
  lab/                Lab page and its experiment components
  emporium/           EMPORIUM storefront: app/ (config, paths, router), catalog/ (types, data, queries),
                      cart/, components/, layout/, pages/, lib/, tokens.css, emporium.css
public/
  og/                 1200×630 Open Graph images per route
  fonts/              Self-hosted woff2 (Anton, Archivo, Calistoga, Cinzel, IBM Plex Mono, Inter, Viaoda Libre)
  redline/            Processed REDLINE assets (webp cut-outs, masks)
  emporium/images/    Processed EMPORIUM product images (webp, full size + 512w)
  lab-images/, testimonial-icons/, Aden images (hashed names at root), CV PDF
scripts/shoot.ts      Screenshot helper (`npm run shoot`)
sketches/             Throwaway HTML mockups, git-ignored except `_template.html`
```

Not part of the app:

- **Unused images.** Template leftovers, superseded originals and raw source renders were moved to `../image_backup/` (same relative paths). Keep only referenced, processed images in the repo; move new raw sources there too.
- **`README.md`** is public on GitHub. Keep its project list and notes in sync with the site. Keep it plain and factual: no scores or self-promotion.

## Routing and pages

`App.tsx` reads `window.location.pathname` (no router library at this level):

| Route | Page | Notes |
|---|---|---|
| `/` | `portfolio/PortfolioPage.tsx` | Hero, skills ticker, personal projects, client work, about, contact |
| `/aden` | `aden/AdenPage.tsx` | Lazy chunk |
| `/redline` | `redline/RedlinePage.tsx` | Lazy chunk |
| `/lab` | `lab/LabPage.tsx` | Lazy chunk |
| `/emporium/*` | `emporium/EmporiumApp.tsx` | Lazy chunk, prefix match, own client-side router |

Navigation between pages is always a full page load, except inside EMPORIUM. The standalone pages are `React.lazy` chunks behind a `Suspense` fallback that paints that page's background colour, which avoids a light flash.

**Adding a route** touches four places:

1. `standalonePages` in `App.tsx`
2. `ROUTE_META` in `src/routeMeta.ts`
3. a rewrite in `vercel.json`
4. a 1200×630 image in `public/og/`

## Styling, typography and motion

**Scoping and naming**

- Each page's CSS is scoped under its root class: `.portfolio-page`, `.aden-page`, `.redline-page` or `.lab-page`.
- Classes follow BEM with a page prefix: `redline-hero__title`, `aden-site--feature`.
- Page-level body colours use `body:has(.x-page)`. Design tokens are custom properties on the page root.
- Tokens live in a `tokens.css` per page (`portfolio/`, `aden/`, `redline/`, `emporium/`; the Lab has none) with two layers: palette values, then roles such as `--aden-text-muted`. Styles use roles, not palette values. Aden and REDLINE also have `-rgb` channel tokens for translucent tints: `rgb(var(--aden-paper-rgb) / 30%)`. REDLINE's light Anatomy section redefines the same roles instead of adding names.
- **Section files.** `AdenPage.css`, `RedlinePage.css` and EMPORIUM's `pages/home/home.css` only `@import` a `styles/` folder in page order: `base.css` (page-wide rules) first, then one file per section, each holding that section's media queries and keyframes. Put a rule in the file of the element it styles, even when another section's state triggers it (`.home-doors.is-pinned .home-arrival` goes in `arrival.css`). Write a selector list that spans sections once in each file. Aden's `reveals.css` loads last on purpose: its generic reveal rules must win over section rules of equal specificity.
- `src/tokens.test.ts` enforces this for all four pages and rejects new hex colours on text, lines and flat backgrounds; its `fixedColours` lists the existing exceptions.

**Fonts** are self-hosted, mirroring Google's subsets and `unicode-range`s. Don't reintroduce Google Fonts.

| Page | Fonts |
|---|---|
| Portfolio | Archivo (variable, expanded for display), IBM Plex Mono (labels) |
| Aden | Viaoda Libre, system-ui |
| REDLINE | Anton (display), Inter (body), IBM Plex Mono (technical labels) |
| Lab | Calistoga, Verdana |
| EMPORIUM | Cinzel (display, wordmark, product names), Inter |

**Motion**

- Prefer CSS. Where JS drives per-frame motion, use `requestAnimationFrame` and write CSS variables or inline styles directly instead of React state.
- Animate only `transform`, `translate`, `scale`, `opacity`, `clip-path` and `mask`. Never `top`, `left` or `width`: those animations registered as layout shift (CLS) here.
- Use IntersectionObserver for scroll reveals (`useInView`, `useScrollReveal`). `animation-timeline: view()` proved unreliable in this project.
- IntersectionObserver honours an element's own `clip-path`, so a fully clipped element never registers as visible. Observe its parent instead.
- Every effect respects reduced motion, through `usePrefersReducedMotion` in JS and a `prefers-reduced-motion` block in each stylesheet. Hidden "before reveal" states only apply once JS arms them (e.g. `.is-reveal-armed`), so content is visible without JS and with reduced motion.
- Chrome records LCP on an element's **first paint**. A hero that starts clipped or fully hidden is never counted. REDLINE's power-on shutter uses an animated mask for this reason.

## Project identities

**Portfolio (`/`)**

- Look: industrial HUD, off-white or near-black with signal yellow `#FFE600`, a faint grid background, chamfered corners and mono labels.
- Theming: light/dark via `light-dark()` tokens and a saved toggle (`useTheme`). `--accent-text` is the text-safe signal colour (ochre on light).
- Motion: expo-out easing (`--ease-out`), a masked hero sweep, first-view title decrypt (`GlitchCharacters` over a hidden layout copy), `useScrollReveal` reveals (`data-reveal`: rise, card, head), hairline hover draws, mono-label decrypt and ripple, an eased grid warp and a header reading-progress line.

**Aden (`/aden`)**

- Concept: an atmospheric fantasy landing page about megalithic architecture and forgotten civilisations. Editorial, quiet and monumental.
- Palette: limestone, paper, olive, ochre and night.
- Sections: hero, constellation path banner, image plate, atlas, relics, journal, observatory (rotating dial), listening field, dispatch, epilogue.
- Motion vocabulary:
  - "mist", "plate", "survey line" and "seal" scroll reveals
  - a scroll-speed water ripple (SVG displacement filter)
  - a teal reflection effect

**REDLINE R-01 (`/redline`)**

- Concept: a launch page for a fictional autonomous environmental-intelligence device. Experimental industrial design and mechanical geometry; dark, precise and restrained.
- Palette: obsidian `#090A0C`, gunmetal `#292C30`, cold white `#D5D5D0`, signal red `#C81020`.
  - The brand red is for graphics only.
  - Small red text uses `--redline-signal-text`: `#FF2A3A` on dark, `#A50B18` on the cold-white Anatomy section, both for contrast.
- Easing: `cubic-bezier(0.76, 0, 0.24, 1)`.
- Sections:
  - hero: power-on, scan beam, pointer tilt, decoding callouts
  - Anatomy: a cold-white documentation sheet
  - Intelligence: a draggable, keyboard-operable bezel console
  - Statement: a scroll-driven poster
  - Field deployments: a full-window slider
  - Early access
- Sticky header with a section index and reading progress.
- The outlined arrow button is `RedlineButton` (link or submit); don't write the `redline-button` class by hand.
- Images are AI renders processed into webp: backgrounds removed, orange shifted to signal red.

**EMPORIUM (`/emporium`)**

- Concept: a multi-page storefront for a fictional luxury house of fantasy artefacts. Bright, editorial, jewellery-house restraint. Meant to show app architecture, not just a landing page.
- Routing: `react-router` data router with `basename: '/emporium'`. Routes are defined in `emporium/app/router.ts`; build links with `paths` from `app/paths.ts`, never hand-written strings. Routes: index, `collections/all`, `collections/:slug`, `products/:slug`, `cart`, `*`.
- Data: typed catalogue in `catalog/` (products, collections, query helpers). Prices are in sovereigns (`formatPrice`). Cart state lives in `CartProvider` / `useCart`.
- Palette: white `#FFFFFF`, silver `#F0F0F0`, champagne gold `#C5A04A` (ornament only, 2.47:1 on white), gilt ink `#86661E` (gold text), imperial purple `#482568` (actions and selected state only), royal violet `#76509A` (hover), charcoal `#29252D`, ash `#615C66`. Whether the main ground is white or silver is still being tested (`--emporium-ground`).
- Tokens (`emporium/tokens.css`) have two layers: palette values (`--emporium-purple`) and roles (`--emporium-action`, `--emporium-text-muted`, `--emporium-border`). Components use roles only; artwork (doors, letter, anvil, floor plan) may use the palette directly.
- Buttons are `Button` and `ButtonLink` (`variant="primary" | "outline"`); don't write the `emporium-button` class by hand.
- Signature device: the hallmark (monogram, lot number, date letter). Square edges, gold hairlines, no rounded cards.
- Product images sit on silver plates with `mix-blend-mode: multiply`, because their backgrounds are `#FC`–`#FE`, not pure white.

**Lab (`/lab`)** is a work-in-progress sandbox of UI experiments: a scroll-text hero over a CSS sphere, sliders, a card slider, a masonry grid, a reflection study, articles, testimonials, a scroll glitch, a tilt card, a rotary knob, a live line chart, a pinned horizontal track, and sets of CSS-only, scripted and new-platform studies. Experiments are generic proofs of concept: when porting an effect from another page, keep the mechanism and drop that page's visual design.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b && vite build`, which also writes `dist/<route>/index.html` via `route-meta` |
| `npm run preview` | Serve `dist/` |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests (`npm run test:watch` to rerun on save) |
| `npm run test:e2e` | Playwright + axe browser tests (builds first; `npx playwright test --ui` to watch them run) |
| `npm run storybook` | Storybook dev server on port 6006 (`npm run build-storybook` writes `storybook-static/`) |
| `npm run test:stories` | Every story as a browser test, with axe |
| `npm run shoot -- <path...>` | Screenshots against the running dev server into `shots/` (git-ignored) |

`vite preview` doesn't apply `vercel.json`, so locally `/aden` returns the root HTML. Check `/aden/` or `/aden/index.html` instead.

## Sketch, then build

Settle a visual direction before building it properly; rebuilding polished work is the most expensive change.

- **Sketches** are throwaway static HTML in `sketches/` (git-ignored except `_template.html`). Copy the template, use inline CSS and fake data, no React, no tests. With `npm run dev` running they're served at `/sketches/<name>.html` and can link a page's real stylesheet and root class to borrow its tokens and fonts (see the template).
- For a new idea, make 2–3 rough directions, let Andrei pick one, then build only that one to the quality bar.
- **Visual checks:** `npm run shoot -- /redline /sketches/hero.html` writes desktop (1440×900), phone (390×844) and short-phone (375×600) PNGs and reports page errors; read them instead of asking Andrei to describe the result. Flags: `--full` (full page), `--webkit` (Safari engine), `--motion` (defaults to reduced motion), `--only=phone`, `--wait=ms` (settle time, default 1200), `--base=url`.

## Deployment

- Vercel builds `main` to production.
- Every pushed branch commit gets a preview deployment. Previews are behind Vercel SSO (requests redirect to `vercel.com/sso-api`), so curl checks of raw served HTML only work against production.
- `.vercel/` is gitignored.

## Quality bar

These are the standards to keep. They were measured on the production build of `/redline` (2026-12-07).

- **Lighthouse, mobile:** Performance 99, Accessibility 100, Best Practices 100, SEO 100. LCP 2.2 s, CLS 0. Don't regress these.
- **axe:** zero violations, enforced by `e2e/pages.spec.ts` on every page except the Lab (known contrast issue).
- **Interaction:**
  - all custom controls work with keyboard and screen readers (e.g. the bezel is a `role="slider"`)
  - hidden slides use `inert`
  - visible `:focus-visible` rings
  - `scroll-padding-top` keeps focus clear of sticky headers
- **Images:**
  - correct `width`/`height`
  - `loading="lazy"` below the fold
  - `fetchPriority="high"` and `srcset` for heroes
  - `/redline` preloads its hero image and Anton from the inline script in `index.html`
- **Responsive:** check desktop, a ~390 px phone and short phones (568–660 px tall). Test Safari behaviour (WebKit), not only Chrome.

## Metadata and analytics

**Per-route metadata.** The site is a client-rendered SPA, so link-preview crawlers only see static HTML.

- `routeMeta.ts` holds each route's title, description, image and alt text.
- At build time, the `route-meta` plugin fills the `<!-- route-meta -->` block in `index.html`, then writes `dist/{aden,redline,lab}/index.html` with each route's tags:
  - title, description and canonical link
  - `og:` type, site name, title, description, url, image (absolute URL, 1200×630, with alt)
  - `twitter:card=summary_large_image`
- Pages set `document.title` from `metaFor()`, so the served title and the client title always match.
- **Keep the marker comment.** Verified on production 2026-12-08.

**Vercel Web Analytics.** `<Analytics />` from `@vercel/analytics/react` is mounted once per route in `App.tsx`. Verified on production 2026-12-08:

- `/_vercel/insights/script.js` returns 200.
- A real browser sends `POST /_vercel/insights/view`, which returns 200.
- Headless/webdriver browsers are ignored by design. Don't mistake that for a bug when testing with automation.

## Code conventions and decisions

- **Content:** all portfolio copy lives in `src/content.ts`. It comes from Andrei's real profile; never invent metrics, client details or URLs.
- **Component files:** keep exports component-only (`react-refresh`). Put helpers and data in `.ts` files.
- **Render purity:** keep render pure. `react-hooks` v7 flags things like `Math.random()` during render; use deterministic or seeded values.
- **Comments:** keep them rare. Narrative "why" comments were deliberately removed project-wide. Keep only functional ones, such as the `route-meta` marker or lint's `/* empty */`.
- **Data first:** prefer generating markup from data (e.g. REDLINE's banner route and console views) over hand-duplicated SVG/JSX.
- **Assets:** before using new images, check them for watermarks, fake text and baked-in checkerboards. Process them to webp at sensible sizes.
- **Git:**
  - Work on feature branches. Never commit to or push `main` unless Andrei explicitly asks.
  - Before an approved merge, back up `main` as a local tag (`backup/main-YYYY-MM-DD`). Don't push backup branches or tags: the repo is public and they clutter it.
  - Delete a feature branch on GitHub once it's merged.
  - Keep commits focused, one concern each, and stage files by name.
  - Branch names, commit messages and PR text describe the change only, in a plain, factual tone.

## Working Guidelines

- Inspect existing code before making changes.
- Preserve the existing architecture unless there is a concrete reason to change it.
- Avoid unnecessary dependencies and abstractions.
- Don't refactor unrelated code while implementing a task.
- Prioritise code quality, performance, accessibility and maintainability.
- Pay particular attention to animation performance and image loading.
- Don't sacrifice visual quality for generic implementation patterns.
- Explain significant technical decisions, but don't over-explain trivial changes.
- Test the relevant functionality after making changes.
- Never claim something has been tested or verified unless it actually has.
- If requirements are ambiguous, ask before making significant assumptions.
