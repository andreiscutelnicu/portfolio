import type { CSSProperties } from 'react'
import type { ClientGroup } from '../content.ts'

export const cardSizes =
  '(min-width: 1216px) 356px, (min-width: 1016px) 30vw, (min-width: 680px) 45vw, 90vw'

export const revealAt = (index: number) => ({ '--reveal-i': index }) as CSSProperties

export function siteCount(group: ClientGroup) {
  return group.sites.length === 1 ? 'project' : `${group.sites.length} sites`
}
