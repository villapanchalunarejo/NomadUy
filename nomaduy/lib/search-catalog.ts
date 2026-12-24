import {stayGuides,stayPath,stayLanguage} from './stay-guides'
import {flavors} from '@/lib/flavors'
import { expandedCatalog } from './expanded-catalog'
import { studyTitle, studyIntro } from './study'
import {movingGuides,movingPath} from './moving-guides'
import { officialResources } from './uruguay-xxi'
import { softlandingCopy, softlandingProviders, categoriesFor, ruralTourism, nomadSupport } from './softlanding'
import { discoveryCopy } from './discovery-copy'
import { serviceGroups } from '@/lib/services'
import { sanityFetch, searchGuidesQuery, rutasQuery } from '@/lib/sanity'
import { allPlaces, featuredPlaceSlugs } from '@/lib/regional-places'
import { regionalRoutes } from '@/lib/regional-routes'
import { colivings } from '@/lib/colivings'
import * as directories from '@/lib/discover'
import type { Listing } from '@/lib/discover'
import type { GuideCard, Ruta } from '@/types'
import type { SearchItem } from '@/lib/planner'
import { arrivalLocale } from '@/lib/arrival-links'

const curated = [
 ['/partners',['Partners de NomadUY','NomadUY partners','Parceiros do NomadUY'],['Derivación de clientes, equipo local y catálogo de servicios en Uruguay.','Client referrals, local team and service catalogue in Uruguay.','Indicação de clientes, equipe local e catálogo de serviços no Uruguai.'],'partners partnership alianza agencias consultoras relocation residencia corporaciones empresas servicios contables juridicos parcerias referrals global mobility'],
 ['/corporaciones',['NomadUY para corporaciones','NomadUY for companies','NomadUY para empresas'],['Planes a medida para Recursos Humanos y equipos internacionales.','Tailored relocation plans for HR and international teams.','Planos sob medida para RH e equipes internacionais.'],'corporativo empresas extranjeros expatriados familias rrhh recursos humanos movilidad global relocation hr corporate companies expats realocação rh'],
 ['/comparar-paises', ['Comparar países para mudarte', 'Compare countries for your move', 'Comparar países para morar'], ['Uruguay y 15 alternativas según tu perfil.', 'Uruguay and 15 alternatives by profile.', 'Uruguai e 15 alternativas por perfil.'], 'comparador países mudarse vivir jubilados familia nómades impuestos neway retire digital nomads taxes comparar aposentados'],
 ['/conocer-uruguay#eduardo-batista', ['Contacto · Eduardo Batista', 'Contacto · Eduardo Batista', 'Contacto · Eduardo Batista'], ['Historias, paisajes y rincones poco conocidos de Uruguay con Eduardo y Patty. Bitácora gratuita y suscripción en su sitio.', 'Stories, landscapes and lesser-known places in Uruguay with Eduardo and Patty. Free newsletter and subscription on their website, in Spanish.', 'Histórias, paisagens e lugares pouco conhecidos do Uruguai com Eduardo e Patty. Newsletter gratuita e assinatura no site, em espanhol.'], 'Eduardo Batista Patty Patricia Colensky Contacto En la Ruta turismo naturaleza interior videos newsletter contactoeduardobatista'],
 ['/conocer-uruguay#apps-turismo', ['Guru’Guay · Guía de viaje', 'Guru’Guay · Travel guide', 'Guru’Guay · Guia de viagem'], ['Ideas para recorrer Uruguay.', 'Ideas for exploring Uruguay.', 'Ideias para explorar o Uruguai.'], 'GuruGuay Guru Guay Karen Higgs itinerarios turismo travel'],

 ['/recursos#videos-uruguay', ['Uruguay en video: vivir e invertir', 'Uruguay on video: living and investing', 'Uruguai em vídeo: morar e investir'], ['Cinco videos de Uruguay XXI sobre el país, su identidad y la inversión.', 'Five Uruguay XXI videos about the country, its identity and investment.', 'Cinco vídeos do Uruguay XXI sobre o país, sua identidade e investimento.'], 'videos vídeos YouTube Uruguay XXI Live in Uruguay Welcome Expo Dubai Why Invest investors certezas inversión investir vivir live identity'],
 ['/recursos#uruguay-xxi', ['Uruguay XXI por tema', 'Uruguay XXI by topic', 'Uruguay XXI por tema'], ['Guías, directorios e informes oficiales.', 'Official guides, directories and reports.', 'Guias, diretórios e relatórios oficiais.'], 'Uruguay XXI Uruguay 21 Live in Uruguay datos macro informes inversión relocation'],

 ['/sobre-nomad', ['Sobre NomadUY: guía gratuita y comunidad', 'About NomadUY: free guide and community', 'Sobre o NomadUY: guia gratuito e comunidade'], ['Quién mantiene el sitio y cómo contactarnos.', 'Who maintains the site and how to contact us.', 'Quem mantém o site e como entrar em contato.'], 'nomad nomaduy gratis gratuito free equipo team equipe contacto contact about sobre quienes somos quem somos who we are Juan Esteban Suarez Suárez fundador founder partners LinkedIn gestoría jurídica notarial inmobiliaria relocation hospitalidad softlanding'],
 ['/uruguay/viajar', ['Viajar a Uruguay', 'Travel to Uruguay', 'Viajar ao Uruguai'], ['Requisitos de entrada, presupuesto, alojamiento y paseos.', 'Entry requirements, budget, accommodation and things to do.', 'Requisitos de entrada, orçamento, hospedagem e passeios.'], 'viaje turismo viajar travel tourist holiday turismo ferias trip'],
 ['/uruguay/estadia-temporal', ['Vivir unos meses en Uruguay', 'Living in Uruguay short-term', 'Morar alguns meses no Uruguai'], ['Trabajo remoto, alquiler mensual y permanencia.', 'Remote work, monthly rentals and length of stay.', 'Trabalho remoto, aluguel mensal e permanência.'], 'nomada digital expat nomade remote months meses temporary'],
 ['/uruguay/mudarse', ['Mudarse a Uruguay', 'Moving to Uruguay', 'Mudar para o Uruguai'], ['Residencia, documentos y primeros pasos.', 'Residency, paperwork and first steps.', 'Residência, documentos e primeiros passos.'], 'mudarse mudar relocating moving immigration emigrar imigracao residencia'],
 ['/guias/primeras-48h#fase-2', ['Prex y Midinero', 'Prex and Midinero', 'Prex e Midinero'], ['Tarjetas prepagas y cómo solicitarlas.', 'Prepaid cards and how to apply.', 'Cartões pré-pagos e como solicitar.'], 'prex midinero banco tarjeta dinero money prepaid credit debit cartao prepago Argentina Uruguay Brasil Pix llave QR cross border cross-border transferencias internacionales transferencias transfronterizas international transfers pagamentos transfronteiricos'],
 ['/vivir#delivery', ['PedidosYa y Rappi', 'PedidosYa and Rappi', 'PedidosYa e Rappi'], ['Apps para pedir comida.', 'Food delivery apps.', 'Apps para pedir comida.'], 'comida delivery restaurante restaurantes food takeout entrega'],
 ['/estudiar#cursos-y-talleres', ['Idiomas, cursos y talleres', 'Languages, classes and workshops', 'Idiomas, cursos e oficinas'], ['Clases para aprender y conocer gente.', 'Classes to learn and meet people.', 'Aulas para aprender e conhecer pessoas.'], 'ingles portugues idiomas ceramica pintura musica cocinar clases cursos workshops cooking language'],
 ['/conocer-uruguay#apps-turismo', ['Turisteando y turismo rural', 'Turisteando and rural tourism', 'Turisteando e turismo rural'], ['Apps y recursos para explorar Uruguay.', 'Apps and resources to explore Uruguay.', 'Apps e recursos para explorar o Uruguai.'], 'turisteando turismo rural natural descubri montevideo'],
 ['/vivir#creadores', ['Uruguay en Instagram y TikTok', 'Uruguay on Instagram and TikTok', 'Uruguai no Instagram e TikTok'], ['Creadores que cuentan cómo es Uruguay.', 'Creators sharing life in Uruguay.', 'Criadores que mostram a vida no Uruguai.'], 'influencers instagram tiktok mateoexperience vivernouruguai viveremuruguai'],

 ['/llegada', ['Recién llegué', 'Just arrived', 'Acabei de chegar'], ['Organizá tus primeras semanas en Uruguay.', 'Plan your first weeks in Uruguay.', 'Organize suas primeiras semanas no Uruguai.'], 'arrival llegada chegada mascotas pets dog perro cachorro'],
 ['/llegada#colivings', ['Colivings y viviendas compartidas', 'Coliving and shared homes', 'Coliving e moradias compartilhadas'], ['Opciones de vivienda con comunidad.', 'Housing with a community.', 'Moradia com comunidade.'], 'alquiler mensual amueblado meses rental monthly housing aluguel mobiliado coliving'],
 ['/servicios#vivienda', ['Alquiler por mes y vivienda', 'Monthly rentals and housing', 'Aluguel mensal e moradia'], ['Portales, inmobiliarias y preguntas antes de reservar.', 'Portals, agencies and questions before booking.', 'Portais, imobiliárias e perguntas antes de reservar.'], 'Home2go relocalización relocation mudança dónde vivir alquiler temporal garantia deposito monthly rental furnished aluguel caução'],
 ['/vivir-en-uruguay/autos-y-electricos#electricos', ['Autos eléctricos y UTE Mueve','Electric cars and UTE Mueve','Carros elétricos e UTE Mueve'], ['Mapa de cargadores, tarifas y precios de autos.','Charging map, rates and car prices.','Mapa de carregadores, tarifas e preços de carros.'], 'auto electrico cargadores recarga nafta ute te mueve electric ev carros eletricos carga AC DC'],
 ['/explora#apps-transporte', ['Transporte en Uruguay', 'Transport in Uruguay', 'Transporte no Uruguai'], ['Ómnibus, viajes compartidos, taxis y alquiler de autos.', 'Buses, ridesharing, taxis and car rental.', 'Ônibus, caronas, táxis e aluguel de carros.'], 'sin auto sem carro without car transporte omnibus onibus bus'],
 ['/conocer-uruguay#sin-auto', ['Escapadas sin auto', 'Trips without a car', 'Passeios sem carro'], ['Ideas para recorrer Uruguay y comprobar el regreso.', 'Explore Uruguay and plan the return trip.', 'Explore o Uruguai e planeje a volta.'], 'pasear viajar sin auto sem carro without car bus'],
 ['/comunidad#conocer-gente', ['Encuentros y actividades', 'Meetups and activities', 'Encontros e atividades'], ['Encuentros, actividades y grupos.', 'Meetups, activities and groups.', 'Encontros, atividades e grupos.'], 'conocer gente meet people conhecer pessoas asados random amigos friends people amigos pessoas cenas idiomas deporte solo'],
 ['/ayuda#consulados', ['Consulados y embajadas', 'Consulates and embassies', 'Consulados e embaixadas'], ['Buscá asistencia consular por país.', 'Find consular assistance by country.', 'Busque assistência consular por país.'], 'passport pasaporte lost perdido embaixada embassy consulate'],
 ['/trabajo#coworks', ['Coworks', 'Coworking spaces', 'Coworkings'], ['Espacios para trabajar por localidad.', 'Workspaces by location.', 'Espaços de trabalho por localidade.'], 'trabajar remoto work cowork internet trabalhar'],
 ['/recursos#costo-de-vida', ['Costo de vida', 'Cost of living', 'Custo de vida'], ['Calculadora para planear tu presupuesto.', 'Calculator to plan your budget.', 'Calculadora para planejar seu orçamento.'], 'presupuesto budget custo costo money dinero'],
 ['/guias/primeras-48h#fase-1', ['Chip y eSIM', 'SIM and eSIM', 'Chip e eSIM'], ['Conexión al llegar y operadores de telefonía.', 'Getting connected and mobile providers.', 'Conexão na chegada e operadoras de celular.'], 'chip esim sim internet mobile celular'],
 ['/ayuda', ['Emergencias', 'Emergencies', 'Emergências'], ['Emergencias, apoyo a migrantes y denuncias.', 'Emergencies, migrant support and reporting.', 'Emergências, apoio a migrantes e denúncias.'], 'emergency help ayuda ajuda salud crisis'],
 ['/mi-uruguay#plan', ['Mi plan de mudanza', 'My Uruguay plan', 'Meu plano de mudança'],
  ['Ciudades, presupuesto y próximos pasos.', 'Cities, budget and next steps.', 'Cidades, orçamento e próximos passos.'],
  'plan personalizado mudanza moving relocation mudança presupuesto budget orçamento'],
 ['/emprender',['Emprender en Uruguay','Starting a business in Uruguay','Empreender no Uruguai'],['Sectores, zonas francas, apoyo y apertura de empresas.','Industries, free zones, support and company formation.','Setores, zonas francas, apoio e abertura de empresas.'],'ecosistema startup inversion ANDE ANII entrepreneur softlanding incubadoras'],
 ['/trabajo', ['Dónde buscar trabajo en Uruguay', 'Find a job in Uruguay', 'Onde procurar emprego no Uruguai'],
  ['Empleo por sector, proyectos freelance y sueldos de IT.', 'Jobs by industry, freelance projects and IT salaries.', 'Vagas por setor, projetos freelance e salários de TI.'],
  'empleo laboral vacantes CV jobs hiring work vagas emprego trabalho oportunidades Grupo Trabajo turismo hotelería gastronomía hospitality hotelaria gastronomia Nivela remuneraciones salarios sueldos salaries salários tecnología IT TI Get on Board AgroNexo agro Workana freelance Advice LALA Gallito Luis Buscojobs Computrabajo LinkedIn Vía Trabajo Uruguay Concursa'],
 ['/servicios', ['Servicios del día a día', 'Everyday services', 'Serviços do dia a dia'], ['Lavanderías, cajeros, trámites y servicios del hogar.', 'Laundry, ATMs, errands and home services.', 'Lavanderias, caixas e serviços para casa.'], 'lavanderia laundry banco atm cajero cambio currency'],
] as const

export async function searchCatalog(locale: string): Promise<SearchItem[]> {
 const i = { es: 0, en: 1, pt: 2 }[arrivalLocale(locale)]
 const kinds = [['Guía', 'Guide', 'Guia'], ['Lugar', 'Place', 'Lugar'], ['Ruta', 'Route', 'Roteiro'], ['Servicio', 'Service', 'Serviço']]
 const results = await Promise.allSettled([
   sanityFetch<(GuideCard & { body?: { children?: { text?: string }[]; markDefs?: { href?: string }[] }[] })[]>(searchGuidesQuery, { locale }),
   allPlaces(locale),
   sanityFetch<Ruta[]>(rutasQuery, { locale }),
 ])
 const guides = results[0].status === 'fulfilled' ? results[0].value : []
 const places = results[1].status === 'fulfilled' ? results[1].value : []
 const routes = results[2].status === 'fulfilled' ? results[2].value : []
 const catalog: SearchItem[] = curated.map(([href, titles, summaries, keywords]) => ({ href, title: titles[i], summary: summaries[i], keywords, kind: kinds[0][i] }))
 for(const g of stayGuides){const l=stayLanguage(locale);catalog.push({href:stayPath(g.slug),title:g.title[l],summary:g.intro[l],keywords:g.sections.map(s=>s.title[l]+' '+s.body[l]).join(' '),kind:kinds[0][i]})}
 catalog.push({href:'/estudiar',title:studyTitle[i],summary:studyIntro[i],keywords:'universidades estudiar Udelar UTEC ORT UCU UM UDE CLAEH UTU CFE INEFOP carreras educación study colleges cursos',kind:kinds[0][i]})
 for (const g of movingGuides) catalog.push({href:movingPath(g.slug),title:g.title[i],summary:g.intro[i],keywords:[g.keywords,...g.sections.flatMap(section=>[section.heading[i],section.body[i]]),...g.links.map(link=>link[0])].join(" "),kind:kinds[0][i]})
 catalog.push({ href: 'https://www.gub.uy/tramites/solicitud-ingreso-mascotas-uruguay', title: ['Venir con mascotas', 'Arriving with pets', 'Chegar com animais de estimação'][i], summary: ['Requisitos oficiales de ingreso de mascotas.', 'Official pet entry requirements.', 'Requisitos oficiais para entrada de animais.'][i], keywords: 'perro mascota gato cachorro dog pet pets animais', kind: kinds[0][i] })
 for (const { href, title, source, keywords } of Object.values(officialResources(locale))) {
   catalog.push({ href, title, summary: source, keywords, kind: kinds[0][i] })
 }
 for (const guide of guides.filter(guide => guide.status === 'ready' && !flavors.some(f=>f.slug===guide.slug.current) && !['encontrar-apartamento','salud-mutualistas'].includes(guide.slug.current))) catalog.push({ href: '/guias/' + guide.slug.current, title: guide.title, summary: guide.summary, keywords: [guide.tags?.join(' '), ...(guide.body?.flatMap(block => [...(block.children?.map(child => child.text ?? '') ?? []), ...(block.markDefs?.map(mark => mark.href ?? '') ?? [])]) ?? [])].join(' '), kind: kinds[0][i] })
 for (const place of places) catalog.push({ href: featuredPlaceSlugs.some(slug => slug === place.slug.current) ? '/vivir/lugares/' + place.slug.current : '/vivir?place=' + place.slug.current, title: place.title, summary: place.tagline, keywords: [place.region, JSON.stringify(place.facts ?? []), JSON.stringify(place.links ?? [])].join(' '), kind: kinds[1][i] })
 const routeMap = new Map([...routes, ...regionalRoutes(locale)].map(route => [route.slug.current, route]))
 for (const route of routeMap.values()) catalog.push({ href: '/conocer-uruguay?ruta=' + route.slug.current, title: route.title, summary: route.teaser ?? route.itinerary?.[0]?.content ?? '', keywords: [route.interestLabel, ...route.stops ?? [], ...route.itinerary?.map(day => day.content) ?? [], JSON.stringify([route.stayLinks, route.doLinks, route.eatLinks])].join(' '), kind: kinds[2][i] })
 for (const [id, titles, descriptions, links] of serviceGroups) {
   catalog.push({ href: '/servicios#' + id, title: titles[i], summary: descriptions[i], keywords: titles.join(' '), kind: kinds[3][i] })
   for (const [name, href] of links) catalog.push({
     href, title: typeof name === 'string' ? name : name[i], summary: descriptions[i],
     keywords: titles.join(' '), kind: kinds[3][i],
   })
 }
 const listings: Listing[] = [directories.cafes, directories.cowork, directories.social, directories.founders, directories.transport, directories.stays, directories.trips, directories.creators, directories.agenda, directories.interiorAgenda, directories.football].flat()
 const services: Listing[] = [...colivings(locale), ...listings]
 for (const item of services) {
   // Keep this registration link inside the community section only.
   if (item.href === 'https://asados.nomad.com.uy/') continue
   const href = item.href ?? (item.map ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(item.map) : undefined)
   if (href) catalog.push({ href, title: discoveryCopy(item.title, locale), summary: discoveryCopy(item.description, locale), keywords: [item.region, item.kind, item.description, discoveryCopy(item.kind, locale)].join(' '), kind: kinds[3][i] })
 }
 for (const [label, href] of Object.entries(directories.arrivalLinks)) {
   const names: Record<string, string> = { prex: 'Prex', midinero: 'Midinero', claroEsim: 'Claro eSIM', antel: 'Antel', tigo: 'Tigo', claro: 'Claro' }
   catalog.push({ href, title: names[label], summary: ['Trámite y requisitos en el sitio del proveedor.', 'Details and requirements on the provider’s site.', 'Informações e requisitos no site do prestador.'][i], keywords: 'chip esim sim celular movil tarjetas prepagas prepaid cartao internet', kind: kinds[3][i] })
 }
 catalog.push({href:'/ayuda-personalizada',title:nomadSupport.title[i],summary:nomadSupport.description[i]+' '+nomadSupport.terms[i],keywords:'ayuda personalizada formulario consulta personal support contato ajuda personalizada NomadUY servicio pago paid support WhatsApp info@nomad.com.uy '+nomadSupport.description.join(' '),kind:kinds[3][i]})
 catalog.push({href:'/servicios#turismo-rural',title:ruralTourism.title[i],summary:ruralTourism.description[i],keywords:'turismoruralynatural turismo rural natural campo naturaleza estancias cabalgatas senderismo aves bodegas',kind:kinds[3][i]})
 catalog.push({href:'/servicios#softlanding',title:softlandingCopy.title[i],summary:softlandingCopy.intro[i],keywords:'softlanding relocation relocacion relocalizacion empresas negocios business housing colegios schools escolas residencias trabajo bancos',kind:kinds[3][i]})
 for (const provider of softlandingProviders) catalog.push({href:provider.href,title:provider.name,summary:provider.description[i],keywords:'softlanding ' + provider.description.join(' '),kind:kinds[3][i]})
 for (const category of categoriesFor(locale)) {
   catalog.push({href:'/servicios#softlanding-'+category.id,title:category.title[i],summary:category.description[i],keywords:category.title.join(' '),kind:kinds[3][i]})
   for (const link of category.links) catalog.push({href:link.href,title:typeof link.title==='string'?link.title:link.title[i],summary:category.description[i],keywords:category.title.join(' '),kind:kinds[3][i]})
 }
 for(const item of expandedCatalog(arrivalLocale(locale))){
   if(item.href==='/guias/encontrar-apartamento'||item.href==='/guias/salud-mutualistas'){
     const idx=catalog.findIndex(entry=>entry.href===item.href)
     if(idx>=0){catalog[idx]=item;continue}
   }
   catalog.push(item)
 }
 const unique = new Map<string, SearchItem>()
 for (const item of catalog) {
   const previous = unique.get(item.href)
   unique.set(item.href, previous ? {
     ...previous, keywords: [previous.keywords, item.title, item.summary, item.keywords].join(' '),
   } : item)
 }
 return [...unique.values()]
}
