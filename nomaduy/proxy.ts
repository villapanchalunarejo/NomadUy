import {isEditorialLanguage,siteLanguages,frenchAccountLocaleEnabled} from './lib/languages'
import {preferredLanguage} from './lib/language-preference'
import {internationalPath} from './lib/international/paths'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const prefixedLocales = siteLanguages.filter(locale=>locale!=='es')
const defaultLocale = 'es'
const preferenceCookie = 'NEXT_LOCALE'

function remember(response: NextResponse, locale: string, request: NextRequest) {
  if (request.cookies.get(preferenceCookie)?.value !== locale) {
    response.cookies.set(preferenceCookie, locale, {
      path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', httpOnly: true,
      secure: request.nextUrl.protocol === 'https:',
    })
  }
  return response
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/tickets' || pathname.startsWith('/tickets/')) return NextResponse.next()
  // Asados is an independent application mounted here, not a translated guide.
  if(pathname==='/asados'||pathname.startsWith('/asados/'))return NextResponse.next()

  // The explicit Spanish selector clears a previous English/Portuguese preference.
  if (pathname === '/es' || pathname.startsWith('/es/')) {
    const canonical = request.nextUrl.clone()
    canonical.pathname = pathname.slice(3) || '/'
    const response = remember(NextResponse.redirect(canonical, 307), defaultLocale, request)
    response.headers.set('Cache-Control', 'private, no-store')
    return response
  }

  const localeInPath = prefixedLocales.find(
    loc => pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)
  )
  if (localeInPath) {
    if (isEditorialLanguage(localeInPath) && pathname === `/${localeInPath}/mi-uruguay`) {
      const destination = request.nextUrl.clone()
      destination.pathname = '/es/mi-uruguay'
      destination.searchParams.set('portalLocale', localeInPath==='fr'&&!frenchAccountLocaleEnabled?'en':localeInPath)
      const response = remember(NextResponse.rewrite(destination), localeInPath, request)
      response.headers.set('Cache-Control', 'private, no-store')
      return response
    }
    return remember(NextResponse.next(), localeInPath, request)
  }

  // Legacy and content-managed links without a prefix retain the visitor’s choice.
  const cookie = request.cookies.get(preferenceCookie)?.value
  const bot = /bot|crawler|spider|slurp/i.test(request.headers.get('user-agent') ?? '')
  const preferred = preferredLanguage(bot ? null : request.headers.get('accept-language'), cookie)
  if (preferred && preferred!=='es' && prefixedLocales.includes(preferred)) {
    const destination = request.nextUrl.clone()
    const target = isEditorialLanguage(preferred) ? internationalPath(pathname) : pathname
    destination.pathname = `/${preferred}${target === '/' ? '' : target}`
    const response = remember(NextResponse.redirect(destination, 307), preferred, request)
    response.headers.set('Vary', 'Accept-Language, Cookie')
    response.headers.set('Cache-Control', 'private, no-store')
    return response
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!api|studio|_next|_vercel|.*\\..*).*)'],
}
