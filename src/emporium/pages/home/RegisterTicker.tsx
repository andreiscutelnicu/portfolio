import { placements } from './homeContent.ts'

function PlacementList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="home-ticker__list" aria-hidden={hidden || undefined}>
      {placements.map((placement) => (
        <li key={placement.lot}>
          <span className="home-ticker__lot">Lot {placement.lot}</span>
          <span className="home-ticker__name">{placement.name}</span>
          <span className="home-ticker__note">{placement.note}</span>
        </li>
      ))}
    </ul>
  )
}

function RegisterTicker() {
  return (
    <section className="home-ticker" aria-label="Recent entries in the register">
      <div className="home-ticker__track">
        <PlacementList />
        <PlacementList hidden />
      </div>
    </section>
  )
}

export default RegisterTicker
