import ServiceProcess from '@/components/structure/ServiceProcess'
import {structureText} from '@/lib/site-structure'
import {serviceInquiryHref} from '@/lib/service-inquiry'
import ServiceDirectory from '@/components/sections/servicios/ServiceDirectory'
import {Children,isValidElement} from 'react'
import HelpForm from '../ayuda-personalizada/HelpForm'
import '../ayuda-personalizada/help.css'
import PreviewCard from '@/components/ui/PreviewCard'
import { supportPlans } from '@/lib/personal-help'
import CorporateLink from '@/components/CorporateLink'
import Daily, { topics } from '@/components/sections/servicios/Daily'
import type { ReactNode } from 'react'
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
    'Servicios para instalarte en Uruguay',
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

function serviceText(node:ReactNode):string {
  if(typeof node==='string'||typeof node==='number')return String(node)
  return Children.toArray(node).map(child=>isValidElement<{children?:ReactNode}>(child)?serviceText(child.props.children):'').join(' ')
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
      'nomaduy',
      t('Acompañamiento de NomadUY', 'Support from NomadUY', 'Acompanhamento da NomadUY'),
      Object.keys(supportPlans),
    ],
    [
      'mudanza',
      t('Llegar y radicarse', 'Moving to Uruguay', 'Chegada e residência'),
      ['softlanding-residencias', 'softlanding-relocacion', 'softlanding'],
    ],
    [
      'casa',
      t('Vivienda y familia', 'Housing and family', 'Moradia e família'),
      ['vivienda', 'hogar', 'softlanding-colegios','salud', 'mascotas'],
    ],
    [
      'profesion',
      t('Trabajo y empresas', 'Work and business', 'Trabalho e empresas'),
      ['softlanding-empleo', 'softlanding-empresas', 'softlanding-profesionales', 'corporaciones'],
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
  function panel(id: string, title: string, body: ReactNode, preview?:string) {
    entries[id] = (
      <PreviewCard className="service-entry" id={id} key={id} preview={preview||serviceText(body)||t('Explorá opciones, requisitos y recursos para resolver este tema.','Explore options, requirements and resources for this topic.','Explore opções, requisitos e recursos sobre este tema.')}>
        <summary><span className="service-card-title">{title}</span><span className="service-card-toggle">{t("Ver detalle", "View details", "Ver detalhes")}</span></summary>
        <div className="service-body"><p className="service-kind">{id==='llamada'?t('Llamada inicial gratuita','Free initial call','Conversa inicial gratuita'):['dinero','lavanderias','softlanding','turismo-rural','mandados','alimentacion','autos','comprar-auto','hogar'].includes(id)?structureText('external',locale):structureText('paid',locale)}</p>{body}{!['llamada','exploracion','acompanamiento','salud','dinero','lavanderias','softlanding','turismo-rural','mandados','alimentacion','autos','comprar-auto','hogar'].includes(id)&&<div className="nomad-support-actions"><a data-button-kind="primary" href={serviceInquiryHref(locale,id,title)}>{t('Consultar por este servicio','Ask about this service','Consultar este serviço')}</a></div>}</div>
      </PreviewCard>
    )
  }
  const descriptions = {
    llamada: [
      t(
        'Contanos qué estás evaluando y qué dudas tenés. En 20 minutos te ayudamos a ordenar las prioridades de tu mudanza y a elegir el próximo paso.',
        'Tell us about your plans and questions. In 20 minutes, we’ll help you prioritize your move and decide what to do next.',
        'Conte seus planos e dúvidas. Em 20 minutos, ajudamos você a definir as prioridades da mudança e a escolher o próximo passo.',
      ),
      t(
        'Pedí la llamada en el formulario. Te escribimos por correo o WhatsApp para acordar día y hora.',
        'Request a call through the form. We’ll agree on a date and time by email or WhatsApp.',
        'Peça a conversa pelo formulário. Combinamos o dia e o horário por e-mail ou WhatsApp.',
      ),
    ],
    exploracion: [
      t(
        'Antes de mudarte, recorré con alguien de NomadUY la zona donde pensás vivir. Armamos el itinerario según tu presupuesto, tu rutina y las necesidades de tu familia.',
        'Explore your potential new home with a NomadUY guide before you move. We plan the itinerary around your budget, daily routine and family needs.',
        'Antes de se mudar, conheça a região com alguém da NomadUY. Montamos o roteiro de acordo com seu orçamento, sua rotina e as necessidades da família.',
      ),
      t(
        'Día 1 · Recorremos barrios, comparamos alquileres y probamos los trayectos al trabajo, al colegio o al centro.',
        'Day 1 · Tour neighborhoods, compare rents and try the commute to work, school or downtown.',
        'Dia 1 · Conhecemos os bairros, comparamos aluguéis e testamos os trajetos até o trabalho, a escola ou o centro.',
      ),
      t(
        'Día 2 · Visitamos viviendas, colegios o espacios de trabajo según tus intereses y la disponibilidad. Cerramos con una comparación de las opciones y los próximos pasos.',
        'Day 2 · Visit homes, schools or workspaces based on your interests and availability. We wrap up by comparing options and planning next steps.',
        'Dia 2 · Visitamos imóveis, escolas ou espaços de trabalho conforme seu interesse e a disponibilidade. No final, comparamos as opções e definimos os próximos passos.',
      ),
      t(
        'Te enviamos el recorrido y la cotización antes de reservar, con el detalle de los traslados y gastos incluidos.',
        'Before booking, you’ll receive the itinerary and a quote listing which transport and expenses are included.',
        'Antes da reserva, enviamos o roteiro e o orçamento com os deslocamentos e as despesas incluídas.',
      ),
    ],
    acompanamiento: [
      t(
        'Durante 90 días desde tu llegada a Uruguay, tenés 2 horas de consultas por semana con el equipo de NomadUY para resolver dudas y revisar avances.',
        'For 90 days after arriving in Uruguay, you get 2 hours of consultations each week with NomadUY to ask questions and review progress.',
        'Durante 90 dias a partir da chegada ao Uruguai, você tem 2 horas de consultas por semana com a NomadUY para tirar dúvidas e acompanhar o progresso.',
      ),
      t(
        'Primer mes · Armamos un plan de trámites y te orientamos sobre vivienda, salud, conectividad y apertura de cuentas.',
        'First month · We plan your paperwork and guide you through housing, healthcare, connectivity and opening a bank account.',
        'Primeiro mês · Organizamos os trâmites e orientamos sobre moradia, saúde, internet e abertura de conta bancária.',
      ),
      t(
        'Segundo mes · Te ayudamos a comparar proveedores y a encontrar colegios, actividades y encuentros para conocer gente.',
        'Second month · We help you compare providers and find schools, activities and meetups.',
        'Segundo mês · Ajudamos a comparar fornecedores e encontrar escolas, atividades e encontros para conhecer pessoas.',
      ),
      t(
        'Último mes · Revisamos los pendientes y armamos una agenda de próximos vencimientos y contactos útiles.',
        'Final month · We review outstanding tasks and put together a calendar of deadlines and a list of useful contacts.',
        'Último mês · Revisamos as pendências e organizamos uma agenda de prazos e contatos úteis.',
      ),
      t(
        'El plan se cotiza según tu caso. Los honorarios de terceros y las tasas de trámites se presupuestan aparte.',
        'We quote the plan based on your needs. Third-party fees and government charges are quoted separately.',
        'O valor depende das suas necessidades. Honorários de terceiros e taxas são orçados à parte.',
      ),
    ],
  }
  for (const slug of Object.keys(supportPlans) as Array<keyof typeof supportPlans>) {
    panel(
      slug,
      supportPlans[slug][index],
      <>
        {descriptions[slug].map((line) => (
          <p key={line}>{line}</p>
        ))}
        <div className="nomad-support-actions">
          <a data-button-kind="secondary" href={localizeHref('/servicios?servicio=' + slug + '#consulta', locale)}>
            {slug === 'llamada'
              ? t('Solicitar llamada gratuita', 'Request a free call', 'Pedir conversa gratuita')
              : t('Pedir una cotización', 'Request a quote', 'Pedir orçamento')}{' '}</a>
        </div>
      </>,
    )
  }
  panel('salud',t('Elegir cobertura médica','Choose health coverage','Escolher cobertura de saúde'),<>
  <p>{t('Te ayudamos a comparar sedes, cuotas, copagos y condiciones para tu familia. La decisión de afiliación corresponde al prestador.','We help compare locations, fees, copays and family coverage. Providers confirm enrollment.','Ajudamos a comparar unidades, mensalidades, coparticipações e condições para a família. O prestador confirma a adesão.')}</p>
  <div className="services-shortcuts"><a data-button-kind="secondary" href={localizeHref('/servicios?servicio=salud#consulta',locale)}>{t('Consultar a NomadUY','Ask NomadUY','Consultar a NomadUY')}</a><a data-button-kind="secondary" href={localizeHref('/vivir/salud',locale)}>{t('Comparar opciones','Compare options','Comparar opções')}</a></div></>)
  panel("corporaciones", t("Servicios para empresas y equipos", "Services for companies and teams", "Serviços para empresas e equipes"), <CorporateLink locale={locale} />)
  panel(
    'softlanding',
    t('Proveedores de softlanding', 'Soft landing providers', 'Empresas de soft landing'),
    <Softlanding locale={locale} />,
    softlandingCopy.intro[index],
  )
  for (const category of categoriesFor(locale))
    panel(
      'softlanding-' + category.id,
      category.title[index],
      <Softlanding locale={locale} topic={category.id} />,
      category.description[index],
    )
  for (const row of topics) panel(row[0], row[index + 1], <Daily locale={locale} i={index} topic={row[0]} showContact={false} />)
  panel(
    'turismo-rural',
    ruralTourism.title[index],
    <>
      <p>{ruralTourism.description[index]}</p>
      <a href={ruralTourism.href} {...linkTarget(ruralTourism.href)}>
        {ruralTourism.action[index]}</a>
      <SaveButton
        item={{ href: ruralTourism.href, title: 'Turismo Rural y Natural', kind: ruralTourism.title[index] }}
      />

    </>,
  )
  groups.forEach(([id, heading, description, links], groupIndex) =>
    panel(
      id,
      heading[index],
      <>
        <p>{description[index]}</p>
        {id==='vivienda'&&<p><a href={localizeHref('/guias/encontrar-apartamento#garantias',locale)}>{t('Comparar garantías de alquiler','Compare rental guarantees','Comparar garantias de aluguel')}</a></p>}
        <ul>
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
                <PreviewCard key={city}>
                  <summary>{city}</summary>
                  <ul>
                    {[self, dropoff, delivery].map((label, i) => {
                      const href =
                        'https://www.google.com/maps/search/?api=1&query=' +
                        encodeURIComponent(laundryQueries[i] + ' ' + city + ' Uruguay')
                      return (
                        <li key={label}>
                          <a href={href} {...linkTarget(href)}>
                            {label}</a>
                        </li>
                      )
                    })}
                  </ul>
                </PreviewCard>
              ))}
            </div>
          </>
        )}
      </>,
    ),
  )
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <h1>{title}</h1>
          <p>{intro}</p><p>{t("La guía es gratuita. Si necesitás acompañamiento, podemos coordinar servicios pagos con presupuesto previo. Elegí una tarjeta para conocer las opciones y cómo consultar.", "The guide is free. If you need personal support, we can coordinate paid services with a quote agreed in advance. Open a card to explore the options and contact us.", "O guia é gratuito. Se precisar de acompanhamento, podemos coordenar serviços pagos com orçamento prévio. Abra um cartão para conhecer as opções e falar conosco.")}</p>
        </div>
      </header>
      <main className="main-wrap arrival-wrap services-page" id="categorias" aria-label={shortcuts}>
        <ServiceProcess locale={locale}/>
        <ServiceDirectory locale={locale} groups={sections.map(([id,title,ids])=>({id,title,theme:({nomaduy:'services',mudanza:'arrival',casa:'living',profesion:'work',finanzas:'resources','vida-diaria':'living',movilidad:'discover'} as const)[id],items:ids.filter(key=>entries[key]).map(key=>({id:key,search:serviceText(entries[key]),content:entries[key]}))}))}/>
        <section id="consulta" className="service-form-section"><h2>{t('Consultar por un servicio','Ask about a service','Consultar um serviço')}</h2><p>{t('Contanos qué necesitás. Te confirmamos el alcance, el precio y la disponibilidad antes de contratar.','Tell us what you need. We confirm scope, price and availability before booking.','Conte o que precisa. Confirmamos escopo, valor e disponibilidade antes da contratação.')}</p><HelpForm i={index}/></section>
        <p>
          <a href={localizeHref('/comunidad#recomendar', locale)}>{recommend}</a>
        </p>
      </main>
      <Footer />
    </>
  )
}
