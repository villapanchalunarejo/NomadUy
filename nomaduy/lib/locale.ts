import {internationalAliases,internationalPaths} from './international/paths'
import {isEditorialLanguage,frenchAccountLocaleEnabled} from './languages'
const DEFAULT_LOCALE = 'es'
const siteHosts = new Set(['nomad.com.uy', 'www.nomad.com.uy', 'nomad-uy.vercel.app'])

/** Localize internal pages without changing external links, downloads or page anchors. */
export function localizeHref(href: string, locale: string): string {
  let path = href
  if (/^https?:\/\//i.test(href)) {
    const url = new URL(href)
    if (!siteHosts.has(url.hostname)) return href
    path = url.pathname + url.search + url.hash
  }
  if (!path.startsWith('/') || path.startsWith('//')) return href
  if (/^\/(api|studio|_next)(\/|$)/.test(path) || /\.[a-z0-9]+(?:[?#]|$)/i.test(path)) return href
  const stripped = path.replace(/^\/(es|en|pt|de|zh|ru|uk|sr|fr)(?=\/|[?#]|$)/, '') || '/'
  const page = (stripped.startsWith('/') ? stripped : '/' + stripped).replace(/^\/ayuda-personalizada(?=[/?#]|$)/, '/servicios')
  if (isEditorialLanguage(locale)) {
    const pathname = page.split(/[?#]/)[0]
    const target = internationalAliases[pathname] ?? pathname
    if(locale==='fr'&&!frenchAccountLocaleEnabled&&['/cuenta','/registro','/mi-uruguay'].includes(target))return '/en'+page
    if (!internationalPaths.includes(target) && !['/cuenta','/registro','/mi-uruguay'].includes(target)) return '/en' + (page === '/' ? '' : page)
    return `/${locale}${target === '/' ? '' : target}` + page.slice(pathname.length)
  }
  if(page.split(/[?#]/)[0]==='/vivir-en-uruguay/desde-rusia-y-bielorrusia')return localizeHref('/llegada',locale)
  return locale === DEFAULT_LOCALE ? page : `/${locale}${page === '/' ? '' : page}`
}
