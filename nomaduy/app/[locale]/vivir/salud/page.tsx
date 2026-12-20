import PreviewCard from '@/components/ui/PreviewCard'
import PagePhoto from '@/components/photos/PagePhoto'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { setRequestLocale } from 'next-intl/server'
import { localizeHref } from '@/lib/locale'
import { pageSeo } from '@/lib/seo'
import { healthPath, healthTitle, healthSummary, guidePath, compareURL } from '@/lib/settling'
import { HealthCompare, HealthBudget } from '@/components/HealthTools'
import UruguayXXI from '@/components/UruguayXXI'
type Props = { params: Promise<{ locale: string }> }
const idx = (s: string) => (s === 'en' ? 1 : s === 'pt' ? 2 : 0)
export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return pageSeo(healthPath, locale, healthTitle[idx(locale)], healthSummary[idx(locale)])
}
export default async function Health({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const i = idx(locale)
  const url = (path: string) => localizeHref(path, locale)
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <a href={url('/vivir')}>← {t('Vivir en Uruguay', 'Living in Uruguay', 'Morar no Uruguai')}</a>
          <h1>{healthTitle[i]}</h1>
          <p>{healthSummary[i]}</p>
        <PagePhoto/></div>
      </header>
      <main className="main-wrap arrival-wrap">
        <div className="services-shortcuts">
          <a data-button-kind="secondary" href={url(guidePath)}>
            {t('Guía del sistema de salud', 'Healthcare guide', 'Guia do sistema de saúde')}</a>
          <a data-button-kind="secondary" href={url(guidePath + '#afiliacion')}>
            {t('Cómo afiliarte', 'How to enroll', 'Como se inscrever')}</a>
          <a data-button-kind="secondary" href={url('/ayuda')}>{t('Emergencias', 'Emergencies', 'Emergências')}</a>
        </div>
        <HealthCompare locale={locale} />
        <HealthBudget locale={locale} />
        <section className="arrival-card">
          <PreviewCard className="topic-fold" id="red">
            <summary>
              <h2>
                {t(
                  'Dónde atenderte en tu departamento',
                  'Find local health services',
                  'Onde buscar atendimento no seu departamento',
                )}
              </h2>
            </summary>
            <p>
              {t(
                'En el mapa de A Tu Servicio buscá hospitales, policlínicas y vacunatorios por ubicación. Confirmá la sede y la guardia más cercanas, especialmente si vivís en el interior.',
                'Use A Tu Servicio to find hospitals, clinics and vaccination centers by location. Confirm the nearest branch and emergency department, especially outside Montevideo.',
                'Use o mapa A Tu Servicio para localizar hospitais, policlínicas e vacinação. Confirme a unidade e a urgência mais próximas, especialmente no interior.',
              )}
            </p>
            <div className="care-links">
              <a href={compareURL} target="_blank" rel="noopener noreferrer">
                A Tu Servicio</a>
              <a href={url(guidePath + '#mutualistas')}>ASSE · Mutualistas</a>
              <a href={url(guidePath + '#seguros')}>
                {t('Seguros privados', 'Private plans', 'Seguros privados')}</a>
              <a href={url(guidePath + '#moviles')}>
                {t('Emergencias móviles', 'Mobile emergency services', 'Emergências móveis')}</a>
            </div>
          </PreviewCard>
        </section>
        <div className="services-shortcuts">
          <a data-button-kind="secondary" href={url('/ayuda-personalizada?servicio=salud#consulta')}>
            {t(
              'Quiero que NomadUY me ayude a comparar',
              'Ask NomadUY for help comparing plans',
              'Quero ajuda da NomadUY para comparar',
            )}{' '}</a>
        </div>
        <UruguayXXI locale={locale} topics={['health']} />
      </main>
      <Footer />
    </>
  )
}
