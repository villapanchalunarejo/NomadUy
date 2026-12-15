'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function SectionLinks() {
  const pathname = usePathname()
  useEffect(() => {
    let frame = 0
    function reveal() {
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
      const panel = target.querySelector(':scope > details.topic-fold')
      let changed = false
      function expand(node: Element | null) {
        if (node instanceof HTMLDetailsElement && !node.open) {
          node.open = true
          changed = true
        }
      }
      expand(panel)
      for (let el: Element | null = target; el; el = el.parentElement) expand(el)
      if (changed || panel) target.scrollIntoView({ block: 'start' })
    }
    function schedule() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(reveal)
    }
    function sameLink(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a')?.href === location.href) schedule()
    }
    schedule()
    window.addEventListener('hashchange', schedule)
    document.addEventListener('click', sameLink)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', schedule)
      document.removeEventListener('click', sameLink)
    }
  }, [pathname])
  return null
}
