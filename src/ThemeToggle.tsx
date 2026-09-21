import { useTheme } from './useTheme.ts'

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
    >
      <span aria-hidden="true">
        Mode / <b>{theme}</b>
      </span>
    </button>
  )
}

export default ThemeToggle
