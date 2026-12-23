import {stayGuide,stayReviewed} from '@/lib/stay-guides'
import {isEditorialLanguage} from '@/lib/languages'
import {internationalPaths} from '@/lib/international/paths'
import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { editorialReviewed } from '@/lib/nomad-identity'
import { guideSlugQuery, sanityFetch } from '@/lib/sanity'
import { allPlaces } from '@/lib/regional-places'
import { languageUrls, publicPaths, siteUrl } from '@/lib/seo'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const guides = await sanityFetch<{ slug: string }[]>(guideSlugQuery)
  const places = await allPlaces('es')
  const paths = new Set([...publicPaths, ...internationalPaths, ...places.map(place => '/vivir/lugares/' + place.slug.current), ...guides.map(({ slug }) => '/guias/' + slug)])
  return [...paths].filter(path => path !== '/mi-uruguay').flatMap(path => routing.locales.filter(locale => (!isEditorialLanguage(locale) || internationalPaths.includes(path)) && (path !== '/vivir-en-uruguay/desde-rusia-y-bielorrusia' || isEditorialLanguage(locale))).map(locale => ({
    url: siteUrl(path, locale),
    ...(path === '/sobre-nomad' || path.startsWith('/uruguay/') ? { lastModified: stayGuide(path.split('/').pop()!)?stayReviewed:editorialReviewed } : {}),
    alternates: { languages: languageUrls(path) },
  })))
}
