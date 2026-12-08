import { Link } from 'react-router'
import { paths } from '../app/paths.ts'
import PageIntro from '../components/PageIntro.tsx'
import { useDocumentTitle } from '../lib/hooks.ts'

function NotFoundPage() {
  useDocumentTitle('Not found')

  return (
    <div className="emporium-container emporium-stack">
      <PageIntro eyebrow="Error 404" title="This lot is not in our records">
        <p>The page you asked for has been moved, sold or never existed.</p>
        <div className="emporium-actions">
          <Link className="emporium-button" to={paths.allProducts}>
            View the artefacts
          </Link>
          <Link className="emporium-button emporium-button--ghost" to={paths.home}>
            Return to the house
          </Link>
        </div>
      </PageIntro>
    </div>
  )
}

export default NotFoundPage
