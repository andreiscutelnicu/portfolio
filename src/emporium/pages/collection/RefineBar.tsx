import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import { NavLink, useLocation, useSearchParams } from 'react-router'
import { paths } from '../../app/paths.ts'
import { collections } from '../../catalog/collections.ts'
import { getProductsInCollection, sortOptions, toSortKey } from '../../catalog/queries.ts'
import type { SortKey } from '../../catalog/types.ts'

function Count({ value }: { value: number }) {
  return (
    <span className="collection-refine__count">
      <span className="visually-hidden">, </span>
      {value}
      <span className="visually-hidden"> {value === 1 ? 'lot' : 'lots'}</span>
    </span>
  )
}

let pendingAnchor: { top: number; focus: boolean } | null = null

function RefineBar({ sort }: { sort: SortKey }) {
  const [, setSearchParams] = useSearchParams()
  const { pathname } = useLocation()
  const barRef = useRef<HTMLDivElement>(null)
  const search = sort === 'featured' ? '' : `?sort=${sort}`

  useLayoutEffect(() => {
    const bar = barRef.current
    const anchor = pendingAnchor
    pendingAnchor = null
    if (!bar || !anchor) return

    window.scrollBy({ top: bar.getBoundingClientRect().top - anchor.top, behavior: 'instant' })
    if (anchor.focus) bar.querySelector<HTMLElement>('[aria-current="page"]')?.focus({ preventScroll: true })
  }, [pathname])

  const holdPlace = (event: MouseEvent<HTMLAnchorElement>) => {
    const bar = barRef.current
    const opensElsewhere = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    if (!bar || opensElsewhere || event.currentTarget.getAttribute('aria-current') === 'page') return
    pendingAnchor = {
      top: bar.getBoundingClientRect().top,
      focus: bar.contains(document.activeElement),
    }
  }

  return (
    <div className="collection-refine" ref={barRef}>
      <nav className="collection-refine__rooms" aria-label="Browse by collection">
        <ul>
          <li>
            <NavLink end to={{ pathname: paths.allProducts, search }} onClick={holdPlace} preventScrollReset viewTransition>
              All
              <Count value={getProductsInCollection().length} />
            </NavLink>
          </li>
          {collections.map((collection) => (
            <li key={collection.slug}>
              <NavLink
                to={{ pathname: paths.collection(collection.slug), search }}
                onClick={holdPlace}
                preventScrollReset
                viewTransition
              >
                {collection.name}
                <Count value={getProductsInCollection(collection.slug).length} />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <label className="collection-refine__sort">
        <span className="emporium-label">Sort</span>
        <select
          value={sort}
          onChange={(event) => {
            const next = toSortKey(event.target.value)
            setSearchParams(next === 'featured' ? {} : { sort: next }, { replace: true, preventScrollReset: true })
          }}
        >
          {sortOptions.map((option) => (
            <option key={option.key} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default RefineBar
