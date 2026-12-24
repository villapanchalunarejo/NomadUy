import UruguayXXI from '@/components/UruguayXXI'
import UruguayVideos from '@/components/UruguayVideos'
import { pageSeo } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import RecursosHeader from '@/components/sections/recursos/RecursosHeader'
import CostCalculator from '@/components/sections/recursos/CostCalculator'
import PdfBanner from '@/components/sections/home/PdfBanner'
import Footer from '@/components/layout/Footer'

const searchCopy = {
  es: [
    'Recursos para instalarte en Uruguay',
    'Calculadora de costo de vida, trámites, guías prácticas y fuentes oficiales de Uruguay XXI.',
  ],
  en: [
    'Resources for settling in Uruguay',
    'Cost of living calculator, paperwork, practical guides and official Uruguay XXI resources.',
  ],
  pt: [
    'Recursos para se instalar no Uruguai',
    'Calculadora de custo de vida, documentação, guias práticos e fontes oficiais do Uruguay XXI.',
  ],
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [title, description] = searchCopy[locale === 'en' || locale === 'pt' ? locale : 'es']
  return pageSeo('/recursos', locale, title, description)
}

export default async function RecursosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <Nav />
      <RecursosHeader />
      <main className="main-wrap arrival-wrap resource-page">
        <UruguayVideos locale={locale} />
        <CostCalculator />
        <UruguayXXI locale={locale} hub />
      </main>
      <PdfBanner />
      <Footer />
    </>
  )
}
