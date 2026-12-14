import { profile } from '../content.ts'
import RippleText from '../RippleText.tsx'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="hazard" aria-hidden="true" />
      <div className="footer-inner">
        <p>
          <RippleText
            text={`© ${new Date().getFullYear()} ${profile.name}`}
          />
        </p>
        <span className="barcode" aria-hidden="true" />
      </div>
    </footer>
  )
}
