import type { Preview } from '@storybook/react-vite'
import '../src/fonts.css'
import '../src/index.css'
import '../src/App.css'
import '../src/aden/AdenPage.css'
import '../src/redline/RedlinePage.css'
import '../src/emporium/emporium.css'
import './preview.css'
import StoryFrame from './StoryFrame.tsx'

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    (Story, { parameters }) =>
      parameters.pageClass ? (
        <div className={`${parameters.pageClass} story-frame`}>
          <Story />
        </div>
      ) : (
        <StoryFrame>
          <Story />
        </StoryFrame>
      ),
  ],
  parameters: {
    layout: 'padded',
    a11y: {
      test: 'error',
      options: { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    },
    chromatic: { viewports: [390, 1440], prefersReducedMotion: 'reduce' },
    options: { storySort: { order: ['*', ['Foundations', 'Components']] } },
  },
}

export default preview
