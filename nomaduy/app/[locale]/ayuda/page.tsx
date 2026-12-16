import {copy} from '@/lib/emergencies'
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

  return <>
    <Nav />
    <header className="page-header page-header-blue">
      <div className="page-header-inner"><h1>{t.title}</h1><p>{t.intro}</p></div>
    </header>
    <main className="main-wrap arrival-wrap">
      <div className="arrival-grid">
        {t.cards.map(([title, description, ...labels], index) => (
          <section className={index === 0 ? 'arrival-card arrival-emergency' : 'arrival-card'} key={title} id={"emergencia-"+index}>
            <details className="topic-fold"><summary><h2>{title}</h2></summary><p>{description}</p>
            <ul>{destinations[index].map((href, i) => <li key={href}><a href={href} {...linkTarget(href)}>{labels[i]}</a></li>)}</ul>
          </details></section>
        ))}
      </div>
      <section className="arrival-card" id="consulados">
        <details className="topic-fold"><summary><h2>{t.consular}</h2></summary><p>{t.lookup}</p>
        <Consulates locale={locale} />
        <a href={links.embassies} {...linkTarget(links.embassies)}>{t.embassy} ↗</a>
      </details></section>
      <p><a href={localizeHref('/llegada', locale)}>{t.next} →</a></p>
      <p className="arrival-checked">{t.checked}</p>
    </main>
    <UruguayXXI locale={locale} topics={["entry", "papers", "legal", "health"]} />
      <Footer />
  </>
}
