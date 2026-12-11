
export const SITE_URL = 'https://andreiscutelnicu.vercel.app'
export const SITE_NAME = 'Andrei Scutelnicu'
export const JOB_TITLE = 'Senior Frontend Engineer'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/andrei-scutelnicu/'

export interface RouteMeta {
  path: '/' | '/aden' | '/redline' | '/lab' | '/emporium'
  title: string
  description: string
  image: string
  imageAlt: string
}

export const ROUTE_META = [
  {
    path: '/',
    title: 'Andrei Scutelnicu — Senior Frontend Engineer',
    description:
      'Senior frontend engineer, 12+ years. Fast, accessible interfaces with considered motion, from Shopify Plus storefronts to React apps and art-directed design studies.',
    image: '/og/home.jpg?v=3',
    imageAlt: 'Portfolio home page: the headline "I build interfaces that look designed, move with intent and load fast."',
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
  {
    path: '/emporium',
    title: 'EMPORIUM — Extraordinary Objects. Unwritten Histories.',
    description:
      'A fictional luxury house of rare artefacts. A multi-page storefront, designed and built from scratch.',
    image: '/og/emporium.jpg',
    imageAlt: 'EMPORIUM: the Grand Hall, lined with gilded vitrines, beside the wordmark and "Extraordinary Objects. Unwritten Histories."',
  },
] as const satisfies readonly RouteMeta[]

export function metaFor(path: RouteMeta['path']) {
  return ROUTE_META.find((route) => route.path === path) ?? ROUTE_META[0]
}
