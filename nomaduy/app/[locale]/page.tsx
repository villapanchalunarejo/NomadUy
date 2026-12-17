import EditorialPlaces from '@/components/sections/home/EditorialPlaces'
import RelocationQuestions from '@/components/RelocationQuestions'
import { stories } from '@/lib/stories'
import { supportPlans } from '@/lib/personal-help'
import JoinForm from '@/components/sections/comunidad/JoinForm'
import SearchEntry from '@/components/planner/SearchEntry'
import { pageSeo } from '@/lib/seo'
import { organizationData, websiteData } from '@/lib/nomad-identity'
import { localizeHref } from '@/lib/locale'
import { arrivalLocale } from '@/lib/arrival-links'
import { setRequestLocale } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Hero from '@/components/sections/home/Hero'
import Footer from '@/components/layout/Footer'
import { getUpcomingEvents } from '@/lib/calendar'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const l = arrivalLocale(locale)
  const i = { es: 0, en: 1, pt: 2 }[l]
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const url = (path: string) => localizeHref(path, locale)
  const events = await getUpcomingEvents()
  const zone = 'America/Montevideo'
  const date = new Intl.DateTimeFormat(t('es-UY', 'en-US', 'pt-BR'), {
    day: 'numeric',
    month: 'short',
    timeZone: zone,
  })
  const link = (path: string, label: string) => <a href={url(path)}>{label} →</a>
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [organizationData(l), websiteData(l)],
          }),
        }}
      />
      <Nav />
      <main>
        <Hero locale={locale} />
        <div className="uy-main">
          <SearchEntry locale={locale} />
          <div className="uy-pair">
            <a className="uy-tool" href={url('/mi-uruguay#plan')}>
              <h2>
                {t('Creá tu plan personalizado', 'Build your personal plan', 'Crie seu plano personalizado')}
              </h2>
              <p>
                {t(
                  'Respondé seis preguntas para comparar dos lugares y organizar tus primeros pasos.',
                  'Answer six questions to compare two places and plan your next steps.',
                  'Responda a seis perguntas para comparar dois lugares e organizar os primeiros passos.',
                )}
              </p>
              <strong>{t('Armar mi plan', 'Start my plan', 'Montar meu plano')} →</strong>
            </a>
            <a className="uy-tool" href={url('/recursos#costo-de-vida')}>
              <h2>
                {t(
                  'Calculá cuánto cuesta vivir en Uruguay',
                  'Estimate your cost of living',
                  'Calcule o custo de vida no Uruguai',
                )}
              </h2>
              <p>
                {t(
                  'Estimá cuánto gastarías por mes en vivienda, comida, transporte y salud.',
                  'Estimate monthly costs for housing, groceries, transport and healthcare.',
                  'Estime os gastos mensais com aluguel, alimentação, transporte e saúde.',
                )}
              </p>
              <strong>{t('Abrir calculadora', 'Open calculator', 'Abrir calculadora')} →</strong>
            </a>
          </div>
          <EditorialPlaces locale={locale} />
          <section className="uy-band">
            <h2>{t('Conocé nuestros servicios', 'Explore our services', 'Conheça nossos serviços')}</h2>
            <p>
              {t(
                'Pedí una llamada para aclarar dudas, recorré barrios antes de mudarte o contá con dos horas de consultas semanales durante tus primeros 90 días.',
                'Talk to us, tour neighborhoods before moving or get two hours of consultations each week for your first 90 days.',
                'Converse com a gente, visite bairros antes da mudança ou conte com duas horas de consultas por semana nos primeiros 90 dias.',
              )}
            </p>
            <div className="uy-links">
              {Object.entries(supportPlans).map(([slug, title]) => (
                <a key={slug} href={url('/ayuda-personalizada?servicio=' + slug + '#consulta')}>
                  {title[i]} →
                </a>
              ))}
              {link('/servicios', t('Todos los servicios', 'All services', 'Todos os serviços'))}
            </div>
          </section>
          <section className="uy-block">
            <h2>{t('Descubrí dónde vivir', 'Find a place to live', 'Descubra onde morar')}</h2>
            <div className="uy-links">
              {link('/vivir', t('Elegir ciudad', 'Choose a city', 'Escolher uma cidade'))}
              {link('/servicios#vivienda', t('Buscar alquiler', 'Find a rental', 'Buscar aluguel'))}
              {link(
                '/estudiar#sistema-educativo',
                t('Escuelas y estudios', 'Schools and education', 'Escolas e estudos'),
              )}
              {link('/conocer-uruguay', t('Recorrer Uruguay', 'Explore Uruguay', 'Explorar o Uruguai'))}
            </div>
          </section>
          <section className="uy-block">
            <h2>{t('Próximas actividades', 'Upcoming activities', 'Próximas atividades')}</h2>
            {events.length ? (
              events.map((e) => (
                <a
                  key={e.id}
                  className="uy-event"
                  href={e.htmlLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <time dateTime={e.start}>
                    {date.format(new Date(e.start.length === 10 ? e.start + 'T12:00:00Z' : e.start))}
                  </time>{' '}
                  · {e.title}
                  {e.location ? ' · ' + e.location : ''} ↗
                </a>
              ))
            ) : (
              <p style={{ marginBottom: 14 }}>
                {t(
                  'Todavía no hay fechas confirmadas de NomadUY. Explorá otras actividades para conocer gente.',
                  'No NomadUY dates are confirmed yet. Explore other ways to meet people.',
                  'Ainda não há datas confirmadas da NomadUY. Confira outros encontros para conhecer pessoas.',
                )}
              </p>
            )}
            <div className="uy-links">
              {link(
                '/comunidad#conocer-gente',
                t('Encuentros y actividades', 'Meetups and activities', 'Encontros e atividades'),
              )}
              {link('/comunidad#espectaculos', t('Cartelera', 'Shows and tickets', 'Programação cultural'))}
            </div>
          </section>
          <section className="uy-block">
            <h2>{t('Historias reales', 'Real stories', 'Histórias reais')}</h2>
            <span className="uy-category">
              {t('Publicado por Uruguay XXI', 'Uruguay XXI · In Spanish', 'Uruguay XXI · Em espanhol')}
            </span>
            <div className="uy-pair">
              {stories.map((s) => (
                <a key={s.href} className="uy-story" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.title[i]} ↗
                </a>
              ))}
            </div>
          </section>
          <div className="community-topics">
            <details className="topic-fold" id="unirme">
              <summary>
                <h2>
                  {t(
                    'Sumate gratis a la comunidad',
                    'Join the community for free',
                    'Entre na comunidade gratuitamente',
                  )}
                </h2>
              </summary>
              <JoinForm />
            </details>
          </div>
          <details className="topic-fold">
            <summary>
              <h2>{journeys[l][0]}</h2>
            </summary>
            <div className="uy-links">
              {['viajar', 'estadia-temporal', 'mudarse'].map((slug, n) => (
                <a key={slug} href={url('/uruguay/' + slug)}>
                  {journeys[l][n + 1]} →
                </a>
              ))}
              {link('/guias', t('Todas las guías', 'All guides', 'Todos os guias'))}
              <a download href={'/guides/guia-' + l + '.pdf'}>
                {t(
                  'Descargar guía PDF gratis',
                  'Download the free PDF guide',
                  'Baixar o guia gratuito em PDF',
                )}{' '}
                ↓
              </a>
            </div>
          </details>
        </div>
      <RelocationQuestions locale={locale}/></main>
      <Footer />
    </>
  )
}
const journeys = {
  es: [
    'Guías para viajar o vivir en Uruguay',
    'Viajar a Uruguay',
    'Vivir unos meses en Uruguay',
    'Mudarse a Uruguay',
  ],
  en: [
    'Guides to visiting and living in Uruguay',
    'Travel to Uruguay',
    'Live in Uruguay short-term',
    'Move to Uruguay',
  ],
  pt: [
    'Guias para viajar ou morar no Uruguai',
    'Viajar ao Uruguai',
    'Morar alguns meses no Uruguai',
    'Mudar para o Uruguai',
  ],
}

const searchCopy = {
  es: [
    'Vivir y trabajar en Uruguay',
    'Guías para mudarte a Uruguay, resolver trámites, encontrar alquiler y conocer gente. Para nómadas digitales y personas recién llegadas.',
  ],
  en: [
    'Living and working in Uruguay',
    'Guides to moving to Uruguay, getting set up, renting a home and meeting people. For digital nomads and newcomers.',
  ],
  pt: [
    'Morar e trabalhar no Uruguai',
    'Guias para mudar para o Uruguai, resolver documentos, encontrar aluguel e conhecer pessoas. Para nômades digitais e recém-chegados.',
  ],
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [title, description] = searchCopy[locale === 'en' || locale === 'pt' ? locale : 'es']
  return pageSeo('/', locale, title, description)
}
