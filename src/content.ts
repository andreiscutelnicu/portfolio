// All copy lives here. Replace the placeholders with the real thing.

export const profile = {
  name: 'Andrei Scutelnicu',
  role: 'Senior Frontend Developer',
  tagline:
    'I build fast, accessible interfaces and the design systems behind them.',
  about: [
    'I have spent my career turning complicated product ideas into interfaces that feel simple. I care about performance, accessibility and code that the next person can read.',
    'Currently getting back into the swing of things and rebuilding this site from scratch. Replace this paragraph with your own story.',
  ],
  email: 'hello@example.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
}

export interface Project {
  title: string
  description: string
  tags: string[]
  href: string
}

export const projects: Project[] = [
  {
    title: 'Design system',
    description:
      'Placeholder: a component library with tokens, docs and visual regression tests, shared across several product teams.',
    tags: ['React', 'TypeScript', 'Storybook'],
    href: '#',
  },
  {
    title: 'Analytics dashboard',
    description:
      'Placeholder: a real-time dashboard rendering large datasets smoothly, with keyboard-first navigation.',
    tags: ['React', 'D3', 'Performance'],
    href: '#',
  },
  {
    title: 'Checkout redesign',
    description:
      'Placeholder: a rebuilt checkout flow that cut drop-off and passed a full accessibility audit.',
    tags: ['A11y', 'Testing', 'UX'],
    href: '#',
  },
]

export const skills = [
  'TypeScript',
  'React',
  'CSS architecture',
  'Accessibility',
  'Performance',
  'Testing',
  'Design systems',
  'Vite',
]
