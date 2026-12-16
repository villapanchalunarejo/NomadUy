import { supportPlans, options } from './personal-help'
import { education, educationTitle, educationLink, educationURL } from './education'
import { institutions } from './study'
import { sectors, zones } from './business-options'
import { groups } from './jobs'
import { dailyListings, cars, electric, topics } from './daily-options'
import { activities, creditTitle, benefits, planLabel } from './corporate'
import { stories } from './stories'
import { copy } from './emergencies'
import consulates from './foreign-consulates.json'
import { rows } from '../app/[locale]/comparar-paises/data'
import { tourism } from './discover'
import { discoveryCopy } from './discovery-copy'
import type { SearchItem } from './planner'
export function expandedCatalog(lang: 'es' | 'en' | 'pt') {
  const i = { es: 0, en: 1, pt: 2 }[lang]
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const list: SearchItem[] = []
  const add = (
    href: string,
    title: string,
    summary: string,
    keywords = '',
    kind = t('Guía', 'Guide', 'Guia'),
  ) => list.push({ href, title, summary, keywords, kind })
  const service = t('Servicio', 'Service', 'Serviço')
  const plans = {
    llamada: [
      t(
        'Pedí una llamada y coordiná el horario por correo o WhatsApp.',
        'Request a call and agree on a time by email or WhatsApp.',
        'Peça uma conversa e combine um horário por e-mail ou WhatsApp.',
      ),
      'llamada gratis 20 minutos veinte consulta agendar asesoramiento orientación videollamada free call 20 minutes consultation schedule ligação gratuita vinte minutos',
    ],
    exploracion: [
      t(
        'Recorré barrios, viviendas y colegios con NomadUY antes de mudarte.',
        'Visit neighborhoods, homes and schools before moving.',
        'Visite bairros, imóveis e escolas antes da mudança.',
      ),
      'visita exploratoria dos días 2 días tour explorar viaje previo conocer antes de venir scouting trip two days exploratory visit 2 days dois dias visita exploratória',
    ],
    acompanamiento: [
      t(
        'Dos horas de consultas semanales durante 90 días para organizar tu llegada e integración.',
        'Two hours of consultations per week for 90 days to help you settle in.',
        'Duas horas semanais de consultas por 90 dias para facilitar sua adaptação.',
      ),
      '90 días primeros tres meses noventa acompañamiento mudanza relocalización 2 horas semanales 90 days support three months relocation acompanhamento 90 dias três meses',
    ],
  }
  for (const key of Object.keys(plans) as Array<keyof typeof plans>) {
    const [summary, terms] = plans[key]
    add(
      '/servicios#' + key,
      supportPlans[key][i],
      summary,
      'NomadUY ' + terms + ' ' + supportPlans[key].join(' '),
      service,
    )
  }
  add(
    '/ayuda-personalizada#consulta',
    t('Formulario de contacto', 'Contact form', 'Formulário de contato'),
    t(
      'Elegí servicios para consultar con NomadUY.',
      'Select the services you need from NomadUY.',
      'Escolha serviços para consultar a NomadUY.',
    ),
    options.services.map((row) => row[i]).join(' ') + ' whatsapp email Camila',
    service,
  )
  add(
    '/estudiar#sistema-educativo',
    t('Sistema educativo', 'Education system', 'Sistema educacional'),
    educationTitle[i] + ' · ' + education[0][1][i],
    education.flatMap(([a, b]) => [a[i], b[i]]).join(' ') +
      ' ANEP matrícula inscripción escuela jardín bachillerato secundaria UTU liceo reválida escuelas públicas colegios privados',
  )
  add(educationURL, educationLink[i], educationTitle[i], 'MEC migrantes ANEP inscripción escolar')
  for (const x of institutions)
    add(
      x.url,
      x.name,
      x.info[i],
      x.places.join(' ') + ' ' + x.info.join(' '),
      t('Estudiar', 'Study', 'Estudar'),
    )
  for (const group of groups)
    for (const [name, href, ...details] of group)
      add(
        href,
        name,
        details[i],
        details.join(' ') + ' empleo trabajo vacantes jobs vagas',
        t('Trabajo', 'Jobs', 'Trabalho'),
      )
  for (const [id, ...labels] of topics)
    add(
      '/servicios#' + id,
      labels[i],
      t(
        'Opciones y contactos en Uruguay.',
        'Options and contacts in Uruguay.',
        'Opções e contatos no Uruguai.',
      ),
      labels.join(' ') +
        ' ' +
        (id === 'alimentacion'
          ? 'celiaquía celíacos vegano lactosa diabetes celiac gluten free'
          : id === 'mascotas'
            ? 'perros gatos guardería hotel canino pet sitter hospedagem'
            : 'nafta patente autos usados nuevos autoblog'),
      service,
    )
  dailyListings(i).forEach((items, j) =>
    items.forEach(([name, url, detail]) => add(url, name, detail, topics[j + 1].join(' '), service)),
  )
  add(
    '/vivir-en-uruguay/autos-y-electricos#calculadora-auto',
    t('Calculadora de gastos del auto', 'Car cost calculator', 'Calculadora de custos do carro'),
    t(
      'Patente, seguro, combustible y mantenimiento.',
      'Vehicle tax, insurance, fuel and maintenance.',
      'Imposto, seguro, combustível e manutenção.',
    ),
    'SUCIVE SOA costo mensual auto comprar ' + cars.map((x) => x[0]).join(' '),
  )
  add(
    '/vivir-en-uruguay/autos-y-electricos#electricos',
    topics[0][i + 1],
    service,
    'UTE te mueve cargadores carga estaciones recarga charging EV ' + electric.map((x) => x[0]).join(' '),
  )
  for (const [names, detail, href] of sectors)
    add(href, names[i], detail[i], names.join(' ') + ' industria sector Uruguay XXI')
  for (const [name, city, href] of zones)
    add(href, name, city, 'servicios globales free zone zona franca ' + city)
  add(
    '/emprender#zonas-francas',
    t('Zonas francas', 'Free trade zones', 'Zonas francas'),
    zones.map((z) => z[0]).join(' · '),
    'servicios globales Colonia WTC',
  )
  add(
    '/emprender#sectores',
    t('Industrias y sectores de Uruguay', 'Industries in Uruguay', 'Setores da economia uruguaia'),
    sectors.map((x) => x[0][i]).join(' · '),
    'agro ganadería forestal logística audiovisuales biotecnología arquitectura tecnología',
  )
  add(
    '/emprender#ecosistema',
    t('Ecosistema emprendedor', 'Startup ecosystem', 'Ecossistema empreendedor'),
    'ANDE · ANII · Uruguay XXI',
    'emprender startups incubadoras aceleradoras innovación',
  )
  add(
    '/corporaciones#creditos',
    creditTitle[i],
    benefits.map((a) => a[i]).join(' · '),
    'tickets beneficios créditos empleados RRHH benefits credits',
  )
  add(
    '/corporaciones#integracion',
    activities[0][i],
    activities.map((a) => a[i]).join(' · '),
    'corporaciones turismo interno integración socialización team building',
  )
  add(
    '/corporaciones#consulta',
    planLabel[i],
    t('Relocalización de equipos', 'Employee relocation', 'Realocação de equipes'),
    'recursos humanos RRHH HR empresa corporaciones',
  )
  copy[lang].cards.forEach(([title, desc], j) =>
    add(
      '/ayuda#emergencia-' + j,
      title,
      desc,
      'Emergencias Emergencies emergências ' +
        [
          '911 policía ambulancia',
          '0767 contención',
          'MIDES migrantes',
          'denuncia robo fraude',
          'violencia discriminación',
        ][j],
    ),
  )
  for (const x of consulates)
    add(
      x.href,
      x.name + ' · ' + t('Consulado', 'Consulate', 'Consulado'),
      copy[lang].consular,
      'pasaporte perdido embajada embassy passport passaporte',
    )
  for (const [name, href] of tourism) add(href, discoveryCopy(name, lang), 'Turisteando', 'turismo viaje app')
  for (const story of stories)
    add(story.href, story.title[i], 'Uruguay XXI', 'historias reales testimonios historias stories')
  const names = new Intl.DisplayNames([lang], { type: 'region' })
  add(
    '/comparar-paises',
    t('Comparar países', 'Compare countries', 'Comparar países'),
    'Uruguay',
    rows.map((r) => names.of(r[0])).join(' ') + ' Neway comparar impuestos calidad vida jubilados',
  )
  const guide = t('Guía de Uruguay', 'Uruguay guide', 'Guia do Uruguai')
  const pages = [
    ['/guias', 'Guías prácticas', 'Practical guides', 'Guias práticos', 'llegada documentación mudanza'],
    [
      '/guides/guia-' + lang + '.pdf',
      'Descargar guía gratuita',
      'Download the free guide',
      'Baixar guia gratuito',
      'PDF descarga download',
    ],
    [
      '/vivir',
      'Dónde vivir en Uruguay',
      'Where to live in Uruguay',
      'Onde morar no Uruguai',
      'barrios ciudades comparar elegir alquiler',
    ],
    [
      '/vivir#alojamiento',
      'Alojamiento temporal',
      'Temporary stays',
      'Hospedagem temporária',
      'hostels hoteles hospedaje',
    ],
    [
      '/conocer-uruguay',
      'Descubrir Uruguay',
      'Discover Uruguay',
      'Descobrir o Uruguai',
      'regiones destinos Uruguay Sorprende mintur',
    ],
    [
      '/conocer-uruguay#cafes',
      'Cafés lindos de Uruguay',
      'Cafés in Uruguay',
      'Cafés no Uruguai',
      'merienda café cafeterías coffee',
    ],
    [
      '/conocer-uruguay#agenda-interior',
      'Agenda del interior',
      'Events outside Montevideo',
      'Agenda do interior',
      'fiestas ferias festivales',
    ],
    [
      '/comunidad#unirme',
      'Sumate gratis a NomadUY',
      'Join NomadUY for free',
      'Participe da NomadUY',
      'comunidad inscripción registro suscripción newsletter',
    ],
    [
      '/comunidad#eventos',
      'Calendario de actividades',
      'Event calendar',
      'Calendário de eventos',
      'meetup encuentros comunidad',
    ],
    [
      '/comunidad#espectaculos',
      'Espectáculos y cartelera',
      'Shows and tickets',
      'Shows e ingressos',
      'teatro entradas cine música',
    ],
    [
      '/comunidad#recomendar',
      'Recomendá un lugar',
      'Recommend a place',
      'Recomende um lugar',
      'sugerencia recomendar corregir',
    ],
    [
      '/recursos#tramites-y-guias',
      'Trámites y guías',
      'Official procedures and guides',
      'Trâmites e guias',
      'documentos trámites',
    ],
    [
      '/mi-uruguay?favoritos=1',
      'Mis favoritos',
      'My saved list',
      'Meus favoritos',
      'guardados compartir favoritos',
    ],
    ['/explora', 'Explorá por tema', 'Explore by topic', 'Explore por tema', 'mapa directorio'],
  ]
  for (const [href, ...labels] of pages) add(href, labels[i], guide, labels.join(' '))
  return list
}
