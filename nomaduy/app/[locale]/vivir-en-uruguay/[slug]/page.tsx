import MoveQuestions from '@/components/MoveQuestions'
import PreviewCard from '@/components/ui/PreviewCard'
import CityCosts from '@/components/CityCosts'
import PagePhoto from '@/components/photos/PagePhoto'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { pageSeo } from '@/lib/seo'
import { movingGuides, movingPath } from '@/lib/moving-guides'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import MovingGrid from '@/components/MovingGrid'
import MonthlyCosts from '@/components/MonthlyCosts'
import Daily from '@/components/sections/servicios/Daily'
import NomadContact from '@/components/NomadContact'
import UruguayXXI from '@/components/UruguayXXI'

type Props = { params: Promise<{ locale: string; slug: string }> }
export function generateStaticParams() {
  return movingGuides.map(({ slug }) => ({ slug }))
}
function getGuide(slug: string, locale: string) {
  const g = movingGuides.find((row) => row.slug === slug)
  if (!g) notFound()
  return { g, i: locale === 'en' ? 1 : locale === 'pt' ? 2 : 0 }
}
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  const { g, i } = getGuide(slug, locale)
  return pageSeo(movingPath(slug), locale, g.title[i], g.intro[i])
}
export default async function Page({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const { g, i } = getGuide(slug, locale)
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const cars = slug === 'autos-y-electricos'
  const usNumber = slug === 'numero-estados-unidos-sms'
  const buying = slug === 'comprar-vivienda'
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <a className="moving-back" href={localizeHref('/guias#instalarse', locale)}>
            ← {t('Guías', 'Guides', 'Guias')}
          </a>
          <h1>{g.title[i]}</h1>
          <p>{g.intro[i]}</p>
        <PagePhoto/></div>
      </header>
      <main className="main-wrap arrival-wrap services-page moving-main">
        <MoveQuestions locale={locale} path={movingPath(slug)}/>
        <div className="moving-meta">
          <time dateTime={buying ? '2026-12-27' : usNumber ? "2026-12-16" : "2026-12-15"}>
            {t(
              buying ? 'Revisión del 27 de diciembre de 2026' : usNumber ? 'Revisión del 16 de diciembre de 2026' : 'Revisión del 15 de diciembre de 2026',
              buying ? 'Reviewed 27 December 2026' : usNumber ? 'Reviewed 16 December 2026' : 'Reviewed 15 December 2026',
              buying ? 'Revisão de 27 de dezembro de 2026' : usNumber ? 'Revisão de 16 de dezembro de 2026' : 'Revisão de 15 de dezembro de 2026',
            )}
          </time>
          <a href={localizeHref('/ayuda-personalizada', locale)}>
            NomadUY · {t('Ayuda personalizada', 'Personal support', 'Ajuda personalizada')}</a>
        </div>
        {cars && (
          <div className="services-shortcuts">
            <a data-button-kind="secondary" href="#calculadora-auto">
              {t('Calcular mis gastos', 'Estimate my costs', 'Calcular meus gastos')} ↓
            </a>
            <a data-button-kind="secondary" href="#electricos">{t('Eléctricos y carga', 'EVs and charging', 'Elétricos e recarga')} ↓</a>
          </div>
        )}
        <article className="arrival-card moving-article">
          {g.sections.map(({ heading, body }, j) => (
            <section key={j}>
              <PreviewCard open={buying && j===0} preview={body[i]} className="topic-fold"><summary><h2>{heading[i]}</h2></summary>
              <p>{body[i]}</p>
            </PreviewCard></section>
          ))}
        </article>
        {slug === 'costo-de-vida-2027' && <><MonthlyCosts i={i} locale={locale} /><CityCosts locale={locale}/></>}
        {cars ? (
          <Daily locale={locale} i={i} carsOnly />
        ) : (
          <>
            <section className="arrival-card">
              <PreviewCard className="topic-fold"><summary><h2>{t('Dónde consultar', 'Useful links', 'Onde consultar')}</h2></summary>
              <ul>
                {g.links.map(([name, url]) => (
                  <li key={url}>
                    <a href={localizeHref(url, locale)} {...linkTarget(url)}>
                      {name} {url.startsWith('/') ? "" : ""}
                    </a>
                  </li>
                ))}
              </ul>
            </PreviewCard></section>
            <NomadContact locale={locale} topic={g.title[i]} featured />
          </>
        )}
        <UruguayXXI locale={locale} topics={g.topics} inline />
        <MovingGrid locale={locale} related={g.related} />
      </main>
      <Footer />
    </>
  )
}
