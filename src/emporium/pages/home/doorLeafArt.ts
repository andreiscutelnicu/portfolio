const cx = 150
const cy = 160
const hub = [46, 54]
const rayCount = 8

const point = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy - r * Math.sin(a)).toFixed(2)}`
}

const rays = Array.from({ length: rayCount - 1 }, (_, i) => {
  const deg = 90 + ((i + 1) * 90) / rayCount
  return `M${point(hub[1], deg)}L${point(160, deg)}`
})

const rings = hub.map((r) => `M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx} ${cy - r}`)

export const leafRays = [...rays, ...rings].join('')

export type Panel = { x: number; y: number; w: number; h: number }

export const panelBevel = 11

export const panels: Panel[] = [
  { x: 28, y: 192, w: 94, h: 180 },
  { x: 28, y: 396, w: 94, h: 80 },
]

export const bevelFaces = ({ x, y, w, h }: Panel) => {
  const b = panelBevel
  const [l, t, r, btm] = [x, y, x + w, y + h]
  const [il, it, ir, ib] = [l + b, t + b, r - b, btm - b]
  return {
    top: `M${l} ${t}H${r}L${ir} ${it}H${il}Z`,
    left: `M${l} ${t}L${il} ${it}V${ib}L${l} ${btm}Z`,
    bottom: `M${l} ${btm}L${il} ${ib}H${ir}L${r} ${btm}Z`,
    right: `M${r} ${t}V${btm}L${ir} ${ib}V${it}Z`,
    field: { x: il, y: it, w: w - b * 2, h: h - b * 2 },
  }
}
