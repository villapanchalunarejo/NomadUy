import UruguayXXI from '@/components/UruguayXXI'
import { localizeHref } from '@/lib/locale'
import { regionalPlaces } from '@/lib/regional-places'
import { arrivalLocale } from '@/lib/arrival-links'
import { regionalReferences } from '@/lib/regional-references'
import { pageSeo } from '@/lib/seo'
import { Suspense } from 'react'
import { setRequestLocale } from 'next-intl/server'
import { DiscoveryLinks, TravelContent } from '@/components/sections/discover/Content'
import Nav from '@/components/layout/Nav'
import ConocerHero from '@/components/sections/conocer-uruguay/ConocerHero'
import RoutesSection from '@/components/sections/conocer-uruguay/RoutesSection'
import PdfBanner from '@/components/sections/home/PdfBanner'
import Footer from '@/components/layout/Footer'
import { sanityFetch, rutasQuery } from '@/lib/sanity'
import type { Ruta } from '@/types'
import { regionalRoutes, villaPanchaRoute } from '@/lib/regional-routes'

const searchCopy = {
  "es": [
    "Qué hacer y dónde pasear en Uruguay",
    "Itinerarios y escapadas en Uruguay: vino, quesos, senderos, áreas protegidas, playas, náutica y fronteras."
  ],
  "en": [
    "Things to do and places to visit in Uruguay",
    "Uruguay itineraries for wine, cheese, hiking, protected areas, beaches, boating and border towns."
  ],
  "pt": [
    "O que fazer e visitar no Uruguai",
    "Roteiros pelo Uruguai de vinhos, queijos, trilhas, áreas protegidas, praias, náutica e fronteiras."
  ]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [title, description] = searchCopy[locale === 'en' || locale === 'pt' ? locale : 'es']
  return pageSeo('/conocer-uruguay', locale, title, description)
}

export default async function ConocerUruguayPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const highlights = ['san-javier', 'sierras-de-rocha', 'san-gregorio-de-polanco', 'aigua', 'mal-abrigo']
  const places = regionalPlaces(locale).filter(place => highlights.includes(place.slug.current))
  const heading = {
    es: 'Cinco escapadas al interior de Uruguay',
    en: 'Five trips into Uruguay’s countryside',
    pt: 'Cinco passeios pelo interior do Uruguai',
  }[arrivalLocale(locale)]

  let routes: Ruta[] = []
  try {
    routes = await sanityFetch<Ruta[]>(rutasQuery, { locale })
  } catch {
    // The regional routes remain available while Sanity is unreachable.
  }

  const existingSlugs = new Set(routes.map(route => route.slug?.current))
  const villaPancha = villaPanchaRoute(locale)
  const featuredRoute = routes.find(route => route.slug?.current === villaPancha.slug.current) ?? villaPancha
  routes = [
    featuredRoute,
    ...routes.filter(route => route.slug?.current !== villaPancha.slug.current),
    ...regionalRoutes(locale).filter(route => !existingSlugs.has(route.slug.current)),
  ]

  routes = routes.map(route => /lavalleja/i.test(route.title) ? { ...route, doLinks: [...(route.doLinks ?? []).filter(link => link.url !== 'https://tito.gextuy.com'), { _key: 'tito-lavalleja', label: { es: 'Conocé más sobre Lavalleja con Tito', en: 'Discover more about Lavalleja with Tito', pt: 'Conheça mais sobre Lavalleja com Tito' }[locale] ?? 'Tito — Lavalleja', url: 'https://tito.gextuy.com' }] } : route)

  routes = routes.map(route => {
    const extra = regionalReferences([route.title, route.slug.current, ...(route.stops ?? [])].join(' '), locale)
    return { ...route, doLinks: [...(route.doLinks ?? []).filter(link => !extra.some(item => item.url === link.url)), ...extra.map((link, index) => ({ ...link, _key: 'regional-reference-' + index }))] }
  })

  return (
    <>
      <Nav />
      <ConocerHero />
      <DiscoveryLinks items={[["cafes","Cafés"],["sin-auto","Escapadas sin auto"],["apps-turismo","Apps y experiencias"],["agenda-interior","Agenda del interior"]]} />
      <section className="main-wrap arrival-wrap">
        <div className="arrival-card">
          <h2>{heading}</h2>
          <ul>
            {places.map(place => (
              <li key={place._id}>
                <a href={localizeHref('/vivir/lugares/' + place.slug.current, locale)}>{place.title} →</a>
                {' '}{place.tagline}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Suspense fallback={null}>
        <RoutesSection routes={routes} />
      </Suspense>
      <TravelContent locale={locale} />
      <UruguayXXI locale={locale} topics={["departments", "culture", "life"]} />
      <PdfBanner />
      <Footer />
    </>
  )
}
