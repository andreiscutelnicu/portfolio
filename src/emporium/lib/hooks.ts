import { useEffect, useRef, type RefObject } from 'react'
import { useLocation } from 'react-router'
import { metaFor } from '../../routeMeta.ts'
import { STORE_NAME } from '../app/config.ts'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${STORE_NAME}` : metaFor('/emporium').title
  }, [title])
}

export function useFocusOnNavigate(target: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    const main = target.current
    if (!main || main.contains(document.activeElement)) return
    main.focus({ preventScroll: true })
  }, [pathname, target])
}
