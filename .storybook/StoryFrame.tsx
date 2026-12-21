import { createContext, use, useState, type ReactNode } from 'react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { BASE_PATH } from '../src/emporium/app/config.ts'

const StoryContent = createContext<ReactNode>(null)

function StoryRoute() {
  return use(StoryContent)
}

function StoryFrame({ children }: { children: ReactNode }) {
  const [router] = useState(() =>
    createMemoryRouter([{ path: '*', Component: StoryRoute }], {
      basename: BASE_PATH,
      initialEntries: [BASE_PATH],
    }),
  )

  return (
    <div className="emporium story-frame">
      <StoryContent value={children}>
        <RouterProvider router={router} />
      </StoryContent>
    </div>
  )
}

export default StoryFrame
