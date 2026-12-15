'use client'

import { useEffect } from 'react'

export default function ServiceAnchors() {
  useEffect(() => {
    function reveal() {
      const target = document.getElementById(window.location.hash.slice(1))
      const panel = target?.closest('details.service-entry')
      if (!target || !(panel instanceof HTMLDetailsElement)) return
      panel.open = true
      target.scrollIntoView({ block: 'start' })
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    return () => window.removeEventListener('hashchange', reveal)
  }, [])
  return null
}
