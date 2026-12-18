'use client'
import {isEditorialLanguage} from '@/lib/languages'

import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { localizeHref } from '@/lib/locale'
import {internationalPath} from '@/lib/international/paths'
import { routing } from '@/i18n/routing'

const linkHrefs = [
  { href: '/mi-uruguay', key: 'mi_uruguay' },
  { href: '/llegada', key: 'llegar' },
  { href: '/vivir', key: 'vivir' },
  { href: '/estudiar', key: 'estudiar' },
  { href: '/trabajo', key: 'trabajo' },
  { href: '/emprender', key: 'emprender' },
  { href: '/conocer-uruguay', key: 'conocer' },
  { href: '/comunidad', key: 'comunidad' },
  { href: '/servicios', key: 'servicios' },
  { href: '/corporaciones', key: 'corporaciones' },
] as const

function buildLocalePath(fullPath: string, targetLocale: string): string {
  const stripped = fullPath.replace(/^\/(es|en|pt|de|zh|ru|uk|sr)(\/|$)/, '/') || '/'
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
  const t = useTranslations('nav')
  return (
    <form
      className="nav-search"
      role="search"
      action={localizeHref('/mi-uruguay', locale)}
      aria-label={t('search')}
    >
      <input type="search" name="q" placeholder={t('search')} aria-label={t('search')} maxLength={250} />
      <button data-button-kind="icon" type="submit" aria-label={t('search')}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></button>
    </form>
  )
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
        <a href={localizeHref('/', locale)} className="nav-logo">
          Nomad<span>UY</span>
        </a>

        <ul className="nav-links">
          {linkHrefs.filter(l=>['mi_uruguay','llegar','vivir','conocer','comunidad','servicios'].includes(l.key)).map((l) => (
            <li key={l.href} className={l.key === 'mi_uruguay' ? 'nav-my-uruguay' : undefined}>
              <a aria-current={current(l.href)} href={localizeHref(l.href, locale)}>
                {t(l.key)}
              </a>
              {l.key === 'mi_uruguay' && <NavSearch />}
            </li>
          ))}
          <li>
            <a data-button-kind="primary" aria-current={current('/guias')} href={localizeHref('/guias', locale)} className="nav-cta">
              {t('guias')}
            </a>
          </li>
        </ul>

        <div className="nav-right">
          <a
            className="nav-help"
            href={localizeHref('/ayuda', locale)}
            aria-current={pathname === localizeHref('/ayuda', locale) ? 'page' : undefined}
          >
            {t('need_help')}
          </a>
          <LocaleSwitcher />
          <button data-button-kind="icon"
            ref={menuButton}
            className="nav-hamburger"
            onClick={() => setOpen(!open)}
            aria-label={open ? t('close_menu') : t('open_menu')}
            aria-expanded={open}
          >
            <span className={`hbar${open ? ' open' : ''}`} />
            <span className={`hbar${open ? ' open' : ''}`} />
            <span className={`hbar${open ? ' open' : ''}`} />
          </button>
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
              className="nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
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
              <div className="nav-drawer-links">
                {linkHrefs.map((l) => (
                  <div key={l.href} className={l.key === 'mi_uruguay' ? 'nav-my-uruguay' : undefined}>
                    <a
                      aria-current={current(l.href)}
                      href={localizeHref(l.href, locale)}
                      className="nav-drawer-link"
                      onClick={() => setOpen(false)}
                    >
                      {t(l.key)}
                    </a>
                    {l.key === 'mi_uruguay' && <NavSearch />}
                  </div>
                ))}
              </div>
              <a data-button-kind="primary"
                aria-current={current('/guias')}
                href={localizeHref('/guias', locale)}
                className="nav-drawer-cta"
              >
                {t('guias')}
              </a>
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
