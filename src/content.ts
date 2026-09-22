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
    { label: 'GitHub', href: 'https://github.com/andreiscutelnicu' },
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
    title: 'Great John Street Hotel',
    description:
      'Front-end work for a UK hotel site within THG’s hospitality group, turning design files into responsive, consistent cross-browser pages.',
    tags: ['Front-end', 'Responsive', 'Cross-browser'],
    image: greatJohnStreetImg,
    href: 'https://www.greatjohnstreethotel.co.uk',
  },
  {
    title: 'King Street Townhouse',
    description:
      'Front-end work for a UK hotel site within THG’s hospitality group, part of the same body of work as Great John Street Hotel and Hale Country Club.',
    tags: ['Front-end', 'Responsive', 'Cross-browser'],
    image: kingStreetTownhouseImg,
    href: 'https://www.kingstreettownhouse.co.uk',
  },
  {
    title: 'Hale Country Club',
    description:
      'Front-end work for a UK country club site, also part of THG’s hospitality group, built to stay maintainable as the project grew.',
    tags: ['Front-end', 'CSS architecture', 'Responsive'],
    image: haleImg,
    href: 'https://www.halecountryclub.co.uk',
  },
  {
    title: 'Lumin',
    description:
      'Custom Shopify theme built from scratch for a US direct-to-consumer brand: Liquid sections and components, responsive layouts and UI animation, including the front-end for the brand relaunch.',
    tags: ['Shopify', 'Liquid', 'UI motion'],
    image: luminImg,
    href: 'https://www.luminskin.com',
  },
  {
    title: 'Meridian',
    description:
      'Second custom Shopify theme built from scratch for a US direct-to-consumer brand, again including the front-end for the brand relaunch.',
    tags: ['Shopify', 'Liquid', 'UI motion'],
    image: meridianImg,
    href: 'https://meridiangrooming.com',
  },
  {
    title: 'CIBO',
    description:
      'UI implementation from Figma designs, including all of the site’s animations.',
    tags: ['Figma', 'UI motion', 'Animation'],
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
