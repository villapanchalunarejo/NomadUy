import { topics } from '@/components/sections/servicios/Daily'
import { localizeHref } from '@/lib/locale'
import UruguayXXI from '@/components/UruguayXXI'
import { pageSeo } from '@/lib/seo'
import { Suspense } from 'react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { CreatorContent, StayContent } from '@/components/sections/discover/Content'
import Nav from '@/components/layout/Nav'
import PageSubtitle from '@/components/ui/PageSubtitle'
import Footer from '@/components/layout/Footer'
import PlaceMatcher from '@/components/sections/vivir/PlaceMatcher'
import PdfBanner from '@/components/sections/home/PdfBanner'
import { allPlaces } from '@/lib/regional-places'

const searchCopy = {
  "es": [
    "Dónde vivir en Uruguay",
    "Explorá ciudades y barrios de Uruguay y encontrá opciones de alojamiento según tu estilo de vida."
  ],
  "en": [
    "Where to live in Uruguay",
    "Explore cities and neighbourhoods in Uruguay and find accommodation options for your lifestyle."
  ],
  "pt": [
    "Onde morar no Uruguai",
    "Explore cidades e bairros do Uruguai e encontre opções de hospedagem para o seu estilo de vida."
  ]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [title, description] = searchCopy[locale === 'en' || locale === 'pt' ? locale : 'es']
  return pageSeo('/vivir', locale, title, description)
}

export default async function VivirPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [places, t] = await Promise.all([
    allPlaces(locale),
    getTranslations('vivir'),
  ])

  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <div className="page-label">{t('label')}</div>
          <h1>{t('heading')}</h1>
          <PageSubtitle>{t('subtitle')}</PageSubtitle>
        </div>
      </header>
      <div className="main-wrap discovery-actions" style={{paddingBlock: 20}}>
        <a href={localizeHref('/comparar-paises',locale)}>{locale==='en'?'Compare Uruguay with 15 other countries':locale==='pt'?'Compare o Uruguai com outros 15 países':'Compará Uruguay con otros 15 países'} →</a>
      </div>
      <nav className="main-wrap services-shortcuts" aria-label={locale==='en'?'Daily life':locale==='pt'?'Dia a dia':'Vida cotidiana'}>
        <a href="#creadores">{locale === 'en' ? 'Instagram and TikTok' : locale === 'pt' ? 'Instagram e TikTok' : 'Instagram y TikTok'} ↓</a>
        {topics.map(row=><a key={row[0]} href={localizeHref('/servicios#'+row[0],locale)}>{row[locale==='en'?2:locale==='pt'?3:1]} →</a>)}
      </nav>
      <Suspense>
        <PlaceMatcher places={places} />
      </Suspense>
      <StayContent />
      <CreatorContent />
      <UruguayXXI locale={locale} topics={["housing", "cost", "school", "health", "departments"]} />
      <PdfBanner />
      <Footer />
    </>
  )
}
