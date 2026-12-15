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
      if (hash === 'creadores' && /\/recursos\/?$/.test(location.pathname)) {
        location.replace(location.pathname.replace(/recursos\/?$/, 'vivir') + location.search + '#creadores')
        return
      }
      if (hash === 'cursos-y-talleres' && /\/comunidad\/?$/.test(location.pathname)) {
        location.replace(location.pathname.replace(/comunidad\/?$/, 'estudiar') + location.search + location.hash)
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
