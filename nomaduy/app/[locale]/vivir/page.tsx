import MoveQuestions from '@/components/MoveQuestions'
import HousingPath from '@/components/structure/HousingPath'
import LivingTopics from '@/components/structure/LivingTopics'
import {structureText} from '@/lib/site-structure'
import PreviewCard from '@/components/ui/PreviewCard'
import { topics } from '@/components/sections/servicios/Daily'
import { localizeHref } from '@/lib/locale'
import UruguayXXI from '@/components/UruguayXXI'
import {UruguayVideosLink} from '@/components/UruguayVideos'
import { pageSeo } from '@/lib/seo'
import { Suspense } from 'react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { DeliveryContent, CreatorContent } from '@/components/sections/discover/Content'
import Nav from '@/components/layout/Nav'
import PageSubtitle from '@/components/ui/PageSubtitle'
import Footer from '@/components/layout/Footer'
import PlaceMatcher from '@/components/sections/vivir/PlaceMatcher'
import PdfBanner from '@/components/sections/home/PdfBanner'
import { allPlaces } from '@/lib/regional-places'

const searchCopy = {
  es: [
    'Dónde vivir en Uruguay',
    'Explorá ciudades y barrios de Uruguay y encontrá opciones de alojamiento según tu estilo de vida.',
  ],
  en: [
    'Where to live in Uruguay',
    'Explore cities and neighbourhoods in Uruguay and find accommodation options for your lifestyle.',
  ],
  pt: [
    'Onde morar no Uruguai',
    'Explore cidades e bairros do Uruguai e encontre opções de hospedagem para o seu estilo de vida.',
  ],
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [title, description] = searchCopy[locale === 'en' || locale === 'pt' ? locale : 'es']
  return pageSeo('/vivir', locale, title, description)
}

export default async function VivirPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const [places, t] = await Promise.all([allPlaces(locale), getTranslations('vivir')])

  return (
    <>
      <Nav />
      <header className="page-header page-header-blue living-hero">
        <div className="page-header-inner">
          <div className="page-label">{t('label')}</div>
          <h1>{t('heading')}</h1>
          <PageSubtitle>{t('subtitle')}</PageSubtitle>
        </div>
      </header>
      <main className="main-wrap arrival-wrap living-page">
        <HousingPath locale={locale}/>
        <LivingTopics locale={locale}/>
        <nav
          className="services-shortcuts living-shortcuts"
          aria-label={locale === 'en' ? 'Daily life' : locale === 'pt' ? 'Dia a dia' : 'Vida cotidiana'}
        >
          <a data-button-kind="secondary" href={localizeHref('/comparar-paises', locale)}>
            {locale === 'en' ? 'Compare countries' : locale === 'pt' ? 'Comparar países' : 'Comparar países'}{' '}</a>
          <a data-button-kind="secondary" href={localizeHref('/recursos#costo-de-vida', locale)}>
            {locale === 'en' ? 'Cost of living' : locale === 'pt' ? 'Custo de vida' : 'Costo de vida'}</a>
        </nav>
        <Suspense>
          <PlaceMatcher places={places} />
        </Suspense>
        <nav className="services-shortcuts living-shortcuts" aria-label={locale==='en'?'More daily-life resources':locale==='pt'?'Mais recursos do dia a dia':'Más recursos para tu vida cotidiana'}>
          <a data-button-kind="secondary" href={localizeHref('/vivir-en-uruguay/comprar-vivienda',locale)}>{locale==='en'?'Buying a home as a foreigner':locale==='pt'?'Comprar imóvel sendo estrangeiro':'Comprar vivienda siendo extranjero'}</a>
          <a data-button-kind="secondary" href={localizeHref('/guias/encontrar-apartamento#garantias',locale)}>{locale==='en'?'Renting and guarantees':locale==='pt'?'Aluguel e garantias':'Alquiler y garantías'}</a>
          {topics.map((row) => (
            <a data-button-kind="secondary" key={row[0]} href={localizeHref('/servicios#' + row[0], locale)}>
              {row[locale === 'en' ? 2 : locale === 'pt' ? 3 : 1]}</a>
          ))}
        </nav>
        <section className="arrival-card"><PreviewCard className="topic-fold" id="salud"><summary><h2>{locale==='en'?'Healthcare in Uruguay':locale==='pt'?'Saúde no Uruguai':'Salud en Uruguay'}</h2></summary>
        <div className="services-shortcuts">
        <a data-button-kind="secondary" href={localizeHref('/vivir/salud',locale)}>{locale==='en'?'Compare providers and costs':locale==='pt'?'Comparar prestadores e custos':'Comparar coberturas y costos'}</a>
        <a data-button-kind="secondary" href={localizeHref('/guias/salud-mutualistas',locale)}>ASSE · Fonasa · Mutualistas</a>
        <a data-button-kind="secondary" href={localizeHref('/guias/salud-mutualistas#seguros',locale)}>{locale==='en'?'Private insurance':locale==='pt'?'Seguros privados':'Seguros privados'}</a></div></PreviewCard></section>
        <section id="vida-cotidiana"><h2>{structureText('everyday',locale)}</h2><DeliveryContent /></section>
        <CreatorContent />
        <UruguayVideosLink locale={locale} />
        <UruguayXXI locale={locale} topics={['housing', 'cost', 'school', 'health', 'departments']} />
      <MoveQuestions locale={locale} path="/vivir"/>
      </main>
      <PdfBanner />
      <Footer />
    </>
  )
}
