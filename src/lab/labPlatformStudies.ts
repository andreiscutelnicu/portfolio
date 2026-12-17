export const cornerShapes = [
  { id: 'round', label: 'round', value: 'round' },
  { id: 'squircle', label: 'squircle', value: 'squircle' },
  { id: 'scoop', label: 'scoop', value: 'scoop' },
  { id: 'bevel', label: 'bevel', value: 'bevel' },
  { id: 'notch', label: 'notch', value: 'notch' },
  { id: 'custom', label: 'superellipse(k)', value: 'superellipse(var(--k))' },
] as const

export const cornerDefaults = { radius: 28, k: 1.6 } as const

export const fanBounds = { min: 2, max: 9, start: 5 } as const

export const springDefaults = { stiffness: 180, damping: 12, mass: 1 } as const

export const springControls = [
  { key: 'stiffness', label: 'Stiffness', min: 40, max: 400, step: 10 },
  { key: 'damping', label: 'Damping', min: 4, max: 40, step: 1 },
  { key: 'mass', label: 'Mass', min: 0.5, max: 3, step: 0.1 },
] as const

export const proximityWord = 'VARIABLE'

export const proximityAxes = { weight: [400, 800], stretch: [100, 125], radius: 2.6 } as const

export const stuckGroups = [
  {
    title: 'Today',
    items: ['Build finished in 48 s', 'Two new comments on the draft', 'Review requested', 'Deploy preview ready'],
  },
  {
    title: 'Yesterday',
    items: ['Weekly report sent', 'Storage at 70%', 'New sign-in from a laptop', 'Draft saved'],
  },
  {
    title: 'Earlier',
    items: ['Invitation accepted', 'Password changed', 'Plan renewed', 'Welcome aboard'],
  },
] as const
