// All copy lives here.

import { JOB_TITLE, LINKEDIN_URL } from './routeMeta.ts'

const cardImages = import.meta.glob<string>('./assets/projects/*.webp', {
  eager: true,
  import: 'default',
})

function cardImage(name: string) {
  const at = (width: number) => {
    const url = cardImages[`./assets/projects/${name}-${width}.webp`]
    if (!url) throw new Error(`Missing card image: ${name}-${width}.webp`)
    return url
  }
  return { src: at(1280), srcSet: `${at(640)} 640w, ${at(1280)} 1280w` }
}

export const profile = {
  name: 'Andrei Scutelnicu',
  role: JOB_TITLE,
  tagline: 'I build interfaces that look designed, move with intent and load fast.',
  lede: 'Twelve years turning designs into production front ends, from Shopify Plus storefronts for US brands to React apps, with accessibility and Core Web Vitals treated as part of the craft. When there’s no design file, I art-direct it myself.',
  about: [
    'Twelve years on the layer people actually touch: UI motion, CSS architecture that holds up as a site grows, Core Web Vitals and accessibility.',
    'The last five were at IV Future, working daily with distributed US and UK client teams: Shopify Plus themes built from scratch for Pangaea’s Lumin and Meridian, including both brand relaunches, and eighteen months on THG’s consumer and hospitality sites. Before that, six years at IneditVision, where I built all the HTML and CSS for two high-traffic listings platforms and handled their performance work and technical SEO.',
    'Most of that work started from a designer’s files, and I pushed back when a flow wouldn’t hold up. Where there was no file, I made the calls myself: REDLINE, Aden and EMPORIUM are art-directed as well as built, and Aden and REDLINE end with build notes and Lighthouse scores you can re-run yourself.',
    'Based in Galați, Romania. Open to senior frontend, UI and design engineering roles, remote across the EU and US, employment or contract.',
  ],
  stats: [
    { label: 'Experience', value: '12+ years' },
    { label: 'Stack', value: 'React · TypeScript · Shopify' },
    { label: 'Based in', value: 'Galați, Romania' },
    { label: 'Availability', value: 'Remote · EU / US' },
  ],
  email: 'andreiscutelnicu88@gmail.com',
  cv: '/Andrei_Scutelnicu_CV.pdf',
  links: [
    // { label: 'GitHub', href: 'https://github.com/andreiscutelnicu' },
    {
      label: 'LinkedIn',
      href: LINKEDIN_URL,
    },
  ],
}

type CardImage = ReturnType<typeof cardImage>

export interface Project {
  title: string
  description: string
  tags: string[]
  image: CardImage
  href: string
}

export interface ClientSite {
  title: string
  description: string
  tags: string[]
  image: CardImage
  href: string
}

export interface ClientGroup {
  id: string
  title: string
  description: string
  meta: string[]
  tags: string[]
  image: CardImage
  sites: ClientSite[]
}

export const lab = {
  title: 'Lab / Experiments',
  description:
    'Small studies in motion, layout and CSS, built from scratch rather than with UI libraries. Always in progress.',
  experiments: ['Slider', 'Card studies', 'Masonry grid', 'Reflection study', 'Scroll glitch'],
  href: '/lab',
}

export const projects: Project[] = [
  {
    title: 'EMPORIUM',
    description:
      'A storefront for a fictional luxury house of fantasy artefacts, built as a multi-page React application with routing, a typed catalogue, a cart and a checkout.',
    tags: ['PERSONAL PROJECT', 'E-COMMERCE', 'REACT'],
    image: cardImage('emporium'),
    href: '/emporium',
  },
  {
    title: 'REDLINE R-01',
    description:
      'A launch page for a fictional autonomous sensing device, exploring dark industrial art direction, technical annotation and precise, mechanical motion.',
    tags: ['PERSONAL PROJECT', 'PRODUCT LAUNCH', 'INTERACTION'],
    image: cardImage('redline'),
    href: '/redline',
  },
  {
    title: 'ADEN',
    description:
      'A personal project exploring an eerie, megalithic world through atmospheric art direction, editorial storytelling, and custom interactive motion.',
    tags: ['PERSONAL PROJECT', 'ART DIRECTION', 'INTERACTION'],
    image: cardImage('aden'),
    href: '/aden',
  },
]

export const clientGroups: ClientGroup[] = [
  {
    id: 'thg',
    title: 'THG',
    description:
      'Eighteen months of front-end work across THG’s consumer and hospitality sites, including Quality Street and THG’s own site, plus support for the Myprotein team.',
    meta: ['2 sites', '18 months'],
    tags: ['CUSTOM CMS', 'CSS ARCHITECTURE', 'JAVASCRIPT'],
    image: cardImage('king-street-townhouse'),
    sites: [
      {
        title: 'King Street Townhouse',
        description:
          'A hotel in THG’s hospitality group, built on a custom CMS. Alongside the front end, I built the editable sections the content team works in day to day.',
        tags: ['CUSTOM CMS', 'CSS', 'JAVASCRIPT'],
        image: cardImage('king-street-townhouse'),
        href: 'https://www.kingstreettownhouse.co.uk',
      },
      {
        title: 'Hale Country Club & Spa',
        description:
          'A members’ club and spa in the same group, also CMS-driven. It has a wider range of content types than the hotel, so the CSS architecture had to stay readable as new sections were added over time.',
        tags: ['CUSTOM CMS', 'CSS ARCHITECTURE'],
        image: cardImage('hale'),
        href: 'https://www.halecountryclub.co.uk',
      },
    ],
  },
  {
    id: 'pangaea',
    title: 'PANGAEA',
    description:
      'Two Shopify Plus themes built from scratch for Pangaea’s skincare and grooming brands, including both brand relaunches, over two and a half years.',
    meta: ['2 sites', '2.5 years'],
    tags: ['SHOPIFY PLUS', 'LIQUID', 'UI MOTION'],
    image: cardImage('lumin'),
    sites: [
      {
        title: 'Lumin',
        description:
          'A US direct-to-consumer skincare brand. A custom theme built from scratch, including the front end for the brand relaunch: Liquid sections and components, responsive layouts and UI animation throughout the storefront.',
        tags: ['SHOPIFY', 'LIQUID', 'UI MOTION'],
        image: cardImage('lumin'),
        href: 'https://www.luminskin.com',
      },
      {
        title: 'Meridian',
        description:
          'The grooming brand. A second theme, also built from scratch, with its own visual identity and storefront structure, built to the same standard as Lumin and maintained alongside it.',
        tags: ['SHOPIFY', 'LIQUID', 'UI MOTION'],
        image: cardImage('meridian'),
        href: 'https://meridiangrooming.com',
      },
    ],
  },
  {
    id: 'iv-future',
    title: 'IV FUTURE',
    description:
      'CIBO, IV Future’s own restaurant discovery platform. A year of UI work, taking it from the Figma designs to production.',
    meta: ['1 site', '1 year'],
    tags: ['FIGMA', 'UI MOTION', 'ANIMATION'],
    image: cardImage('cibo'),
    sites: [
      {
        title: 'CIBO',
        description:
          'UI implementation from the Figma designs: layout, responsive behaviour across breakpoints, and all of the site’s animations.',
        tags: ['FIGMA', 'UI MOTION', 'ANIMATION'],
        image: cardImage('cibo'),
        href: 'https://www.cibo.ro',
      },
    ],
  },
]

export const skills = [
  'CSS architecture',
  'UI motion',
  'Responsive design',
  'React',
  'TypeScript',
  'Shopify & Liquid',
  'Cross-browser',
  'Accessibility (WCAG)',
  'Core Web Vitals',
  'Technical SEO',
]
