import AboutStory from '@/components/about/AboutStory'
import {aboutTitle,founderLinkedIn} from '@/lib/about-nomad'
import PagePhoto from '@/components/photos/PagePhoto'
import { setRequestLocale } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { pageSeo, siteUrl } from '@/lib/seo'
import { arrivalLocale } from '@/lib/arrival-links'
import { nomadIdentity, organizationData } from '@/lib/nomad-identity'

type Props = { params: Promise<{ locale: string }> }
export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const copy = nomadIdentity[arrivalLocale(locale)]
  return pageSeo('/sobre-nomad', locale, aboutTitle(locale), copy.description)
}
export default async function AboutNomad({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const copy = nomadIdentity[arrivalLocale(locale)]
  const structured = {
    '@context': 'https://schema.org', '@graph': [{...organizationData(arrivalLocale(locale)),founder:{'@type':'Person',name:'Juan Esteban Suárez',sameAs:founderLinkedIn}}, {
      '@type': 'AboutPage', '@id': siteUrl('/sobre-nomad', locale) + '#page',
      url: siteUrl('/sobre-nomad', locale), name: aboutTitle(locale), description: copy.description,
      inLanguage: locale, isAccessibleForFree: true,
      mainEntity: { '@id': 'https://www.nomad.com.uy/#organization' },
      isPartOf: { '@id': 'https://www.nomad.com.uy/#website' },
    }],
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
    <Nav />
    <header className="page-header page-header-blue"><div className="page-header-inner"><h1>{aboutTitle(locale)}</h1><p>{copy.description}</p><PagePhoto/></div></header>
    <main className="main-wrap arrival-wrap">
      <section className="about-mission"><h2>{copy.mission}</h2><p>{copy.scope}</p><p>{copy.community}</p></section>
      <AboutStory locale={locale}/>
    </main><Footer />
  </>
}
