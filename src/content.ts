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
  tagline: 'I build interfaces from a design file — or from nothing. Right down to the last 10%.',
  about: [
    'Twelve years building the visual and interaction layer: UI motion, advanced CSS architecture, Core Web Vitals and accessibility.',
    'The last five were at IV Future, working daily with distributed US and UK client teams — Shopify themes built from scratch for Lumin and Meridian including both brand relaunches, eighteen months on THG’s consumer and hospitality sites, and six years before that on high-traffic listings platforms doing performance work and technical SEO.',
    'Most of that work started from a designer’s files. Where there wasn’t one, I made the calls myself. Redline, Aden and Emporium are projects where I did the art direction as well as the build.',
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

export interface Project {
  title: string
  category: 'personal' | 'client'
  description: string
  tags: string[]
  image: { src: string; srcSet: string }
  href?: string
}

export const projects: Project[] = [
  {
    title: 'EMPORIUM',
    category: 'personal',
    description:
      'A storefront for a fictional luxury house of fantasy artefacts, built as a multi-page React application with routing, a typed catalogue and a cart. Work in progress.',
    tags: ['PERSONAL PROJECT', 'E-COMMERCE', 'REACT'],
    image: cardImage('emporium'),
    href: '/emporium',
  },
  {
    title: 'REDLINE R-01',
    category: 'personal',
    description:
      'A launch page for a fictional autonomous sensing device, exploring dark industrial art direction, technical annotation and precise, mechanical motion.',
    tags: ['PERSONAL PROJECT', 'PRODUCT LAUNCH', 'INTERACTION'],
    image: cardImage('redline'),
    href: '/redline',
  },
  {
    title: 'ADEN',
    category: 'personal',
    description:
      'A personal project exploring an eerie, megalithic world through atmospheric art direction, editorial storytelling, and custom interactive motion.',
    tags: ['PERSONAL PROJECT', 'ART DIRECTION', 'INTERACTION'],
    image: cardImage('aden'),
    href: '/aden',
  },
  {
    title: 'HALE COUNTRY CLUB & SPA',
    category: 'client',
    description:
      "Members' club and spa in the same group, also CMS-driven. A wider range of content types than the hotels, so the CSS architecture had to stay readable as new sections were added over time.",
    tags: ['CUSTOM CMS', 'CSS ARCHITECTURE'],
    image: cardImage('hale'),
    href: 'https://www.halecountryclub.co.uk',
  },
  {
    title: 'KING STREET TOWNHOUSE',
    category: 'client',
    description:
      'A second hotel within the same group, built on a custom CMS. Alongside the front-end, I built the editable sections the content team works in day to day.',
    tags: ['CUSTOM CMS', 'CSS', 'JAVASCRIPT'],
    image: cardImage('king-street-townhouse'),
    href: 'https://www.kingstreettownhouse.co.uk',
  },
  {
    title: 'LUMIN',
    category: 'client',
    description:
      'Custom Shopify theme built from scratch for a US direct-to-consumer skincare brand, including the front-end for their brand relaunch. Liquid sections and components, responsive layouts and UI animation throughout the storefront.',
    tags: ['SHOPIFY', 'LIQUID', 'UI MOTION'],
    image: cardImage('lumin'),
    href: 'https://www.luminskin.com',
  },
  {
    title: 'MERIDIAN',
    category: 'client',
    description:
      "A second Shopify theme, also built from scratch, for the grooming brand in the same company's portfolio. Its own visual identity and storefront structure, built to the same standard as Lumin and maintained alongside it.",
    tags: ['SHOPIFY', 'LIQUID', 'UI MOTION'],
    image: cardImage('meridian'),
    href: 'https://meridiangrooming.com',
  },
  {
    title: 'CIBO',
    category: 'client',
    description:
      "Restaurant discovery platform. UI implementation from the Figma designs: layout, responsive behaviour across breakpoints, and all of the site's animations.",
    tags: ['FIGMA', 'UI MOTION', 'ANIMATION'],
    image: cardImage('cibo'),
    href: 'https://www.cibo.ro',
  },
  {
    title: 'SANDBOX',
    category: 'client',
    description:
      'My own interaction lab — small studies in motion, layout and CSS, built from scratch rather than with UI libraries. Added to whenever something’s worth trying.',
    tags: ['PERSONAL', 'INTERACTION', 'CSS'],
    image: cardImage('sandbox'),
    href: '/lab',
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
  'Performance & technical SEO',
]
