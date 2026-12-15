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
    'montevideo atlantida',
    'ciudad-vieja-puerto ruta-del-vino-canelones santiago-vazquez-humedales costa-de-oro-atlantida',
  ],
  [
    'este',
    ['Este', 'East', 'Leste'],
    [
      'De las sierras de Lavalleja y Maldonado a la costa de Rocha y la Quebrada de los Cuervos.',
      'From the hills of Lavalleja and Maldonado to the Rocha coast and Quebrada de los Cuervos.',
      'Das serras de Lavalleja e Maldonado ao litoral de Rocha e à Quebrada de los Cuervos.',
    ],
    'este-costa-de-rocha punta-del-este piriapolis la-paloma minas sierras-de-rocha aigua',
    'punta-del-este-jose-ignacio cabo-polonio punta-del-diablo lavalleja-villa-serrana-grutas quebrada-de-los-cuervos vino-olivos-maldonado senderos-arequita-minas la-paloma-la-pedrera-laguna aigua-sierra-carape chuy-san-miguel-frontera',
  ],
  [
    'centro-sur',
    ['Centro Sur', 'South Central', 'Centro-Sul'],
    [
      'Pueblos ferroviarios, queserías y patrimonio entre San José, Colonia, Flores, Florida y Durazno.',
      'Railway towns, cheesemakers and historic sites across San José, Colonia, Flores, Florida and Durazno.',
      'Vilas ferroviárias, queijarias e patrimônio em San José, Colonia, Flores, Florida e Durazno.',
    ],
    'centro-sur mal-abrigo colonia-del-sacramento',
    'quesos-colonia-suiza colonia-del-sacramento',
  ],
  [
    'litoral',
    ['Litoral', 'Western riverside', 'Litoral'],
    [
      'Termas de Salto y Paysandú, humedales del río Uruguay y pueblos ribereños hasta Carmelo.',
      'Hot springs in Salto and Paysandú, Uruguay River wetlands and riverside towns down to Carmelo.',
      'Termas de Salto e Paysandú, áreas úmidas do rio Uruguai e cidades ribeirinhas até Carmelo.',
    ],
    'litoral-norte litoral-sur salto mercedes fray-bentos san-javier colonia-del-sacramento',
    'termas-de-salto paysandu-termas-litoral montes-del-queguay-guichon san-javier-nuevo-berlin-farrapos mercedes-villa-soriano-nautica fray-bentos-puente-argentina salto-concordia-frontera carmelo-bodegas colonia-del-sacramento',
  ],
  [
    'norte',
    ['Norte', 'North', 'Norte'],
    [
      'Senderos del Valle del Lunarejo, frontera con Brasil y murales de San Gregorio de Polanco.',
      'Valle del Lunarejo trails, the Brazilian border and the murals of San Gregorio de Polanco.',
      'Trilhas do Valle del Lunarejo, fronteira com o Brasil e murais de San Gregorio de Polanco.',
    ],
    'norte rivera melo san-gregorio-de-polanco',
    'villa-pancha-lunarejo valle-del-lunarejo san-gregorio-murales-rio rio-branco-jaguarao-frontera',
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
  return (
    <section className="discovery-section" id="regiones">
      <details className="topic-fold"><summary><h2>
          {t('Descubrí Uruguay por región', 'Explore Uruguay by region', 'Descubra o Uruguai por região')}
        </h2></summary><header className="discovery-heading">
        <p>
          {t(
            'Elegí una de las cinco regiones de Uruguay Sorprende para ver las fichas y rutas de NomadUY. Colonia del Sacramento aparece en dos regiones para combinar recorridos.',
            'Choose one of the five Uruguay Sorprende regions for NomadUY destinations and routes. Colonia del Sacramento appears in two regions to help you combine trips.',
            'Escolha uma das cinco regiões do Uruguay Sorprende para ver os destinos e roteiros do NomadUY. Colonia del Sacramento aparece em duas regiões para combinar passeios.',
          )}
        </p>
      </header>
      <div className="region-list">
        {regions.map(([key, title, intro, locations, itineraries]) => {
          const url = 'https://uruguaynatural.com/es/lugares-para-ir-region-' + key + '/'
          return (
            <details className="service-entry" key={key} id={'region-' + key}>
              <summary>
                <span>
                  {title[i]}
                  <small>{intro[i]}</small>
                </span>
              </summary>
              <div className="service-body">
                <h3>{t('Destinos de NomadUY', 'NomadUY destinations', 'Destinos do NomadUY')}</h3>
                <div className="business-links">
                  {places
                    .filter((p) => locations.split(' ').includes(p.slug.current))
                    .map((p) => (
                      <a key={p._id} href={localizeHref('/vivir/lugares/' + p.slug.current, locale)}>
                        {p.title} →<small>{p.tagline}</small>
                      </a>
                    ))}
                </div>
                <h3>{t('Recorridos de NomadUY', 'NomadUY itineraries', 'Roteiros do NomadUY')}</h3>
                <div className="business-links">
                  {routes
                    .filter((r) => itineraries.split(' ').includes(r.slug?.current))
                    .map((r) => (
                      <a
                        key={r._id}
                        href={localizeHref(
                          '/conocer-uruguay?ruta=' + encodeURIComponent(r.slug.current),
                          locale,
                        )}
                      >
                        {r.title} →
                      </a>
                    ))}
                </div>
                <div className="discovery-actions">
                  <a href={url} {...linkTarget(url)}>
                    Uruguay Sorprende · {title[i]} ↗
                  </a>
                </div>
              </div>
            </details>
          )
        })}
      </div>
      <div className="discovery-actions">
        <a href={campaign} {...linkTarget(campaign)}>
          Uruguay Sorprende ↗
        </a>
        <a href={map} {...linkTarget(map)}>
          {t('Mapa del Ministerio de Turismo', 'Ministry of Tourism map', 'Mapa do Ministério do Turismo')} ↗
        </a>
      </div>
    </details></section>
  )
}
