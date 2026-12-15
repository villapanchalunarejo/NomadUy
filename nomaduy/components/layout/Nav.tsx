'use client'

import { linkTarget } from '@/lib/link-target'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { localizeHref } from '@/lib/locale'
import { routing } from '@/i18n/routing'

const linkHrefs = [
  { href: '/mi-uruguay', key: 'mi_uruguay' },
  { href: '/llegada', key: 'llegar' },
  { href: '/vivir', key: 'vivir' },
  { href: '/estudiar', key: 'estudiar' },
  { href: '/trabajo', key: 'trabajo' },
  { href: '/recursos#emprender', key: 'emprender' },
  { href: '/conocer-uruguay', key: 'conocer' },
  { href: '/comunidad', key: 'comunidad' },
  { href: '/servicios', key: 'servicios' },
  { href: '/corporaciones', key: 'corporaciones' },
] as const

function buildLocalePath(fullPath: string, targetLocale: string): string {
  const stripped = fullPath.replace(/^\/(es|en|pt)(\/|$)/, '/') || '/'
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
          className={`locale-btn${l === locale ? ' active' : ''}`}
          aria-label={l.toUpperCase()}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  )
}

function NavSearch() {
  const locale = useLocale()
  const t = useTranslations('nav')
  return (
    <form className="nav-search" role="search" action={localizeHref('/mi-uruguay', locale)} aria-label={t('search')}>
      <input type="search" name="q" placeholder={t('search')} aria-label={t('search')} maxLength={250} />
      <button type="submit" aria-label={t('search')}>→</button>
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

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <nav className="site-nav">
        <a href={localizeHref('/', locale)} className="nav-logo">
          Nomad<span>UY</span>
        </a>

        <ul className="nav-links">
          {linkHrefs.map(l => (
            <li key={l.href} className={l.key === 'mi_uruguay' ? 'nav-my-uruguay' : undefined}>
              <a href={localizeHref(l.href, locale)}>{t(l.key)}</a>
              {l.key === 'mi_uruguay' && <NavSearch />}
            </li>
          ))}
          <li><a href="https://asados.nomad.com.uy" {...linkTarget("https://asados.nomad.com.uy")}>Asados Random</a></li>
          <li><a href={localizeHref('/guias', locale)} className="nav-cta">{t('guias')}</a></li>
        </ul>

        <div className="nav-right">
          <a className="nav-help" href={localizeHref('/ayuda', locale)} aria-current={pathname === localizeHref('/ayuda', locale) ? 'page' : undefined}>{t('need_help')}</a>
          <LocaleSwitcher />
          <button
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
              <div className="nav-drawer-links">
                {linkHrefs.map(l => (
                  <div key={l.href} className={l.key === 'mi_uruguay' ? 'nav-my-uruguay' : undefined}>
                    <a href={localizeHref(l.href, locale)} className="nav-drawer-link" onClick={() => setOpen(false)}>
                      {t(l.key)}
                    </a>
                    {l.key === 'mi_uruguay' && <NavSearch />}
                  </div>
                ))}
                <a
                  href="https://asados.nomad.com.uy" {...linkTarget("https://asados.nomad.com.uy")}
                  className="nav-drawer-link"
                  onClick={() => setOpen(false)}
                >
                  Asados Random
                </a>
              </div>
              <a href={localizeHref('/guias', locale)} className="nav-drawer-cta">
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
