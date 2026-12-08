import { useTheme } from './useTheme.ts'
import RippleText from './RippleText.tsx'

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Mode / ${theme}, switch to ${next} theme`}
    >
      <span aria-hidden="true">
        <RippleText text={`Mode / ${theme}`} />
      </span>
    </button>
  )
}

export default ThemeToggle
