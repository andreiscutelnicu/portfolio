import type { AuditResult } from '../lib/audit-types'
import { AccessibilityPanel } from './accessibility-panel'
import { ScoreOverview } from './score-overview'
import { VitalsGrid } from './vitals-grid'

export function AuditDashboard({ result }: { result: AuditResult }) {
  return (
    <section className="audit-dashboard" aria-label="Audit results">
      <style>{`
        .audit-dashboard {
          width: min(100% - 2 * var(--gutter), var(--measure));
          margin: 0 auto;
          padding: clamp(2rem, 6vw, 5rem) 0;
          color: var(--text);
        }
        .audit-score-overview,
        .audit-vitals {
          display: grid;
          gap: clamp(1.5rem, 4vw, 2.75rem);
        }
        .audit-vitals { margin-top: clamp(3rem, 8vw, 6rem); }
        .audit-section-heading { max-width: 39rem; }
        .audit-section-heading--compact { max-width: 32rem; }
        .audit-section-kicker,
        .audit-eyebrow,
        .audit-status {
          font: 700 0.68rem/1.2 var(--mono);
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .audit-section-kicker {
          display: block;
          margin-bottom: 0.8rem;
          color: var(--accent);
        }
        .audit-section-heading h2 { max-width: 19ch; }
        .audit-section-heading p {
          max-width: 42ch;
          margin-top: 0.85rem;
          color: var(--text);
        }
        .audit-score-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1px;
          background: var(--line);
          border: 1px solid var(--line);
        }
        .audit-score-card,
        .audit-vital-card {
          background: color-mix(in srgb, var(--surface) 94%, transparent);
          border: 1px solid color-mix(in srgb, var(--line) 22%, transparent);
        }
        .audit-score-card {
          min-height: 14rem;
          padding: clamp(1.25rem, 4vw, 2rem);
        }
        .audit-score-card__heading,
        .audit-vital-card__topline {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }
        .audit-eyebrow { color: var(--text-h); }
        .audit-status {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text);
          letter-spacing: 0.06em;
          text-align: right;
        }
        .audit-status__dot {
          width: 0.45rem;
          height: 0.45rem;
          flex: 0 0 auto;
          border-radius: 50%;
          background: currentColor;
        }
        .audit-status--good { color: #4b9d61; }
        .audit-status--needs-improvement { color: #b98a16; }
        .audit-status--poor { color: #c35448; }
        .audit-status--unknown { color: var(--text); }
        .audit-score-card__value {
          display: block;
          margin-top: 2rem;
          color: var(--text-h);
          font: 800 clamp(3.2rem, 8vw, 5.5rem)/0.9 var(--display);
          letter-spacing: -0.04em;
        }
        .audit-score-card__out-of {
          margin-left: 0.35rem;
          color: var(--text);
          font: 700 1rem/1 var(--mono);
          letter-spacing: 0;
        }
        .audit-score-card__description {
          max-width: 34ch;
          margin-top: 1.25rem;
          font-size: 0.9rem;
        }
        .audit-vitals-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.7rem;
        }
        .audit-vital-card {
          min-height: 10.5rem;
          padding: 1.15rem;
        }
        .audit-vital-card__name {
          color: var(--text-h);
          font: 700 0.78rem/1.25 var(--mono);
          letter-spacing: 0.04em;
        }
        .audit-vital-card .audit-status { font-size: 0.6rem; }
        .audit-vital-card__value {
          display: block;
          margin-top: 2rem;
          color: var(--text-h);
          font: 800 clamp(1.65rem, 3vw, 2.35rem)/1 var(--display);
          letter-spacing: -0.02em;
        }
        .audit-vital-card p {
          margin-top: 0.75rem;
          font-size: 0.78rem;
          line-height: 1.45;
        }
        @media (max-width: 42rem) {
          .audit-score-grid { grid-template-columns: 1fr; }
          .audit-vitals-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .audit-vital-card__topline { display: block; }
          .audit-vital-card .audit-status {
            margin-top: 0.75rem;
            text-align: left;
          }
        }
        @media (max-width: 23rem) {
          .audit-vitals-grid { grid-template-columns: 1fr; }
        }
        @media (prefers-reduced-motion: reduce) {
          .audit-score-card,
          .audit-vital-card { transition: none; }
        }
        .audit-accessibility {
          display: grid;
          gap: clamp(1.5rem, 4vw, 2.75rem);
          margin-top: clamp(3rem, 8vw, 6rem);
        }
        .audit-accessibility__summary {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(12rem, 0.75fr);
          gap: 0.7rem;
        }
        .audit-accessibility__summary .audit-score-card { min-height: 11rem; }
        .audit-accessibility__count {
          display: flex;
          min-height: 11rem;
          flex-direction: column;
          justify-content: center;
          padding: clamp(1.25rem, 4vw, 2rem);
          background: color-mix(in srgb, var(--surface) 94%, transparent);
          border: 1px solid color-mix(in srgb, var(--line) 22%, transparent);
        }
        .audit-accessibility__count strong {
          margin-top: 0.8rem;
          color: var(--text-h);
          font: 800 clamp(2.8rem, 7vw, 4.5rem)/0.9 var(--display);
        }
        .audit-accessibility__count > span:last-child {
          margin-top: 0.55rem;
          font-size: 0.85rem;
        }
        .audit-accessibility__empty,
        .audit-accessibility__violations {
          border-top: 1px solid var(--line);
        }
        .audit-accessibility__empty {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.5rem 0;
        }
        .audit-accessibility__empty-mark {
          display: grid;
          width: 2rem;
          height: 2rem;
          flex: 0 0 auto;
          place-items: center;
          color: var(--on-accent);
          background: var(--accent);
          font-weight: 800;
        }
        .audit-accessibility__empty h3,
        .audit-accessibility__list-heading h3 { font-size: 1rem; }
        .audit-accessibility__empty p { margin-top: 0.35rem; font-size: 0.85rem; }
        .audit-accessibility__list-heading {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.25rem 0 0.8rem;
        }
        .audit-accessibility__list-heading > span {
          color: var(--text);
          font: 700 0.68rem/1 var(--mono);
          text-transform: uppercase;
        }
        .audit-accessibility__list { display: grid; gap: 0.6rem; }
        .audit-violation {
          background: color-mix(in srgb, var(--surface) 94%, transparent);
          border: 1px solid color-mix(in srgb, var(--line) 22%, transparent);
        }
        .audit-violation__toggle {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 1.15rem;
          color: var(--text-h);
          background: transparent;
          border: 0;
          font: inherit;
          text-align: left;
          cursor: pointer;
        }
        .audit-violation__toggle:hover { background: color-mix(in srgb, var(--accent) 8%, transparent); }
        .audit-violation__toggle-copy { display: grid; gap: 0.45rem; }
        .audit-violation__title { font-weight: 700; }
        .audit-violation__impact {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text);
          font: 700 0.65rem/1 var(--mono);
          text-transform: uppercase;
        }
        .audit-violation--critical .audit-violation__impact,
        .audit-violation--serious .audit-violation__impact { color: #c35448; }
        .audit-violation--moderate .audit-violation__impact { color: #b98a16; }
        .audit-violation__chevron { color: var(--accent); font: 700 1.25rem/1 var(--mono); }
        .audit-violation__details {
          padding: 0 1.15rem 1.15rem;
          border-top: 1px solid color-mix(in srgb, var(--line) 22%, transparent);
        }
        .audit-violation__details > p { margin-top: 1rem; max-width: 70ch; font-size: 0.9rem; }
        .audit-violation__metadata {
          display: grid;
          gap: 0.7rem;
          margin: 1rem 0;
        }
        .audit-violation__metadata div { display: grid; gap: 0.2rem; }
        .audit-violation__metadata dt {
          color: var(--text);
          font: 700 0.62rem/1 var(--mono);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .audit-violation__metadata dd { margin: 0; font-size: 0.85rem; }
        .audit-violation__details a { font: 700 0.75rem/1.4 var(--mono); }
        @media (max-width: 42rem) {
          .audit-accessibility__summary { grid-template-columns: 1fr; }
        }
      `}</style>
      <ScoreOverview result={result} />
      <VitalsGrid vitals={result.vitals} />
      <AccessibilityPanel accessibility={result.accessibility} />
    </section>
  )
}