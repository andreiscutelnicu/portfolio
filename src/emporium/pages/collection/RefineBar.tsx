import { NavLink, useSearchParams } from 'react-router'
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

function RefineBar({ sort }: { sort: SortKey }) {
  const [, setSearchParams] = useSearchParams()
  const search = sort === 'featured' ? '' : `?sort=${sort}`

  return (
    <div className="collection-refine">
      <nav className="collection-refine__rooms" aria-label="Browse by collection">
        <ul>
          <li>
            <NavLink end to={{ pathname: paths.allProducts, search }} viewTransition>
              All
              <Count value={getProductsInCollection().length} />
            </NavLink>
          </li>
          {collections.map((collection) => (
            <li key={collection.slug}>
              <NavLink to={{ pathname: paths.collection(collection.slug), search }} viewTransition>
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
