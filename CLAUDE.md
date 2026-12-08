# CLAUDE.md

Persistent context for Claude Code sessions in this repository.

## Project overview

Personal portfolio of Andrei Scutelnicu, a senior frontend engineer with 12+ years of experience. Its job is to win senior frontend / UI engineering roles, so craft, performance and accessibility are part of the pitch, not extras.

It combines professional client work with self-directed concept projects (Aden, REDLINE R-01), where Andrei handled both art direction and implementation, plus an in-progress experiments page (Lab).

Production: https://andreiscutelnicu.vercel.app (Vercel).

## Stack

- React 19 + TypeScript (~6.0) + Vite 8, built as a client-rendered SPA.
- Runtime dependencies: `react`, `react-dom` and `@vercel/analytics`. Nothing else; keep it that way unless there's a strong reason.
- Plain CSS, one stylesheet per page. No CSS framework, CSS modules or animation library.
- ESLint 10 (`@eslint/js`, `typescript-eslint`, `react-hooks` v7, `react-refresh`). TypeScript uses `noUnusedLocals`, `noUnusedParameters` and `erasableSyntaxOnly`.
- No test framework.

## Structure

```
index.html            Single entry. <!-- route-meta --> marker + inline pre-paint script
vite.config.ts        React plugin + `route-meta` build plugin (per-route HTML)
vercel.json           Rewrites /aden, /redline, /lab to their own built index.html
src/
  main.tsx            Imports fonts.css and index.css, renders <App />
  App.tsx             Router (pathname switch), portfolio page, <Analytics />
  App.css, index.css  Portfolio page styles and theme tokens
  content.ts          All portfolio copy: profile, projects, skills
  routeMeta.ts        Per-route title/description/OG image (single source of truth)
  fonts.css           Self-hosted @font-face rules (files in public/fonts)
  use*.ts             Shared hooks: useInView, usePrefersReducedMotion, useTheme, useTextRipple
  Glitch*, RippleText, ReflectionEffect, ThemeToggle   Shared components
  aden/               Aden page (AdenPage, AdenAtlas, AdenPathBanner, useScrollReveal)
  redline/            REDLINE page, one component per section
  lab/                Lab page and its experiment components
public/
  og/                 1200×630 Open Graph images per route
  fonts/              Self-hosted woff2 (Anton, Calistoga, IBM Plex Mono, Inter, Viaoda Libre)
  redline/            Processed REDLINE assets (webp cut-outs, masks)
  lab-images/, testimonial-icons/, Aden images (hashed names at root), CV PDF
```

Not part of the app:

- **`app/`** is a tracked Next.js-style "UI performance auditor" (`framer-motion`, `app/api`). It isn't installed, built or deployed. Leave it alone unless asked.
- **Template leftovers.** `src/assets/hero.png`, `react.svg`, `vite.svg` and `public/icons.svg` are unreferenced. Don't delete them without asking.
- **Stale docs.** `README.md` is outdated (it calls the content placeholders and doesn't mention the theme toggle). `DESIGN.md` is empty.
- **Raw source renders.** `public/core.jpeg`, `public/redline/lucid-origin_*` and `gpt-image-*` stay untracked on purpose. Only processed versions are committed.

## Routing and pages

There is no router library. `App.tsx` reads `window.location.pathname`:

| Route | Page | Notes |
|---|---|---|
| `/` | `PortfolioPage` (in `App.tsx`) | Hero, skills ticker, personal projects, client work, about, contact |
| `/aden` | `aden/AdenPage.tsx` | Lazy chunk |
| `/redline` | `redline/RedlinePage.tsx` | Lazy chunk |
| `/lab` | `lab/LabPage.tsx` | Lazy chunk |

Navigation between pages is always a full page load. The standalone pages are `React.lazy` chunks behind a `Suspense` fallback that paints that page's background colour, which avoids a light flash.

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

**Fonts** are self-hosted, mirroring Google's subsets and `unicode-range`s. Don't reintroduce Google Fonts.

| Page | Fonts |
|---|---|
| Portfolio | system and Helvetica stacks |
| Aden | Viaoda Libre, system-ui |
| REDLINE | Anton (display), Inter (body), IBM Plex Mono (technical labels) |
| Lab | Calistoga, Verdana |

**Motion**

- Prefer CSS. Where JS drives per-frame motion, use `requestAnimationFrame` and write CSS variables or inline styles directly instead of React state.
- Animate only `transform`, `translate`, `scale`, `opacity`, `clip-path` and `mask`. Never `top`, `left` or `width`: those animations registered as layout shift (CLS) here.
- Use IntersectionObserver for scroll reveals (`useInView`, Aden's `useScrollReveal`). `animation-timeline: view()` proved unreliable in this project.
- IntersectionObserver honours an element's own `clip-path`, so a fully clipped element never registers as visible. Observe its parent instead.
- Every effect respects reduced motion, through `usePrefersReducedMotion` in JS and a `prefers-reduced-motion` block in each stylesheet. Hidden "before reveal" states only apply once JS arms them (e.g. `.is-reveal-armed`), so content is visible without JS and with reduced motion.
- Chrome records LCP on an element's **first paint**. A hero that starts clipped or fully hidden is never counted. REDLINE's power-on shutter uses an animated mask for this reason.

## Project identities

**Portfolio (`/`)**

- Look: industrial HUD, off-white or near-black with signal yellow `#FFE600`, a faint grid background, chamfered corners and mono labels.
- Theming: light/dark via `light-dark()` tokens and a saved toggle (`useTheme`). Effects include decrypting titles (`GlitchCharacters`), a hover glitch (`GlitchHover`) and a cursor glow.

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
- Images are AI renders processed into webp: backgrounds removed, orange shifted to signal red.

**Lab (`/lab`)** is a work-in-progress sandbox of UI experiments: sliders, a card slider, a masonry grid, a reflection study, articles, testimonials and a scroll glitch.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b && vite build`, which also writes `dist/<route>/index.html` via `route-meta` |
| `npm run preview` | Serve `dist/` |
| `npm run lint` | ESLint |

`vite preview` doesn't apply `vercel.json`, so locally `/aden` returns the root HTML. Check `/aden/` or `/aden/index.html` instead.

## Deployment

- Vercel builds `main` to production.
- Every pushed branch commit gets a preview deployment. Previews are behind Vercel SSO (requests redirect to `vercel.com/sso-api`), so curl checks of raw served HTML only work against production.
- `.vercel/` is gitignored.

## Quality bar

These are the standards to keep. They were measured on the production build of `/redline` (2026-12-07).

- **Lighthouse, mobile:** Performance 99, Accessibility 100, Best Practices 100, SEO 100. LCP 2.2 s, CLS 0. Don't regress these.
- **axe:** zero violations.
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
  - Before an approved merge, back up `main` as both a branch and a tag (`backup/main-YYYY-MM-DD`).
  - Keep commits focused, one concern each, and stage files by name.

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
