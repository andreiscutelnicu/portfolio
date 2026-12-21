import type { Preview } from '@storybook/react-vite'
import '../src/fonts.css'
import '../src/index.css'
import '../src/emporium/emporium.css'
import './preview.css'
import StoryFrame from './StoryFrame.tsx'

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    (Story) => (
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
    options: { storySort: { order: ['Foundations', 'Components'] } },
  },
}

export default preview
