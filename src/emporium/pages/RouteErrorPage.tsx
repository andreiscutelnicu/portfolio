import { isRouteErrorResponse, useRouteError } from 'react-router'
import ButtonLink from '../components/ButtonLink.tsx'
import { paths } from '../app/paths.ts'
import PageIntro from '../components/PageIntro.tsx'
import { useDocumentTitle } from '../lib/hooks.ts'
import NotFoundPage from './NotFoundPage.tsx'

function RouteErrorPage() {
  const error = useRouteError()
  useDocumentTitle('Something went wrong')

  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />

  return (
    <div className="emporium-container emporium-stack">
      <PageIntro eyebrow="Unexpected error" title="Something went wrong">
        <p>This page couldn’t be shown. Try again, or return to the house.</p>
        <ButtonLink to={paths.home}>
          Return to the house
        </ButtonLink>
      </PageIntro>
    </div>
  )
}

export default RouteErrorPage
