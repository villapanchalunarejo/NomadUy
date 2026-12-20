import PortableTextRenderer from '@/components/sections/guias/PortableTextRenderer'
import type {PortableTextBlock} from '@portabletext/react'
import Image from 'next/image'
import PlacePhotoCredit from '@/components/photos/PlacePhotoCredit'
import PreviewCard from '@/components/ui/PreviewCard'
import UruguayXXI from '@/components/UruguayXXI'
import SaveButton from '@/components/planner/Favorites'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { allPlaces } from '@/lib/regional-places'
import { pageSeo } from '@/lib/seo'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import { arrivalLocale } from '@/lib/arrival-links'

const copy = {
  es: ['Vivir y visitar', 'Volver a todos los lugares', 'Ver en el buscador de lugares', 'Las puntuaciones de costo, perfil urbano y tamaño son orientativas, en una escala de 1 a 5.', 'Alojamiento y alquiler', 'Transporte y servicios'],
  en: ['Living in and visiting', 'Back to all places', 'Open in the place finder', 'Cost, urban character and size are editorial ratings on a scale from 1 to 5.', 'Accommodation and rentals', 'Transport and local services'],
  pt: ['Morar e visitar', 'Voltar a todos os lugares', 'Ver no buscador de lugares', 'Custo, perfil urbano e tamanho são avaliações indicativas em uma escala de 1 a 5.', 'Hospedagem e aluguel', 'Transporte e serviços'],
}
type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  return (await allPlaces('es')).map(place => ({ slug: place.slug.current }))
}
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  const place = (await allPlaces(locale)).find(item => item.slug.current === slug)
  if (!place) return {}
  return pageSeo('/vivir/lugares/' + slug, locale, place.title + ', Uruguay: ' + copy[arrivalLocale(locale)][0].toLocaleLowerCase(locale), place.tagline + '. ' + (place.description ?? ''))
}
export default async function PlaceDetails({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const place = (await allPlaces(locale)).find(item => item.slug.current === slug)
  if (!place) notFound()
  const [topic, back, matcher, scale, rentals, transport] = copy[arrivalLocale(locale)]
  const t = await getTranslations('vivir')
  return <>
    <Nav />
    <header className="page-header page-header-blue"><div className="page-header-inner">
      <div className="page-label">{place.region} · Uruguay</div>
      <h1>{place.title}</h1><p>{place.tagline}</p>
    </div></header>
    <main className="main-wrap arrival-wrap">
      <a href={localizeHref('/vivir/lugares', locale)}>← {back}</a>
      {place.photos?.[0]&&<figure className="place-detail-photo"><Image sizes="(max-width:900px) 95vw, 900px" src={place.photos[0].url} alt={place.photos[0].alt??place.title} width={1200} height={800}/><figcaption><PlacePhotoCredit photo={place.photos[0]}/></figcaption></figure>}
      <article className="arrival-card">
        <SaveButton item={{ href: '/vivir/lugares/' + slug, title: place.title, kind: place.region }} />
        <PreviewCard className="topic-fold"><summary><h2>{topic}</h2></summary>
        <p>{place.description ?? place.tagline}</p>
        {place.facts?.length ? <PortableTextRenderer value={place.facts as PortableTextBlock[]} /> : null}
        <ul>
          <li>{t('score_costo')} <strong>{place.costOfLiving}/5</strong></li>
          <li>{t('score_urbano')} <strong>{place.urbanRural}/5</strong></li>
          <li>{t('score_tamano')} <strong>{place.population}/5</strong></li>
        </ul>
        <p className="arrival-checked">{scale}</p>
        <ul>
          <li><a href={localizeHref('/vivir?place=' + slug, locale)}>{matcher}</a></li>
          <li><a href={localizeHref('/servicios#vivienda', locale)}>{rentals}</a></li>
          <li><a href={localizeHref('/explora#apps-transporte', locale)}>{transport}</a></li>
          {place.links?.map(({ label, url }) => <li key={url}><a href={url} {...linkTarget(url)}>{label}</a></li>)}
        </ul>
      </PreviewCard></article>
    </main>
    <UruguayXXI locale={locale} topics={["departments", "housing"]} />
      <Footer />
  </>
}
