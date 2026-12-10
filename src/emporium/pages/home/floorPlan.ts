import { roomSlides } from './homeContent.ts'

type Box = readonly [x: number, y: number, width: number, height: number]

interface PlanShape {
  d: string
  box: Box
  label: readonly [x: number, y: number]
  floor: 'lozenge' | 'grid' | 'hatch' | 'stripe' | 'none'
}

const shapes: Record<string, PlanShape> = {
  vestibule: { d: 'M340 470H460V550H340Z', box: [340, 470, 120, 80], label: [400, 522], floor: 'lozenge' },
  hall: { d: 'M300 250H500V470H300Z', box: [300, 250, 200, 220], label: [400, 418], floor: 'lozenge' },
  armoury: { d: 'M80 250H300V470H80Z', box: [80, 250, 220, 220], label: [190, 372], floor: 'stripe' },
  library: { d: 'M500 250H720V470H500Z', box: [500, 250, 220, 220], label: [610, 456], floor: 'none' },
  laboratory: { d: 'M80 110H300V250H80Z', box: [80, 110, 220, 140], label: [190, 192], floor: 'grid' },
  chapel: { d: 'M300 250V110A100 100 0 0 1 500 110V250Z', box: [300, 10, 200, 240], label: [400, 178], floor: 'none' },
  assay: { d: 'M500 110H720V250H500Z', box: [500, 110, 220, 140], label: [610, 192], floor: 'hatch' },
}

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

export const planRooms = roomSlides.map((room, index) => ({
  ...room,
  ...shapes[room.id],
  numeral: numerals[index],
  shortName: room.name.replace('The ', ''),
}))

export const roomCount = numerals[planRooms.length - 1]

export const planColumns = [330, 365, 400, 435, 470].flatMap((x) => [
  [x, 280],
  [x, 440],
])

const ray = (cx: number, cy: number, r0: number, r1: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  const x = (r: number) => (cx + r * Math.cos(a)).toFixed(1)
  const y = (r: number) => (cy - r * Math.sin(a)).toFixed(1)
  return `M${x(r0)} ${y(r0)}L${x(r1)} ${y(r1)}`
}

export const chapelRays = Array.from({ length: 11 }, (_, i) => ray(400, 250, 30, 260, 15 * (i + 1))).join('')

export const domeCoffers = [
  Array.from({ length: 16 }, (_, i) => ray(610, 360, 26, 62, 22.5 * i)).join(''),
  'M636 360A26 26 0 1 0 584 360A26 26 0 1 0 636 360Z',
  'M654 360A44 44 0 1 0 566 360A44 44 0 1 0 654 360Z',
].join('')
