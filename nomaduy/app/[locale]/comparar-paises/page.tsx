import MoveQuestions from '@/components/MoveQuestions'
import HenleyReference from '@/components/HenleyReference'
import PreviewCard from '@/components/ui/PreviewCard'
import PagePhoto from '@/components/photos/PagePhoto'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { pageSeo } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { localizeHref } from '@/lib/locale'
import Compare from './Compare'
import './compare.css'

const titles = ['¿Dónde te gustaría vivir?', 'Where would you like to live?', 'Onde você gostaria de morar?']
const intro = [
  'Compará Uruguay con otros 15 países según lo que buscás para tu próxima etapa.',
  'Compare Uruguay with 15 other countries based on what matters for your next move.',
  'Compare o Uruguai com outros 15 países de acordo com suas prioridades.',
]
type Props = { params: Promise<{ locale: string }> }
function index(locale: string) {
  return locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
}
export async function generateMetadata({ params }: Props) {
  const i = index((await params).locale)
  return pageSeo(
    '/comparar-paises',
    (await params).locale,
    [
      'Comparador de países para mudarte',
      'Compare countries for relocation',
      'Comparador de países para morar',
    ][i],
    intro[i],
  )
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const i = index(locale)
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <div className="page-label">NomadUY · 2026</div>
          <h1>{titles[i]}</h1>
          <p>{intro[i]}</p>
        <PagePhoto/></div>
      </header>
      <main className="main-wrap country-compare">
        <HenleyReference locale={locale}/>
        <MoveQuestions locale={locale} path="/comparar-paises"/>
        <PreviewCard className="topic-fold">
          <summary>
            <h2>
              {
                [
                  'Comparar Uruguay con otros países',
                  'Compare Uruguay with other countries',
                  'Comparar o Uruguai com outros países',
                ][i]
              }
            </h2>
          </summary>
          <div className="compare-body">
            <Compare i={i} />
          </div>
        </PreviewCard>
        <section id="neway" className="country-next">
          <div>
            <PreviewCard className="topic-fold">
              <summary>
                <h2>
                  {
                    [
                      '¿Querés evaluar otro país para mudarte?',
                      'Considering a move to another country?',
                      'Quer avaliar outro país para morar?',
                    ][i]
                  }
                </h2>
              </summary>
              <p>
                {
                  [
                    'Explorá opciones de residencia y apertura de empresas en el exterior con Neway.',
                    'Explore residency and company formation options abroad with Neway.',
                    'Explore opções de residência e abertura de empresas no exterior com a Neway.',
                  ][i]
                }
              </p>
            </PreviewCard>
          </div>
          <a href="https://www.neway.global/" target="_blank" rel="noopener noreferrer">
            {['Ver más en Neway', 'See more on Neway', 'Ver mais na Neway'][i]}</a>
        </section>
        <div className="discovery-actions">
          <a href={localizeHref('/llegada#plan', locale)}>
            {
              [
                'Armar mi plan para Uruguay',
                'Plan my move to Uruguay',
                'Planejar minha mudança para o Uruguai',
              ][i]
            }{' '}</a>
          <a href={localizeHref('/ayuda-personalizada', locale)}>
            {['Hablar con NomadUY', 'Talk to NomadUY', 'Falar com o NomadUY'][i]}</a>
        </div>
      </main>
      <Footer />
    </>
  )
}
