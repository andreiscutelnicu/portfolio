export const KNOB_OPTIONS = [
  { name: 'Red', hex: '#ED4B3E' },
  { name: 'Amber', hex: '#FF8A24' },
  { name: 'Yellow', hex: '#F5C400' },
  { name: 'Green', hex: '#4F9A5A' },
  { name: 'Blue', hex: '#3F6FD8' },
  { name: 'Violet', hex: '#7A4FD0' },
] as const

export const KNOB_STEP = 360 / KNOB_OPTIONS.length

export function optionAt(rotation: number) {
  const index = Math.round(rotation / KNOB_STEP) % KNOB_OPTIONS.length
  return (index + KNOB_OPTIONS.length) % KNOB_OPTIONS.length
}
