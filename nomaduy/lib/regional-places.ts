import {withPlacePhoto} from './place-photos'
import {additionalPlaces} from './additional-places'
import { regionalReferences } from './regional-references'
import type { Place } from '@/types/place'
import { arrivalLocale } from '@/lib/arrival-links'
import { sanityFetch, placesQuery } from '@/lib/sanity'

const places = [
  [
    "atlantida",
    "Atlántida",
    "Canelones",
    [
      3,
      2,
      2
    ],
    "Costa de Oro, playa y arquitectura",
    "Gold Coast beaches and architecture",
    "Praias e arquitetura na Costa de Oro",
    "Recorré la rambla y acercate a El Águila, en Villa Argentina. Para una estadía larga, comprobá el ómnibus y el tiempo de traslado a Montevideo desde la dirección donde pensás alquilar.",
    "Walk the waterfront and visit El Águila in nearby Villa Argentina. For a longer stay, check buses and the commute to Montevideo from the address you are considering.",
    "Passeie pela orla e visite El Águila, na vizinha Villa Argentina. Para ficar mais tempo, confira os ônibus e o deslocamento a Montevidéu a partir do endereço do imóvel."
  ],
  [
    "piriapolis",
    "Piriápolis",
    "Maldonado",
    [
      3,
      3,
      2
    ],
    "Rambla, playa y cerros",
    "Waterfront, beaches and hills",
    "Orla, praia e morros",
    "Caminá por la rambla y subí al Cerro San Antonio. Si buscás un alquiler mensual, preguntá si la tarifa y la disponibilidad cambian en verano.",
    "Walk the waterfront and head up Cerro San Antonio. For a monthly rental, ask how availability and rates change in summer.",
    "Caminhe pela orla e suba o Cerro San Antonio. Para aluguel mensal, pergunte se a disponibilidade e o preço mudam no verão.",
    "https://maldonado.gub.uy/pagina/piriapolis"
  ],
  [
    "la-paloma",
    "La Paloma",
    "Rocha",
    [
      3,
      2,
      2
    ],
    "Playas atlánticas y el faro de Cabo Santa María",
    "Atlantic beaches and the Cabo Santa María lighthouse",
    "Praias atlânticas e o farol do Cabo Santa María",
    "Combiná el faro con las playas de la bahía o La Balconada. Si vas a trabajar desde ahí fuera del verano, probá la conexión del alojamiento y revisá qué servicios quedan cerca.",
    "Visit the lighthouse and the bay beaches or La Balconada. If you work remotely outside summer, test your accommodation’s internet and check which services are nearby.",
    "Visite o farol e as praias da baía ou La Balconada. Se for trabalhar fora do verão, teste a internet da hospedagem e veja quais serviços ficam perto.",
    "https://www.gub.uy/ministerio-defensa-nacional/sites/ministerio-defensa-nacional/files/2022-08/sugerencias%20fin%20de%20semana%2005%20de%20agosto.pub_.pdf"
  ],
  [
    "minas",
    "Minas",
    "Lavalleja",
    [
      2,
      3,
      3
    ],
    "Una base urbana para recorrer las sierras",
    "An urban base for exploring the hills",
    "Uma base urbana para explorar as serras",
    "Usá Minas como base para visitar Villa Serrana y las sierras de Lavalleja. Antes de alquilar en las afueras, confirmá cómo llegar al centro y qué cobertura de internet tiene el domicilio.",
    "Use Minas as a base for Villa Serrana and the Lavalleja hills. Before renting outside town, check connections to the centre and home internet coverage.",
    "Use Minas como base para visitar Villa Serrana e as serras de Lavalleja. Antes de alugar nos arredores, confira o acesso ao centro e a cobertura de internet."
  ],
  [
    "melo",
    "Melo",
    "Cerro Largo",
    [
      2,
      3,
      3
    ],
    "Capital departamental del noreste",
    "A regional capital in northeastern Uruguay",
    "Capital departamental no nordeste uruguaio",
    "Recorré el centro de Melo y, si querés conocer la frontera, planificá otra salida hacia Río Branco. Para instalarte, compará alquileres a distancia caminable de comercios y servicios.",
    "Explore central Melo and plan a separate outing to Río Branco if you want to visit the border. For a longer stay, compare rentals within walking distance of shops and services.",
    "Explore o centro de Melo e programe um passeio separado a Río Branco para conhecer a fronteira. Para morar, compare aluguéis perto de comércios e serviços."
  ],
  [
    "rivera",
    "Rivera",
    "Rivera",
    [
      2,
      4,
      4
    ],
    "Vida de frontera con Santana do Livramento",
    "Border life alongside Santana do Livramento",
    "Vida de fronteira com Santana do Livramento",
    "Empezá por la Plaza Internacional y reservá otra salida para el Valle del Lunarejo. Si vas a vivir cerca de la frontera, verificá cómo funciona el roaming de tu plan.",
    "Start at the International Square and plan a separate trip to Valle del Lunarejo. If you live near the border, check how roaming works on your mobile plan.",
    "Comece pela Praça Internacional e planeje outro passeio ao Vale do Lunarejo. Se for morar perto da fronteira, confira como funciona o roaming do seu plano."
  ],
  [
    "salto",
    "Salto",
    "Salto",
    [
      2,
      4,
      4
    ],
    "Ciudad del litoral y escapadas termales",
    "A riverside city with nearby hot springs",
    "Cidade do litoral com águas termais por perto",
    "Elegí entre alojarte en la ciudad o cerca de las termas del Daymán. Si vas sin auto, averiguá cómo llegar a las termas desde el alojamiento y cómo volver.",
    "Choose between staying in the city and near the Daymán hot springs. If you are travelling without a car, check the trip from your accommodation and the return option.",
    "Escolha entre ficar na cidade e perto das termas de Daymán. Se estiver sem carro, confira como ir e voltar das termas a partir da hospedagem.",
    "https://www.turismo.salto.gub.uy/"
  ],
  [
    "mercedes",
    "Mercedes",
    "Soriano",
    [
      2,
      3,
      3
    ],
    "Rambla y vida junto al río Negro",
    "Waterfront life on the Río Negro",
    "Orla e vida às margens do rio Negro",
    "Caminá por la rambla y recorré el centro. Para una estadía larga, compará un alquiler cerca de la costa con otro a distancia caminable de los servicios que usás a diario.",
    "Walk the waterfront and explore the town centre. For a longer stay, compare a riverside rental with one within walking distance of the services you use every day.",
    "Caminhe pela orla e visite o centro. Para ficar mais tempo, compare um aluguel perto do rio com outro a uma distância a pé dos serviços que você usa no dia a dia."
  ],
  [
    "fray-bentos",
    "Fray Bentos",
    "Río Negro",
    [
      2,
      3,
      3
    ],
    "Patrimonio industrial y costa del río Uruguay",
    "Industrial heritage and the Uruguay River",
    "Patrimônio industrial e costa do rio Uruguai",
    "Visitá el Paisaje Industrial y el Barrio Anglo; Las Cañas es otra salida cercana. Si venís por el puente desde Argentina, coordiná el traslado final hasta el alojamiento.",
    "Visit the Industrial Landscape and the Anglo neighbourhood; Las Cañas is another nearby outing. If arriving via the bridge from Argentina, arrange the last leg to your accommodation.",
    "Visite a Paisagem Industrial e o Bairro Anglo. Las Cañas é outro passeio próximo. Se vier pela ponte da Argentina, organize o último trecho até a hospedagem.",
    "https://destinorionegro.gub.uy/fray-bentos-2/"
  ],
  [
    "san-gregorio-de-polanco",
    "San Gregorio de Polanco",
    "Tacuarembó",
    [
      2,
      1,
      1
    ],
    "Murales y playas sobre el río Negro",
    "Murals and beaches on the Río Negro",
    "Murais e praias no rio Negro",
    "Empezá por las fachadas pintadas del Museo Abierto de Artes Visuales. Elegí algunas obras en el mapa del museo y seguí a pie hasta las playas del río Negro para ver el atardecer. Fuera del verano, confirmá los horarios de regreso antes de salir.",
    "Start with the painted façades of the open-air art museum. Pick a few works on the museum map, then walk down to the Río Negro beaches for sunset. Outside summer, check return transport in advance.",
    "Comece pelas fachadas pintadas do museu a céu aberto. Escolha algumas obras no mapa do museu e siga a pé até as praias do rio Negro para ver o pôr do sol. Fora do verão, confira os horários de volta.",
    "https://tacuaremboturismo.gub.uy/3dias-San-Gregorio-de-Polanco"
  ],
  [
    "san-javier", "San Javier", "Río Negro", [2, 1, 1],
    "Herencia rusa y humedales en Puerto Viejo",
    "Russian heritage and the wetlands at Puerto Viejo",
    "Herança russa e áreas úmidas em Puerto Viejo",
    "Buscá las huellas de la inmigración rusa en el pueblo y acercate al río Uruguay. En Puerto Viejo, junto a la entrada del camping, comienza un sendero hacia los Esteros de Farrapos. Consultá el estado del sendero antes de ir y llevá binoculares para observar aves.",
    "Explore the village’s Russian roots and walk down to the Uruguay River. A trail into the Esteros de Farrapos wetlands starts by the campsite entrance at Puerto Viejo. Ask about trail conditions before setting out and bring binoculars for birdwatching.",
    "Conheça a história da imigração russa no povoado e caminhe até o rio Uruguai. Em Puerto Viejo, a trilha para os Esteros de Farrapos começa na entrada do camping. Confira as condições da trilha e leve binóculos para observar aves.",
    "https://uruguaynatural.com/es/places/san-javier/"
  ],
  [
    "sierras-de-rocha", "Sierras de Rocha", "Rocha", [2, 1, 1],
    "Una escapada por la ruta 109 entre quebradas y arroyos",
    "A drive along Route 109 through valleys and streams",
    "Um passeio pela rota 109 entre vales e arroios",
    "Desde la ciudad de Rocha tomá la ruta 109 hacia el norte. A unos 10 km empieza el paisaje serrano. Reservá medio día para recorrerlo con calma y buscar ñandúes entre los pastizales. Para caminar por un establecimiento rural, coordiná el acceso con sus dueños.",
    "Follow Route 109 north from Rocha. The hills begin about 10 km out of town. Allow half a day for a leisurely drive and look for rheas in the grasslands. Arrange permission with the owners before walking on farmland.",
    "Saia da cidade de Rocha pela rota 109 rumo ao norte. A serra começa a cerca de 10 km. Reserve meio dia para percorrer o caminho com calma e observar emas nos campos. Para caminhar em propriedade rural, combine o acesso com os donos.",
    "https://turismorocha.gub.uy/atractivos/naturaleza/sierras-de-rocha"
  ],
  [
    "aigua", "Aiguá", "Maldonado", [2, 2, 1],
    "Casas históricas y las Grutas de Salamanca",
    "Historic houses and the Salamanca caves",
    "Casas históricas e as Grutas de Salamanca",
    "Caminá por el centro para ver las fachadas restauradas y hacé una pausa a orillas del arroyo Aiguá. Si vas a las Grutas de Salamanca, consultá los horarios del parque y organizá el traslado de ida y vuelta desde el pueblo.",
    "Walk through the centre to see restored façades and take a break beside the Aiguá stream. For a trip to the Salamanca caves, check park hours and arrange transport both ways from town.",
    "Passeie pelo centro para ver as fachadas restauradas e faça uma pausa à beira do arroio Aiguá. Para visitar as Grutas de Salamanca, confira os horários do parque e organize a ida e a volta a partir da cidade.",
    "https://maldonado.gub.uy/pagina/aigua"
  ],
  [
    "mal-abrigo", "Mal Abrigo", "San José", [2, 1, 1],
    "Un pueblo ferroviario para recorrer a pie",
    "A railway village to explore on foot",
    "Um povoado ferroviário para conhecer a pé",
    "Empezá en la antigua estación y recorré el parque ferroviario. Seguí los murales hasta el centro histórico y buscá el paseo artesanal. Si querés entrar al museo o sumarte a una visita guiada, revisá la agenda de Turismo de San José antes de viajar.",
    "Start at the old station and explore the railway park. Follow the murals into the historic centre and look for the craft stalls. Check the San José tourism calendar before travelling for a museum visit or guided tour.",
    "Comece na antiga estação e conheça o parque ferroviário. Siga os murais até o centro histórico e procure o passeio de artesanato. Para entrar no museu ou participar de uma visita guiada, confira antes a agenda de turismo de San José.",
    "https://servicios.sanjose.gub.uy/bus_turistico/"
  ]
 ,...additionalPlaces
] as const

export const featuredPlaceSlugs = places.map(([slug]) => slug)

export function regionalPlaces(locale: string): Place[] {
  const language = arrivalLocale(locale)
  return places.map(([slug, title, region, [costOfLiving, urbanRural, population], es, en, pt, esBody, enBody, ptBody, source]) => ({
    _id: 'regional-' + slug,
    slug: { current: slug },
    title,
    region,
    costOfLiving, urbanRural, population,
    tagline: { es, en, pt }[language],
    description: { es: esBody, en: enBody, pt: ptBody }[language],
    placeholderGradient: urbanRural <= 2 ? 'linear-gradient(140deg,#0b495c,#397c78)' : 'linear-gradient(140deg,#173760,#466788)',
    links: [{
      label: { es: 'Fuente turística oficial', en: 'Official tourism information', pt: 'Informação turística oficial' }[language],
      category: 'other' as const,
      url: source ?? 'https://uruguaynatural.com/es/destinos-regiones/',
    }],
  })).map(place => withPlacePhoto(withRegionalReferences(place, locale)))
}

export async function allPlaces(locale: string) {
  const existing = await sanityFetch<Place[]>(placesQuery, { locale })
  const bySlug = new Map(existing.map(place => [place.slug.current, place]))
  for (const place of regionalPlaces(locale)) {
    if (!bySlug.has(place.slug.current)) bySlug.set(place.slug.current, place)
  }
  return [...bySlug.values()].map(place => withPlacePhoto(withRegionalReferences(place, locale)))
}

function withRegionalReferences(original: Place, locale: string): Place {
  const extra = regionalReferences([original.title, original.region, original.slug.current].join(' '), locale)
  const place = { ...original, links: [...(original.links ?? []).filter(link => !extra.some(item => item.url === link.url)), ...extra.map(link => ({ ...link, category: 'other' as const }))] }
  if (!/lavalleja/i.test(place.region ?? '') && place.slug.current !== 'minas') return place
  const url = 'https://tito.gextuy.com'
  return { ...place, links: [...place.links.filter(link => link.url !== url), { label: { es: 'Conocé más sobre Lavalleja con Tito', en: 'Discover more about Lavalleja with Tito', pt: 'Conheça mais sobre Lavalleja com Tito' }[arrivalLocale(locale)], category: 'other' as const, url }] }
}
