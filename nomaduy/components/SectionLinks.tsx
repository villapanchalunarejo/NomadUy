'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function SectionLinks() {
  const pathname = usePathname()
  useEffect(() => {
    let frame = 0
    // Native fragment navigation can open every ancestor of a nested link target.
    // Keep the destination in view without selecting a topic for the reader.
    function collapse() {
      document.querySelectorAll<HTMLDetailsElement>('details[open]').forEach((panel) => {
        if (!panel.hasAttribute('data-default-open')) panel.open = false
      })
    }
    function position() {
      const hash = location.hash.slice(1)
      if (!hash) return
      const moves: Record<string, string> = {
        creadores: 'vivir#creadores',
        delivery: 'vivir#delivery',
        coworks: 'trabajo#coworks',
        emprender: 'emprender',
        sectores: 'emprender#sectores',
        'zonas-francas': 'emprender#zonas-francas',
        'live-in-uruguay': 'recursos#uruguay-xxi',
      }
      const page = location.pathname.replace(/\/$/, '').split('/').pop()
      const next =
        page === 'recursos' && Object.hasOwn(moves, hash)
          ? moves[hash]
          : page === 'comunidad' && hash === 'cursos-y-talleres'
            ? 'estudiar#cursos-y-talleres'
            : page === 'servicios' && ['electricos', 'calculadora-auto'].includes(hash)
              ? 'vivir-en-uruguay/autos-y-electricos#' + hash
              : null
      if (next) {
        const [route, anchor] = next.split('#')
        location.replace(
          location.pathname.replace(/[^/]+\/?$/, route) + location.search + (anchor ? '#' + anchor : ''),
        )
        return
      }
      const target = document.getElementById(hash)
      if (!target) return
      {
        for (let node: HTMLElement | null = target; node; node = node.parentElement) {
          if (node instanceof HTMLDetailsElement) node.open = true
        }
      }
      let visible: HTMLElement = target
      for (let node: HTMLElement | null = target; node; node = node.parentElement) {
        if (node instanceof HTMLDetailsElement && !node.open) visible = node
      }
      visible.scrollIntoView({ block: 'start' })
    }
    function schedule() {
      collapse()

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(position)
    }
    function sameLink(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a')?.href === location.href) schedule()
    }
    function restore(event: PageTransitionEvent) {
      if (event.persisted) schedule()
    }
    schedule()
    window.addEventListener('pageshow', restore)
    window.addEventListener('hashchange', schedule)
    document.addEventListener('click', sameLink)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pageshow', restore)
      window.removeEventListener('hashchange', schedule)
      document.removeEventListener('click', sameLink)
    }
  }, [pathname])
  return null
}
