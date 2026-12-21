import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { highlight, searchRegister, type SearchResult } from '../catalog/search.ts'
import './searchPalette.css'

interface SearchPaletteProps {
  open: boolean
  onClose: () => void
}

function Highlighted({ text, query }: { text: string; query: string }) {
  return (
    <>
      {highlight(text, query).map((part, index) => (part.match ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>))}
    </>
  )
}

function SearchPalette({ open, onClose }: SearchPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const listId = useId()

  const results = searchRegister(query)
  const lots = results.filter((entry) => entry.kind === 'lot')
  const rooms = results.filter((entry) => entry.kind === 'room')
  const ordered = [...lots, ...rooms]
  const hasResults = ordered.length > 0
  const activeEntry = ordered[Math.min(active, ordered.length - 1)]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      inputRef.current?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  const shownPath = useRef(pathname)

  useEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    onClose()
  }, [pathname, onClose])

  useEffect(() => {
    if (!activeEntry) return
    listRef.current?.querySelector(`[data-id="${activeEntry.id}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [activeEntry])

  function choose(entry: SearchResult) {
    onClose()
    navigate(entry.to, { viewTransition: true })
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (ordered.length === 0) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((current) => (Math.min(current, ordered.length - 1) + step + ordered.length) % ordered.length)
    } else if (event.key === 'Enter' && activeEntry) {
      event.preventDefault()
      choose(activeEntry)
    }
  }

  function renderGroup(label: string, entries: readonly SearchResult[]) {
    if (entries.length === 0) return null
    const groupId = `${listId}-${label}`
    return (
      <div className="search__group" role="group" aria-labelledby={groupId}>
        <p className="search__group-label" id={groupId} role="presentation">
          {label}
        </p>
        {entries.map((entry) => {
          const selected = entry.id === activeEntry?.id
          return (
            <div
              key={entry.id}
              id={`${listId}-${entry.id}`}
              data-id={entry.id}
              className={`search__option search__option--${entry.kind}`}
              role="option"
              aria-selected={selected}
              onPointerMove={() => setActive(ordered.indexOf(entry))}
              onClick={() => choose(entry)}
            >
              <span className="search__thumb" aria-hidden="true">
                <img src={entry.image} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="search__text">
                <span className="search__title">
                  <Highlighted text={entry.title} query={query} />
                </span>
                <span className="search__meta">
                  {entry.meta}
                  {entry.detail && (
                    <span className="search__detail">
                      {' · '}
                      <Highlighted text={entry.detail} query={query} />
                    </span>
                  )}
                </span>
              </span>
              <span className="search__enter" aria-hidden="true">
                ↵
              </span>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <dialog
      className="search"
      ref={dialogRef}
      aria-label="Search the register"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="search__panel">
        <div className="search__field">
          <svg className="search__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M15 15l5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <input
            ref={inputRef}
            className="search__input"
            type="text"
            role="combobox"
            aria-expanded={hasResults}
            aria-controls={hasResults ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={activeEntry ? `${listId}-${activeEntry.id}` : undefined}
            aria-label="Search lots, rooms and materials"
            placeholder="A lot, a room, a material…"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
          />
          <kbd className="search__esc">esc</kbd>
        </div>

        <div
          className="search__results"
          id={listId}
          role={hasResults ? 'listbox' : undefined}
          aria-label={hasResults ? 'Results' : undefined}
          ref={listRef}
        >
          {!hasResults ? (
            <p className="search__empty">Nothing in the register answers to “{query}”.</p>
          ) : (
            <>
              {renderGroup(query ? 'Lots' : 'Newly entered', lots)}
              {renderGroup('Rooms', rooms)}
            </>
          )}
        </div>

        <p className="search__foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> to move
          </span>
          <span>
            <kbd>↵</kbd> to open
          </span>
          <span className="search__count">{ordered.length} in the register</span>
        </p>
        <p className="visually-hidden" role="status">
          {query ? `${ordered.length} ${ordered.length === 1 ? 'result' : 'results'}` : ''}
        </p>
      </div>
    </dialog>
  )
}

export default SearchPalette
