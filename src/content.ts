// All copy lives here.

import ciboImg from './assets/projects/cibo.jpg'
import greatJohnStreetImg from './assets/projects/great-john-street.jpg'
import haleImg from './assets/projects/hale.jpg'
import kingStreetTownhouseImg from './assets/projects/king-street-townhouse.jpg'
import luminImg from './assets/projects/lumin.jpg'
import meridianImg from './assets/projects/meridian.jpg'

export const profile = {
  name: 'Andrei Scutelnicu',
  role: 'Senior Frontend Engineer',
  tagline:
    'I turn design files into fast, polished interfaces, right down to the last 10%.',
  about: [
    'I have spent 12+ years turning design files into fast, responsive, cross-browser production code. The last five were at IV Future, embedded with US and UK teams, building Shopify themes from scratch for Lumin and Meridian, including the front-end for both brand relaunches. Before that I spent eighteen months on THG’s sites in the UK, and six years on high-traffic listings platforms doing performance work and technical SEO.',
    'My strength is the visual and interaction layer: UI motion, advanced CSS architecture, and making a design hold up across every browser and breakpoint. It is usually the last 10% of a build, and it is the part clients notice. Based in Galați, Romania. Open to senior frontend, UI and design engineering roles, remote across the EU and US, employment or contract.',
  ],
  stats: [
    { label: 'Experience', value: '12+ years' },
    { label: 'Stack', value: 'React · TypeScript · Shopify' },
    { label: 'Based in', value: 'Galați, Romania' },
    { label: 'Availability', value: 'Remote · EU / US' },
  ],
  email: 'andreiscutelnicu88@gmail.com',
  links: [
    // { label: 'GitHub', href: 'https://github.com/andreiscutelnicu' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/andrei-scutelnicu/',
    },
  ],
}

export interface Project {
  title: string
  description: string
  tags: string[]
  image: string
  /** Omit when the project has no public URL. */
  href?: string
}

export const projects: Project[] = [
  {
    title: 'SANDBOX',
    description:
      "A playground for interaction and visual experiments. Check out what I'm working on.",
    tags: ['EXPERIMENTS', 'INTERACTION', 'CSS'],
    image: '/lab-images/model3.png',
    href: '/lab',
  },
  {
    title: 'HALE COUNTRY CLUB & SPA',
    description:
      "Members' club and spa in the same group, also CMS-driven. A wider range of content types than the hotels, so the CSS architecture had to stay readable as new sections were added over time.",
    tags: ['CUSTOM CMS', 'CSS ARCHITECTURE'],
    image: haleImg,
    href: 'https://www.halecountryclub.co.uk',
  },
  {
    title: 'KING STREET TOWNHOUSE',
    description:
      'A second hotel within the same group, built on a custom CMS. Alongside the front-end, I built the editable sections the content team works in day to day.',
    tags: ['CUSTOM CMS', 'CSS', 'JAVASCRIPT'],
    image: kingStreetTownhouseImg,
    href: 'https://www.kingstreettownhouse.co.uk',
  },
  {
    title: 'GREAT JOHN STREET HOTEL',
    description:
      "Luxury hotel site for THG's hospitality group. Photography-led editorial layout, implemented from the design files and made responsive and consistent across browsers.",
    tags: ['HTML', 'CSS', 'JAVASCRIPT'],
    image: greatJohnStreetImg,
    href: 'https://www.greatjohnstreethotel.co.uk',
  },
  {
    title: 'LUMIN',
    description:
      'Custom Shopify theme built from scratch for a US direct-to-consumer skincare brand, including the front-end for their brand relaunch. Liquid sections and components, responsive layouts and UI animation throughout the storefront.',
    tags: ['SHOPIFY', 'LIQUID', 'UI MOTION'],
    image: luminImg,
    href: 'https://www.luminskin.com',
  },
  {
    title: 'MERIDIAN',
    description:
      "A second Shopify theme, also built from scratch, for the grooming brand in the same company's portfolio. Its own visual identity and storefront structure, built to the same standard as Lumin and maintained alongside it.",
    tags: ['SHOPIFY', 'LIQUID', 'UI MOTION'],
    image: meridianImg,
    href: 'https://meridiangrooming.com',
  },
  {
    title: 'CIBO',
    description:
      "Restaurant discovery platform. UI implementation from the Figma designs: layout, responsive behaviour across breakpoints, and all of the site's animations.",
    tags: ['FIGMA', 'UI MOTION', 'ANIMATION'],
    image: ciboImg,
    href: 'https://www.cibo.ro',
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
