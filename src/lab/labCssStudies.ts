export const pixelGrid = { cols: 8, rows: 12, duration: 900 } as const

const seededOrder = (count: number, seed: number) => {
  const order = Array.from({ length: count }, (_, index) => index)
  let state = seed
  for (let index = count - 1; index > 0; index -= 1) {
    state = (state * 1664525 + 1013904223) % 4294967296
    const swap = state % (index + 1)
    ;[order[index], order[swap]] = [order[swap], order[index]]
  }
  return order
}

const randomRank = seededOrder(pixelGrid.cols * pixelGrid.rows, 7)
const lastDiagonal = pixelGrid.cols + pixelGrid.rows - 2

export const pixelCells = Array.from({ length: pixelGrid.cols * pixelGrid.rows }, (_, index) => {
  const col = index % pixelGrid.cols
  const row = Math.floor(index / pixelGrid.cols)
  return {
    id: index,
    col,
    row,
    random: Math.round((randomRank[index] / (randomRank.length - 1)) * pixelGrid.duration),
    sweep: Math.round(((col + row) / lastDiagonal) * pixelGrid.duration),
  }
})

export const gooActions = [
  { label: 'Share', glyph: '↗', x: -5.5, y: -1.5 },
  { label: 'Edit', glyph: '✎', x: -3, y: -5 },
  { label: 'Save', glyph: '★', x: 3, y: -5 },
  { label: 'Copy link', glyph: '⧉', x: 5.5, y: -1.5 },
] as const

export const anchorMenus = [
  { id: 'start', label: 'File', items: ['Duplicate', 'Rename', 'Move to trash'] },
  { id: 'middle', label: 'View', items: ['Zoom to fit', 'Show grid', 'Outline mode'] },
  { id: 'end', label: 'Share', items: ['Copy link', 'Invite people', 'Export as PNG'] },
] as const

export const roleSuggestions = ['Designer', 'Frontend engineer', 'Product manager', 'Researcher', 'Writer'] as const
