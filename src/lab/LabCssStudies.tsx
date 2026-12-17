import type { CSSProperties, ReactNode } from 'react'
import { anchorMenus, gooActions, pixelCells, pixelGrid, roleSuggestions } from './labCssStudies.ts'
import './LabCssStudies.css'

type StudyProps = {
  id: string
  eyebrow: string
  title: string
  note: string
  children: ReactNode
}

function Study({ id, eyebrow, title, note, children }: StudyProps) {
  return (
    <article className="lab-css__study" aria-labelledby={`${id}-title`}>
      <header className="lab-css__head">
        <p className="lab-css__eyebrow">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p className="lab-css__note">{note}</p>
      </header>
      <div className={`lab-css__stage lab-css__stage--${id}`}>{children}</div>
    </article>
  )
}

function LabCssStudies() {
  return (
    <div className="lab-css">
      <Study
        id="goo"
        eyebrow="filter: blur + contrast · :has(:checked)"
        title="Gooey menu"
        note="The actions melt out of the button and back in. The blobs sit on a filtered layer; the real buttons ride on top, so text and focus rings stay crisp."
      >
        <div className="lab-goo">
          <div className="lab-goo__blobs" aria-hidden="true">
            <span className="lab-goo__blob lab-goo__blob--main" />
            {gooActions.map((action, index) => (
              <span
                className="lab-goo__blob"
                key={action.label}
                style={{ '--x': action.x, '--y': action.y, '--i': index } as CSSProperties}
              />
            ))}
          </div>
          <label className="lab-goo__toggle">
            <input className="lab-sr-only" type="checkbox" />
            <span className="lab-sr-only">Show actions</span>
            <span className="lab-goo__plus" aria-hidden="true" />
          </label>
          {gooActions.map((action, index) => (
            <button
              className="lab-goo__action"
              type="button"
              aria-label={action.label}
              key={action.label}
              style={{ '--x': action.x, '--y': action.y, '--i': index } as CSSProperties}
            >
              <span aria-hidden="true">{action.glyph}</span>
            </button>
          ))}
        </div>
      </Study>

      <Study
        id="neon"
        eyebrow="layered text-shadow · opacity-only flicker"
        title="Neon sign"
        note="Flip the switch to power it back on. The glow and the light it spills on the wall are separate layers that only change opacity."
      >
        <div className="lab-neon">
          <div className="lab-neon__wall">
            <span className="lab-neon__spill" aria-hidden="true" />
            <p className="lab-neon__sign">
              <span className="lab-neon__tube">open late</span>
              <span className="lab-neon__glow" aria-hidden="true">
                open late
              </span>
            </p>
          </div>
          <label className="lab-neon__switch">
            <input type="checkbox" role="switch" defaultChecked />
            <span>Power</span>
          </label>
        </div>
      </Study>

      <Study
        id="pixel"
        eyebrow="96 cells · transition-delay per cell · :has(:checked)"
        title="Pixel dissolve"
        note="Swap the photo square by square, in a seeded random order or as a diagonal sweep. The delays are written once; CSS picks which set to use."
      >
        <div className="lab-pixel">
          <div
            className="lab-pixel__frame"
            style={{ '--cols': pixelGrid.cols, '--rows': pixelGrid.rows } as CSSProperties}
          >
            <img
              src="/lab-images/slider_model2.jpg"
              alt="Fashion portrait, swapping square by square to a second portrait"
              width="500"
              height="750"
              loading="lazy"
              decoding="async"
            />
            <div className="lab-pixel__cells" aria-hidden="true">
              {pixelCells.map((cell) => (
                <span
                  className="lab-pixel__cell"
                  key={cell.id}
                  style={
                    {
                      '--col': cell.col,
                      '--row': cell.row,
                      '--random': `${cell.random}ms`,
                      '--sweep': `${cell.sweep}ms`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>
          <div className="lab-pixel__controls">
            <label className="lab-css__check">
              <input type="checkbox" />
              <span>Show second photo</span>
            </label>
            <fieldset className="lab-css__segmented">
              <legend className="lab-sr-only">Dissolve order</legend>
              <label>
                <input type="radio" name="lab-pixel-order" value="random" defaultChecked />
                <span>Random</span>
              </label>
              <label>
                <input type="radio" name="lab-pixel-order" value="sweep" />
                <span>Sweep</span>
              </label>
            </fieldset>
          </div>
        </div>
      </Study>

      <Study
        id="anchor"
        eyebrow="popover · anchor-name · position-try-fallbacks"
        title="Anchored menus"
        note="Native popovers tied to their buttons with CSS anchor positioning. A menu without room flips to the other side: open the right one on a phone, or open one and scroll it near the top of the screen."
      >
        <div className="lab-anchor">
          {anchorMenus.map((menu) => {
            const popoverId = `lab-anchor-${menu.id}`
            const anchor = { '--anchor': `--lab-anchor-${menu.id}` } as CSSProperties
            return (
              <div className="lab-anchor__item" key={menu.id}>
                <button className="lab-anchor__trigger" type="button" popoverTarget={popoverId} style={anchor}>
                  {menu.label}
                  <span aria-hidden="true">▾</span>
                </button>
                <div className="lab-anchor__menu" id={popoverId} popover="auto" style={anchor}>
                  <p className="lab-anchor__label">{menu.label}</p>
                  {menu.items.map((item) => (
                    <button
                      className="lab-anchor__option"
                      type="button"
                      key={item}
                      popoverTarget={popoverId}
                      popoverTargetAction="hide"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Study>

      <Study
        id="border"
        eyebrow="conic-gradient · transform-only spin"
        title="Travelling border"
        note="A light runs round the edge and brightens on hover or focus. The gradient is painted once and rotated, so the browser never repaints it."
      >
        <div className="lab-border">
          <div className="lab-border__card">
            <p className="lab-border__kicker">Plan · Studio</p>
            <p className="lab-border__price">
              <span>£24</span> / month
            </p>
            <button className="lab-border__cta" type="button">
              Choose plan
            </button>
          </div>
        </div>
      </Study>

      <Study
        id="form"
        eyebrow=":user-invalid · field-sizing · datalist · :has()"
        title="Native form"
        note="Floating labels, suggestions, a message box that grows as you type, and errors that wait until you have left the field. No script involved."
      >
        <form className="lab-form" method="dialog" aria-label="Contact form example">
          <div className="lab-form__field">
            <input id="lab-form-name" name="name" type="text" placeholder=" " autoComplete="name" required aria-describedby="lab-form-name-hint" />
            <label htmlFor="lab-form-name">Name</label>
            <p className="lab-form__hint" id="lab-form-name-hint">
              Required.
            </p>
          </div>
          <div className="lab-form__field">
            <input
              id="lab-form-email"
              name="email"
              type="email"
              placeholder=" "
              autoComplete="email"
              required
              aria-describedby="lab-form-email-hint"
            />
            <label htmlFor="lab-form-email">Email</label>
            <p className="lab-form__hint" id="lab-form-email-hint">
              A full address, like name@studio.com.
            </p>
          </div>
          <div className="lab-form__field">
            <input id="lab-form-role" name="role" type="text" placeholder=" " list="lab-form-roles" aria-describedby="lab-form-role-hint" />
            <label htmlFor="lab-form-role">Role</label>
            <datalist id="lab-form-roles">
              {roleSuggestions.map((role) => (
                <option value={role} key={role} />
              ))}
            </datalist>
            <p className="lab-form__hint" id="lab-form-role-hint">Optional. Start typing for suggestions.</p>
          </div>
          <div className="lab-form__field">
            <textarea
              id="lab-form-message"
              name="message"
              placeholder=" "
              rows={2}
              minLength={20}
              required
              aria-describedby="lab-form-message-hint"
            />
            <label htmlFor="lab-form-message">Message</label>
            <p className="lab-form__hint" id="lab-form-message-hint">
              At least 20 characters.
            </p>
          </div>
          <div className="lab-form__footer">
            <p className="lab-form__status">
              <span className="lab-form__status-text lab-form__status-text--idle">Fill in the required fields.</span>
              <span className="lab-form__status-text lab-form__status-text--error">Check the fields marked in red.</span>
              <span className="lab-form__status-text lab-form__status-text--ready">Ready to send.</span>
            </p>
            <button className="lab-form__submit" type="submit">
              Send
            </button>
          </div>
        </form>
      </Study>
    </div>
  )
}

export default LabCssStudies
