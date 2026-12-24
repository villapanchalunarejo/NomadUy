import PagePhoto from '@/components/photos/PagePhoto'
import {UruguayVideosLink} from '@/components/UruguayVideos'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { FounderContent } from '@/components/sections/discover/Content'
import { setRequestLocale } from 'next-intl/server'
import { pageSeo } from '@/lib/seo'
const copy = [
  [
    'Emprender en Uruguay',
    'Conocé los sectores productivos, buscá apoyo para tu proyecto y organizá la apertura de tu empresa.',
  ],
  [
    'Starting a business in Uruguay',
    'Explore industries, find support for your project and plan how to set up a company.',
  ],
  [
    'Empreender no Uruguai',
    'Conheça os setores produtivos, encontre apoio para o seu projeto e planeje a abertura da empresa.',
  ],
] as const
type Props = { params: Promise<{ locale: string }> }
const labels = (locale: string) => copy[locale === 'en' ? 1 : locale === 'pt' ? 2 : 0]
export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const [title, intro] = labels(locale)
  return pageSeo('/emprender', locale, title, intro)
}
export default async function BusinessPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [title, intro] = labels(locale)
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <h1>{title}</h1>
          <p>{intro}</p>
        <PagePhoto/></div>
      </header>
      <main id="emprender" className="main-wrap arrival-wrap founder-page">
        <FounderContent locale={locale} />
        <UruguayVideosLink locale={locale} kind="investing" />
      </main>
      <Footer />
    </>
  )
}
