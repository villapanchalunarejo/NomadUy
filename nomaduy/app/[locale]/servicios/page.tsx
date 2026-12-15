import ServiceAnchors from './ServiceAnchors'
import CorporateLink from '@/components/CorporateLink'
import Daily, { topics } from '@/components/sections/servicios/Daily'
import type { ReactNode } from 'react'
import NomadContact from '@/components/NomadContact'
import UruguayXXI from '@/components/UruguayXXI'
import Softlanding from '@/components/sections/servicios/Softlanding'
import { softlandingCopy, ruralTourism, categoriesFor } from '@/lib/softlanding'
import { serviceGroups as groups } from '@/lib/services'
import SaveButton from '@/components/planner/Favorites'
import { setRequestLocale } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { arrivalLocale } from '@/lib/arrival-links'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import { pageSeo } from '@/lib/seo'

const copy = [
  [
    'Servicios y softlanding en Uruguay',
    'Softlanding empresarial, residencias, relocación, empleo, autos, mascotas y alimentación especial para instalarte en Uruguay.',
    'Lavanderías cerca tuyo',
    'Buscar en el mapa por ciudad y tipo de servicio. Consultá el horario y el contacto en la ficha del comercio.',
    'Autoservicio',
    'Por encargo',
    'Retiro y entrega',
    'Recomendar un servicio o corregir un dato',
    'Accesos a servicios',
    'Proveedor',
    'Trámite o fuente oficial',
    'Directorio',
  ],
  [
    'Services and soft landing in Uruguay',
    'Business soft landing, residency support, relocation, employment, cars, pet care and specialty foods for settling in Uruguay.',
    'Find a laundry near you',
    'Search the map by city and service type. Check opening hours and contact details in the business listing.',
    'Self-service',
    'Drop-off',
    'Pickup and delivery',
    'Recommend a service or suggest a correction',
    'Service shortcuts',
    'Provider',
    'Official service or source',
    'Directory',
  ],
  [
    'Serviços e soft landing no Uruguai',
    'Soft landing empresarial, apoio com residência, relocação, emprego, carros, pets e alimentação especial para se instalar no Uruguai.',
    'Lavanderias perto de você',
    'Busque no mapa por cidade e tipo de serviço. Confira os horários e o contato na ficha da empresa.',
    'Autosserviço',
    'Por encomenda',
    'Retirada e entrega',
    'Recomendar um serviço ou corrigir uma informação',
    'Atalhos de serviços',
    'Prestador',
    'Serviço ou fonte oficial',
    'Diretório',
  ],
] as const
const cities = ['Montevideo', 'Maldonado / Punta del Este', 'Colonia del Sacramento', 'Salto', 'Rivera']
const laundryQueries = ['lavandería autoservicio', 'lavandería por encargo', 'lavandería retiro y entrega']
const types = [
  ['provider', 'provider', 'official', 'internal'],
  ['provider', 'provider', 'provider', 'directory'],
  ['internal', 'directory', 'directory', 'directory'],
  ['provider', 'provider', 'provider', 'provider'],
  ['provider', 'provider', 'official', 'internal'],
  ['official', 'official', 'provider'],
]

type Props = { params: Promise<{ locale: string }> }
const language = (locale: string) => (({ es: 0, en: 1, pt: 2 }) as const)[arrivalLocale(locale)]

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const [title, intro] = copy[language(locale)]
  return pageSeo('/servicios', locale, title, intro)
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const index = language(locale)
  const [
    title,
    intro,
    laundry,
    mapNote,
    self,
    dropoff,
    delivery,
    recommend,
    shortcuts,
    provider,
    official,
    directory,
  ] = copy[index]
  const labels: Record<string, string> = { provider, official, directory }

  const t = (es: string, en: string, pt: string) => [es, en, pt][index]
  const sections = [
    [
      'mudanza',
      t('Llegar y radicarse', 'Moving to Uruguay', 'Chegada e residência'),
      ['softlanding-residencias', 'softlanding-relocacion', 'softlanding'],
    ],
    [
      'casa',
      t('Vivienda y familia', 'Housing and family', 'Moradia e família'),
      ['vivienda', 'hogar', 'softlanding-colegios', 'mascotas'],
    ],
    [
      'profesion',
      t('Trabajo y empresas', 'Work and business', 'Trabalho e empresas'),
      [
        'buscar-trabajo',
        'softlanding-empleo',
        'softlanding-empresas',
        'softlanding-profesionales',
        'corporaciones',
      ],
    ],
    [
      'finanzas',
      t('Bancos y dinero', 'Banking and money', 'Bancos e dinheiro'),
      ['softlanding-bancos', 'dinero'],
    ],
    [
      'vida-diaria',
      t('Vida cotidiana', 'Everyday life', 'Dia a dia'),
      ['alimentacion', 'mandados', 'lavanderias'],
    ],
    [
      'movilidad',
      t('Transporte y tiempo libre', 'Transport and leisure', 'Transporte e lazer'),
      ['autos', 'comprar-auto', 'softlanding-integracion', 'turismo-rural'],
    ],
  ] as const
  const entries: Record<string, ReactNode> = {}
  function panel(id: string, title: string, body: ReactNode) {
    entries[id] = (
      <details className="service-entry" id={id} key={id}>
        <summary>{title}</summary>
        <div className="service-body">{body}</div>
      </details>
    )
  }
  entries['buscar-trabajo'] = (
    <a key="jobs" className="service-jump" href={localizeHref('/trabajo', locale)}>
      {t('Buscar trabajo', 'Find a job', 'Procurar emprego')} →
    </a>
  )
  entries.corporaciones = <CorporateLink key="company" locale={locale} />
  panel(
    'softlanding',
    t('Proveedores de softlanding', 'Soft landing providers', 'Empresas de soft landing'),
    <Softlanding locale={locale} />,
  )
  for (const category of categoriesFor(locale))
    panel(
      'softlanding-' + category.id,
      category.title[index],
      <Softlanding locale={locale} topic={category.id} />,
    )
  for (const row of topics) panel(row[0], row[index + 1], <Daily locale={locale} i={index} topic={row[0]} />)
  panel(
    'turismo-rural',
    ruralTourism.title[index],
    <>
      <p>{ruralTourism.description[index]}</p>
      <a href={ruralTourism.href} {...linkTarget(ruralTourism.href)}>
        {ruralTourism.action[index]} ↗
      </a>
      <SaveButton
        item={{ href: ruralTourism.href, title: 'Turismo Rural y Natural', kind: ruralTourism.title[index] }}
      />
      <NomadContact locale={locale} topic={ruralTourism.title[index]} />
    </>,
  )
  groups.forEach(([id, heading, description, links], groupIndex) =>
    panel(
      id,
      heading[index],
      <>
        <p>{description[index]}</p>
        <ul>
          <li>
            <a href={localizeHref('/ayuda-personalizada', locale)}>
              NomadUY · {['Ayuda personalizada', 'Personal support', 'Ajuda personalizada'][index]}
            </a>
          </li>
          {links.map(([name, destination], linkIndex) => {
            const href = destination.startsWith('/') ? localizeHref(destination, locale) : destination
            const label = labels[types[groupIndex][linkIndex]]
            return (
              <li key={href}>
                <a href={href} {...linkTarget(href)}>
                  {typeof name === 'string' ? name : name[index]}
                </a>
                {label && <small className="services-source">{label}</small>}
                <SaveButton
                  item={{
                    href: destination,
                    title: typeof name === 'string' ? name : name[index],
                    kind: heading[index],
                  }}
                />
              </li>
            )
          })}
        </ul>
        {id === 'dinero' && <UruguayXXI locale={locale} inline topics={['banks', 'insurance']} />}
        {id === 'vivienda' && <UruguayXXI locale={locale} inline topics={['housing', 'relocation']} />}
        {id === 'lavanderias' && (
          <>
            <h3>{laundry}</h3>
            <p>{mapNote}</p>
            <div className="services-cities">
              {cities.map((city) => (
                <details key={city}>
                  <summary>{city}</summary>
                  <ul>
                    {[self, dropoff, delivery].map((label, i) => {
                      const href =
                        'https://www.google.com/maps/search/?api=1&query=' +
                        encodeURIComponent(laundryQueries[i] + ' ' + city + ' Uruguay')
                      return (
                        <li key={label}>
                          <a href={href} {...linkTarget(href)}>
                            {label} ↗
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </details>
              ))}
            </div>
          </>
        )}
        <NomadContact locale={locale} topic={heading[index]} />
      </>,
    ),
  )
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </header>
      <main className="main-wrap arrival-wrap services-page">
        <ServiceAnchors />
        <nav className="service-menu" id="categorias" aria-label={shortcuts}>
          {sections.map(([id, title]) => (
            <a key={id} href={'#' + id}>
              {title} <span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
        <div className="service-tools" id="instalarse" style={{scrollMarginTop:94}}>
          <a href={localizeHref('/ayuda-personalizada', locale)}>
            NomadUY · {t('Ayuda personalizada', 'Personal support', 'Ajuda personalizada')} →
          </a>
          <a href={localizeHref('/guias#instalarse', locale)}>
            {t('Ver todas las guías', 'Browse all guides', 'Ver todos os guias')} →
          </a>
        </div>
        {sections.map(([id, title, ids]) => (
          <section className="service-group" key={id} id={id}>
            <details className="topic-fold"><summary><h2>{title}</h2></summary><header>
              <a href="#categorias" aria-label={shortcuts}>
                {t('Categorías', 'Categories', 'Categorias')} ↑
              </a>
            </header>
            {ids.map((key) => entries[key])}
          </details></section>
        ))}
        <NomadContact locale={locale} topic={softlandingCopy.title[index]} featured />
        <p>
          <a href={localizeHref('/comunidad#recomendar', locale)}>{recommend} →</a>
        </p>
      </main>
      <Footer />
    </>
  )
}
