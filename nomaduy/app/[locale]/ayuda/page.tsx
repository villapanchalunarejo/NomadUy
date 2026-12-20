import PreviewCard from '@/components/ui/PreviewCard'
import { copy } from '@/lib/emergencies'
import UruguayXXI from '@/components/UruguayXXI'
import { pageSeo } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import Consulates from '@/components/sections/arrival/Consulates'
import { arrivalLocale, officialArrival as links } from '@/lib/arrival-links'
import { linkTarget } from '@/lib/link-target'
import { localizeHref } from '@/lib/locale'

const destinations = [
  ['tel:911', links.emergency],
  [links.lifePhone, links.life],
  [links.migrants, links.migrantNetwork],
  [links.report, links.consumer],
  [links.violence, links.rights, links.labor],
]
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const { title, intro } = copy[arrivalLocale(locale)]
  return pageSeo('/ayuda', locale, title, intro)
}

export default async function HelpPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = copy[arrivalLocale(locale)]

  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </header>
      <main className="main-wrap arrival-wrap">
        <div className="arrival-grid">
          {t.cards.map(([title, description, ...labels], index) => (
            <section
              className={index === 0 ? 'arrival-card arrival-emergency' : 'arrival-card'}
              key={title}
              id={'emergencia-' + index}
            >
              <PreviewCard className="topic-fold">
                <summary>
                  <h2>{title}</h2>
                </summary>
                <p>{description}</p>
                <ul>
                  {destinations[index].map((href, i) => (
                    <li key={href}>
                      <a href={href} {...linkTarget(href)}>
                        {labels[i]}
                      </a>
                    </li>
                  ))}
                </ul>
              </PreviewCard>
            </section>
          ))}
        </div>
        <section className="arrival-card">
          <PreviewCard className="topic-fold" id="moviles">
            <summary>
              <h2>
                {locale === 'en'
                  ? 'Mobile emergency services'
                  : locale === 'pt'
                    ? 'Emergências móveis'
                    : 'Emergencias móviles'}
              </h2>
            </summary>
            <p>
              {locale === 'en'
                ? 'Private services. Use the number for your provider and coverage area.'
                : locale === 'pt'
                  ? 'Serviços privados. Use o número do seu prestador na área de cobertura.'
                  : 'Servicios privados. Usá el número de tu prestador según tu zona de cobertura.'}
            </p>
            <div className="services-shortcuts">
              <a data-button-kind="secondary" href="tel:159">SEMM · 159</a>
              <a data-button-kind="secondary" href="tel:147">UCM · 147</a>
              <a data-button-kind="secondary" href="tel:133">SUAT · 133</a>
            </div>
            <div className="services-shortcuts">
              <a data-button-kind="secondary" href={localizeHref('/guias/salud-mutualistas#moviles', locale)}>
                {locale === 'en'
                  ? 'Mobile emergency services'
                  : locale === 'pt'
                    ? 'Emergências móveis'
                    : 'Emergencias móviles'}{' '}</a>
            </div>
          </PreviewCard>
        </section>
        <section className="arrival-card" id="consulados">
          <PreviewCard className="topic-fold">
            <summary>
              <h2>{t.consular}</h2>
            </summary>
            <p>{t.lookup}</p>
            <Consulates locale={locale} />
            <a href={links.embassies} {...linkTarget(links.embassies)}>
              {t.embassy}</a>
          </PreviewCard>
        </section>
        <p>
          <a href={localizeHref('/llegada', locale)}>{t.next}</a>
        </p>
        <p className="arrival-checked">{t.checked}</p>
      </main>
      <UruguayXXI locale={locale} topics={['entry', 'papers', 'legal', 'health']} />
      <Footer />
    </>
  )
}
