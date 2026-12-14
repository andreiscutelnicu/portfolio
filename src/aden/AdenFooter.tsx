import { profile } from '../content.ts'

export default function AdenFooter({ inert }: { inert: boolean }) {
  return (
  <footer className="aden-footer" inert={inert}>
    <a className="aden-brand" href="#aden-top">
      <span className="aden-brand__sigil" aria-hidden="true">A</span>
      <span>
        <strong>ADEN</strong>
        <small>THE WORLD REMAINS</small>
      </span>
    </a>
    <p>AN ATLAS OF PLACES THAT TIME LEFT BEHIND</p>
    <div className="aden-footer__credit">
      <p>A concept by {profile.name}</p>
      <ul>
        <li>
          <a href="/"><span aria-hidden="true">←</span> Portfolio</a>
        </li>
        <li>
          <a href={profile.cv} download>Download CV</a>
        </li>
      </ul>
    </div>
  </footer>
  )
}
