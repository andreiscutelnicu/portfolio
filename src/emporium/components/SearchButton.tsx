import { useCallback, useEffect, useState } from 'react'
import SearchPalette from './SearchPalette.tsx'

function SearchButton() {
  const [open, setOpen] = useState(false)
  const [session, setSession] = useState(0)
  const [modifier] = useState(() => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘' : 'Ctrl'))

  const show = useCallback(() => {
    setSession((count) => count + 1)
    setOpen(true)
  }, [])
  const hide = useCallback(() => setOpen(false), [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        show()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [show])

  return (
    <>
      <button
        className="emporium-search-button"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Meta+K Control+K"
        onClick={show}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M15 15l5 5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span className="emporium-search-button__label" aria-hidden="true">
          Search
        </span>
        <span className="visually-hidden">Search the register</span>
        <kbd className="emporium-search-button__kbd" aria-hidden="true">
          {modifier} K
        </kbd>
      </button>
      <SearchPalette key={session} open={open} onClose={hide} />
    </>
  )
}

export default SearchButton
