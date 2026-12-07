/**
 * Per-route metadata, shared by the build (which writes it into each route's
 * HTML so link previews work without JavaScript) and by the pages (which use
 * the same title client-side). Plain data only: vite.config.ts imports it.
 */

export const SITE_URL = 'https://andreiscutelnicu.vercel.app'
export const SITE_NAME = 'Andrei Scutelnicu'

export interface RouteMeta {
  path: '/' | '/aden' | '/redline' | '/lab'
  title: string
  description: string
  /** 1200 × 630 preview image, served from /public. */
  image: string
  imageAlt: string
}

export const ROUTE_META = [
  {
    path: '/',
    title: 'Andrei Scutelnicu — Senior Frontend Engineer',
    description:
      'Frontend engineer, 12+ years. UI motion, advanced CSS architecture, Core Web Vitals and accessibility.',
    image: '/og/home.jpg',
    imageAlt: 'Portfolio home page: the headline "I turn design files into fast, polished interfaces, right down to the last 10%."',
  },
  {
    path: '/aden',
    title: 'Aden — Atlas of a Forgotten World',
    description:
      'A self-directed design study. Art direction, editorial layout and custom interactive motion, designed and built from scratch.',
    image: '/og/aden.jpg',
    imageAlt: 'Aden: the headline "Where the old world still listens." beside a stone arch framing gothic spires.',
  },
  {
    path: '/redline',
    title: 'REDLINE R-01 — Autonomous Environmental Intelligence',
    description:
      'A fictional product launch page. Technical art direction, a custom drag-and-keyboard rotary control, and live data display.',
    image: '/og/redline.jpg',
    imageAlt: 'REDLINE R-01: a black machined sensor sphere with a red-ringed lens, above the headline "Perception is no longer a limitation."',
  },
  {
    path: '/lab',
    title: 'Lab — UI & interaction experiments',
    description:
      'Work in progress. An ongoing set of UI and interaction pieces, designed and built from scratch.',
    image: '/og/lab.jpg',
    imageAlt: 'Lab: an ink-splattered running figure behind large scrolling lines of type.',
  },
] as const satisfies readonly RouteMeta[]

export function metaFor(path: RouteMeta['path']) {
  return ROUTE_META.find((route) => route.path === path) ?? ROUTE_META[0]
}
