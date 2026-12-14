import { Fragment, useEffect, useState } from 'react'
import { clientGroups } from '../content.ts'
import ClientGroupCard from './ClientGroupCard.tsx'
import ClientPanel from './ClientPanel.tsx'
import { revealAt } from './layout.ts'

export default function ClientWork() {
  const [openId, setOpenId] = useState(() => {
    const hash = window.location.hash.slice(1)
    return clientGroups.some((group) => group.id === hash) ? hash : null
  })

  const setOpen = (id: string | null) => {
    setOpenId(id)
    const { pathname, search } = window.location
    window.history.replaceState(null, '', id ? `#${id}` : `${pathname}${search}`)
  }

  const close = (id: string) => {
    setOpen(null)
    document.getElementById(`client-toggle-${id}`)?.focus()
  }

  useEffect(() => {
    if (!openId) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenId(null)
      const { pathname, search } = window.location
      window.history.replaceState(null, '', `${pathname}${search}`)
      document.getElementById(`client-toggle-${openId}`)?.focus()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [openId])

  return (
    <ul className="projects projects--groups">
      {clientGroups.map((group, index) => (
        <Fragment key={group.id}>
          <li data-reveal="card" style={revealAt(index % 3)}>
            <ClientGroupCard
              group={group}
              index={index}
              open={openId === group.id}
              onToggle={() => setOpen(openId === group.id ? null : group.id)}
            />
          </li>
          {openId === group.id && (
            <li className="client-panel-slot">
              <ClientPanel group={group} onClose={() => close(group.id)} />
            </li>
          )}
        </Fragment>
      ))}
    </ul>
  )
}
