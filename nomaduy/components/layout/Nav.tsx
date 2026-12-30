'use client'
import MenuContent from './MenuContent'
import {structureText} from '@/lib/site-structure'
import {isEditorialLanguage} from '@/lib/languages'

import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { localizeHref } from '@/lib/locale'
import {internationalPath} from '@/lib/international/paths'
import { routing } from '@/i18n/routing'
import HeaderSearch from './HeaderSearch'



function buildLocalePath(fullPath: string, targetLocale: string): string {
  const stripped = fullPath.replace(/^\/(es|en|pt|de|zh|ru|uk|sr|fr)(\/|$)/, '/') || '/'
  if (isEditorialLanguage(targetLocale)) {
    const destination = internationalPath(stripped)
    return `/${targetLocale}${destination === '/' ? '' : destination}`
  }
  if (targetLocale === routing.defaultLocale) return `/es${stripped === '/' ? '' : stripped}`
  return `/${targetLocale}${stripped === '/' ? '' : stripped}`
}

function LocaleSwitcher() {
  const locale = useLocale()
  const pathname = usePathname()

  return (
    <div className="locale-switcher" aria-label={locale === 'en' ? 'Language' : 'Idioma'}>
      {routing.locales.map((l) => (
        <a
          key={l}
          href={buildLocalePath(pathname, l)}
          onClick={(event) => {
            event.currentTarget.href =
              buildLocalePath(pathname, l) + window.location.search + window.location.hash
          }}
          className={`locale-btn${l === locale ? ' active' : ''}`}
          aria-label={l === 'zh' ? '中文' : l.toUpperCase()}
        >
          {l === 'zh' ? '中文' : l.toUpperCase()}
        </a>
      ))}
    </div>
  )
}

function NavSearch() {
  const locale = useLocale()
  return <HeaderSearch locale={locale}/>
}

export default function Nav() {
  const pathname = usePathname()
  return <Navigation key={pathname} pathname={pathname} />
}

function Navigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const locale = useLocale()
  const t = useTranslations('nav')

  const menuButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const menuPanel = useRef<HTMLDivElement>(null)
  const current = (url: string) => {
    const path = localizeHref(pathname, 'es').replace(/\/$/, '')
    if (path === url) return 'page' as const
    if (path.startsWith(url + '/') || (url === '/guias' && path.startsWith('/vivir-en-uruguay/')))
      return 'location' as const
  }
  useEffect(() => {
    if (!open) return
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if(event.key==='Tab'){
        const controls=menuPanel.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled])')
        const first=controls?.[0],last=controls?.[controls.length-1]
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}
      }
    }
    document.addEventListener('keydown', escape)
    const trigger = menuButton.current
    return () => {
      document.body.style.overflow = old
      document.removeEventListener('keydown', escape)
      trigger?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      <nav className="site-nav editorial-nav">
        <div className="nav-brand-group">
          <button data-button-kind="icon"
            ref={menuButton}
            className="nav-hamburger"
            onClick={() => setOpen(!open)}
            aria-label={open ? t('close_menu') : t('open_menu')}
            aria-expanded={open}
            aria-controls="nomad-menu"
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><span className="menu-button-label">{structureText('menu',locale)}</span>
          </button>
        <a href={localizeHref('/', locale)} className="nav-logo">
          Nomad<span>UY</span>
        </a>
        </div>

        <div className="nav-quick-access">
          <NavSearch />
        </div>

        <div className="nav-right">
          <a className="nav-member-link" aria-current={current('/mi-uruguay')} href={localizeHref('/mi-uruguay', locale)}>{t('mi_uruguay')}</a>
          <LocaleSwitcher />

        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="nav-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              ref={menuPanel}
              id="nomad-menu"
              role="dialog"
              aria-modal="true"
              aria-label={structureText('menu',locale)}
              className="nav-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            >
              <button data-button-kind="icon"
                className="nav-close"
                ref={closeButton}
                aria-label={t('close_menu')}
                onClick={() => setOpen(false)}
              >
                ×
              </button>
              <div className="nav-drawer-links" onClick={event=>{if((event.target as HTMLElement).closest('a'))setOpen(false)}}><MenuContent locale={locale} path={pathname}/></div>

              <div className="nav-drawer-locale">
                <LocaleSwitcher />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
