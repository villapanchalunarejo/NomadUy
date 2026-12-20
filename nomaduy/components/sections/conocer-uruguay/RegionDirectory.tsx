import RegionBrowser from './RegionBrowser'
import photos from '@/lib/editorial-photos.json'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import type { Place } from '@/types/place'
import type { Ruta } from '@/types'

const regions = [
  [
    'metropolitana',
    ['Metropolitana', 'Metropolitan region', 'Metropolitana'],
    [
      'Montevideo, bodegas de Canelones y playas de la Costa de Oro.',
      'Montevideo, Canelones wineries and Costa de Oro beaches.',
      'Montevidéu, vinícolas de Canelones e praias da Costa de Oro.',
    ],
    'montevideo atlantida ciudad-de-la-costa santa-lucia las-piedras',
    'ciudad-vieja-puerto ruta-del-vino-canelones santiago-vazquez-humedales costa-de-oro-atlantida melilla-chacras-humedales',
  ],
  [
    'este',
    ['Este', 'East', 'Leste'],
    [
      'De las sierras de Lavalleja y Maldonado a la costa de Rocha y la Quebrada de los Cuervos.',
      'From the hills of Lavalleja and Maldonado to the Rocha coast and Quebrada de los Cuervos.',
      'Das serras de Lavalleja e Maldonado ao litoral de Rocha e à Quebrada de los Cuervos.',
    ],
    'este-costa-de-rocha punta-del-este piriapolis la-paloma minas sierras-de-rocha aigua treinta-y-tres vergara rocha chuy la-pedrera punta-del-diablo maldonado san-carlos villa-serrana solis-de-mataojo',
    'punta-del-este-jose-ignacio cabo-polonio punta-del-diablo lavalleja-villa-serrana-grutas quebrada-de-los-cuervos vino-olivos-maldonado senderos-arequita-minas la-paloma-la-pedrera-laguna aigua-sierra-carape chuy-san-miguel-frontera lavalleja-geoparque-manantiales-serranos treinta-y-tres-quebrada-turismo-rural valentines-estancia-los-platanos valizas-cabalgatas-naturaleza pan-azucar-olivos-animas',
  ],
  [
    'centro-sur',
    ['Centro Sur', 'South Central', 'Centro-Sul'],
    [
      'Pueblos ferroviarios, queserías y patrimonio entre San José, Colonia, Flores, Florida y Durazno.',
      'Railway towns, cheesemakers and historic sites across San José, Colonia, Flores, Florida and Durazno.',
      'Vilas ferroviárias, queijarias e patrimônio em San José, Colonia, Flores, Florida e Durazno.',
    ],
    'centro-sur mal-abrigo colonia-del-sacramento nueva-helvecia colonia-valdense san-jose-de-mayo libertad florida sarandi-grande durazno sarandi-del-yi trinidad',
    'quesos-colonia-suiza colonia-del-sacramento trinidad-geoparque-grutas-palacio cardal-ruta-leche-tambo',
  ],
  [
    'litoral',
    ['Litoral', 'Western riverside', 'Litoral'],
    [
      'Termas de Salto y Paysandú, humedales del río Uruguay y pueblos ribereños hasta Carmelo.',
      'Hot springs in Salto and Paysandú, Uruguay River wetlands and riverside towns down to Carmelo.',
      'Termas de Salto e Paysandú, áreas úmidas do rio Uruguai e cidades ribeirinhas até Carmelo.',
    ],
    'litoral-norte litoral-sur salto mercedes fray-bentos san-javier colonia-del-sacramento paysandu guichon young nuevo-berlin dolores villa-soriano carmelo nueva-palmira',
    'termas-de-salto paysandu-termas-litoral montes-del-queguay-guichon san-javier-nuevo-berlin-farrapos mercedes-villa-soriano-nautica fray-bentos-puente-argentina salto-concordia-frontera carmelo-bodegas colonia-del-sacramento carmelo-bosque-turismo-rural',
  ],
  [
    'norte',
    ['Norte', 'North', 'Norte'],
    [
      'Senderos del Valle del Lunarejo, frontera con Brasil y murales de San Gregorio de Polanco.',
      'Valle del Lunarejo trails, the Brazilian border and the murals of San Gregorio de Polanco.',
      'Trilhas do Valle del Lunarejo, fronteira com o Brasil e murais de San Gregorio de Polanco.',
    ],
    'norte rivera melo san-gregorio-de-polanco artigas bella-union tranqueras minas-de-corrales tacuarembo paso-de-los-toros',
    'villa-pancha-lunarejo valle-del-lunarejo san-gregorio-murales-rio rio-branco-jaguarao-frontera tacuarembo-valle-eden artigas-safari-minero bella-union-triple-frontera rivera-livramento-destino-binacional minas-corrales-ruta-oro',
  ],
] as const
const campaign = 'https://uruguaynatural.com/es/uruguaysorprende/'
const map = 'https://uruguaynatural.com/es/destinos-regiones/'

export default function RegionDirectory({
  locale,
  places,
  routes,
}: {
  locale: string
  places: Place[]
  routes: Ruta[]
}) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const photoNames: Record<string,string>={metropolitana:'montevideo',este:'punta-diablo','centro-sur':'colonia',litoral:'mercedes',norte:'lunarejo'}
  const panels=regions.map(([key,title,intro,locations,itineraries])=>{
    const photo=photos.find(p=>p.name===photoNames[key])!
    return {
      key,title:title[i],intro:intro[i],
      image:{src:'/images/editorial/'+photo.name+'.jpg',alt:photo.labels[i],author:photo.author,source:photo.source,license:photo.license,licenseUrl:photo.licenseUrl},
      destinations:places.filter(p=>locations.split(' ').includes(p.slug.current)).map(p=>({title:p.title,summary:p.tagline,href:localizeHref('/vivir/lugares/'+p.slug.current,locale)})),
      routes:routes.filter(r=>itineraries.split(' ').includes(r.slug?.current)).map(r=>({title:r.title,href:localizeHref('/conocer-uruguay?ruta='+encodeURIComponent(r.slug.current),locale)})),
      official:'https://uruguaynatural.com/es/lugares-para-ir-region-'+key+'/',
    }
  })
  return <section className="discovery-section region-browser" id="regiones">
    <header className="region-browser-heading"><h2>{t('Uruguay, región por región','Uruguay, region by region','Uruguai, região por região')}</h2>
      <p>{t('Elegí una zona y encontrá destinos y recorridos para tu próxima salida.','Choose an area to find destinations and routes for your next trip.','Escolha uma região e encontre destinos e roteiros para sua próxima viagem.')}</p>
    </header>
    <RegionBrowser panels={panels} labels={{choose:t('Elegir región','Choose a region','Escolher região'),destinations:t('Lugares para conocer','Places to explore','Lugares para conhecer'),routes:t('Recorridos por la zona','Routes around the region','Roteiros pela região'),official:t('Más sobre esta región','More about this region','Mais sobre esta região')}}/>
    <footer className="region-browser-sources"><a href={campaign} {...linkTarget(campaign)}>Uruguay Sorprende</a><a href={map} {...linkTarget(map)}>{t('Mapa del Ministerio de Turismo','Ministry of Tourism map','Mapa do Ministério do Turismo')}</a></footer>
  </section>
}
