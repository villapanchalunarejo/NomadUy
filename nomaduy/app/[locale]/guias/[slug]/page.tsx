import MoveQuestions from '@/components/MoveQuestions'
import GuideDoodle from '@/components/illustrations/GuideDoodle'
import FlavorGuide from '@/components/FlavorGuide'
import { flavors, flavorLabels } from '@/lib/flavors'
import SettlingGuide from '@/components/SettlingGuide'
import { healthSummary, rentTitle, rentSummary, healthTitle } from '@/lib/settling'
function customGuide(slug: string, locale: string) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const f = flavors.find((f) => f.slug === slug)
  if (f) return { title: f.title[i], summary: f.summary[i] }
  return slug === 'salud-mutualistas'
    ? {
        title: healthTitle[i] + ' · ASSE, Fonasa ' + ['y mutualistas', 'and mutualistas', 'e mutualistas'][i],
        summary: healthSummary[i],
      }
    : slug === 'encontrar-apartamento'
      ? { title: rentTitle[i], summary: rentSummary[i] }
      : null
}
import NomadContact from '@/components/NomadContact'
import UruguayXXI from '@/components/UruguayXXI'
import { discoveryCopy } from '@/lib/discovery-copy'
import SaveButton from '@/components/planner/Favorites'
import { pageSeo } from '@/lib/seo'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CultureContent } from '@/components/sections/discover/Content'
import { guideUpdates, UpdatedLegalGuide } from '@/components/sections/arrival/GuideUpdates'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import PdfBanner from '@/components/sections/home/PdfBanner'
import PortableTextRenderer from '@/components/sections/guias/PortableTextRenderer'
import { sanityFetch, guideBySlugQuery, guideSlugQuery } from '@/lib/sanity'
import type { GuideDetail } from '@/types'
import { setRequestLocale } from 'next-intl/server'
import { localizeHref } from '@/lib/locale'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateStaticParams() {
  const guides = await sanityFetch<{ slug: string }[]>(guideSlugQuery)
  return Array.from(new Set([...guides, ...flavors].map((g) => g.slug)), (slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug, locale } = await params
  const current = customGuide(slug, locale)
  if (current) return pageSeo('/guias/' + slug, locale, current.title, current.summary)
  if (slug === 'legal-visas') {
    const { title, summary } = guideUpdates(locale)
    return pageSeo('/guias/' + slug, locale, title, summary)
  }
  const guide = await sanityFetch<GuideDetail | null>(guideBySlugQuery, { slug, locale: locale || 'es' })
  if (!guide) return {}
  return pageSeo('/guias/' + slug, locale, guide.title, guide.summary ?? '')
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const flavor = flavors.find((f) => f.slug === slug)
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const guide = flavor
    ? { title: flavor.title[i], summary: flavor.summary[i], tags: [flavorLabels[i]], body: null }
    : await sanityFetch<GuideDetail | null>(guideBySlugQuery, { slug, locale })

  if (!guide) notFound()
  const updates = guideUpdates(locale)
  const isLegal = slug === 'legal-visas'
  const current = customGuide(slug, locale)
  const title = isLegal ? updates.title : (current?.title ?? guide.title)
  const summary = isLegal ? updates.summary : (current?.summary ?? guide.summary)

  return (
    <>
      <Nav />

      <div className="guia-page-hero">
        <div className="guia-hero-inner">
          <div>
            <div className="guia-breadcrumb">
              <Link
                href={localizeHref('/guias', locale)}
                style={{ color: 'inherit', textDecoration: 'none' }}
              >
                {locale === 'en' ? 'Guides' : locale === 'pt' ? 'Guias' : 'Guías'}
              </Link>
              <span>›</span> {title}
            </div>
            <h1>{title}</h1>
            {summary && <p>{summary}</p>}
            {guide.tags && guide.tags.length > 0 && (
              <div className="hero-tags">
                {guide.tags.map((tag) => (
                  <span key={tag} className="hero-tag">
                    {discoveryCopy(tag, locale)}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="guide-article-wrap">
        <div className="guide-article">
        <MoveQuestions locale={locale} path={'/guias/'+slug}/>
          <GuideDoodle topic={slug} category={'category' in guide?guide.category:undefined}/><SaveButton item={{ href: '/guias/' + slug, title, kind: 'Guía' }} />

          {slug === 'moverse-uruguay' && (
            <p id="apps-transporte">
              <Link href={localizeHref('/explora#apps-transporte', locale)}>{updates.transport}</Link>
            </p>
          )}
          {slug === 'encontrar-apartamento' && (
            <p>
              <Link href={localizeHref('/servicios#vivienda', locale)}>
                {locale === 'en'
                  ? 'Rental portals and real estate agencies'
                  : locale === 'pt'
                    ? 'Portais de aluguel e imobiliárias'
                    : 'Portales de alquiler e inmobiliarias'}{' '}</Link>
            </p>
          )}
          {flavor ? (
            <FlavorGuide locale={locale} flavor={flavor} />
          ) : current ? (
            <SettlingGuide locale={locale} health={slug === 'salud-mutualistas'} />
          ) : isLegal ? (
            <UpdatedLegalGuide locale={locale} />
          ) : guide.body ? (
            <PortableTextRenderer value={guide.body} />
          ) : (
            <p style={{ color: 'var(--ink-60)' }}>
              {locale === 'en'
                ? 'This guide is being prepared. Check back soon!'
                : locale === 'pt'
                  ? 'Este guia está em preparação. Volte em breve!'
                  : 'Esta guía está en construcción. ¡Volvé pronto!'}
            </p>
          )}
          {isLegal && <NomadContact locale={locale} topic={title} />}
        </div>
      </div>

      {slug === 'cultura-uruguay' && <CultureContent />}
      <UruguayXXI locale={locale} guide={slug} />
      <PdfBanner />
      <Footer />
    </>
  )
}
