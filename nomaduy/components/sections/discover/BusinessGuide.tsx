import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import { categoriesFor } from '@/lib/softlanding'
import { officialResources } from '@/lib/uruguay-xxi'
const sectors = [
  [
    ['Agro y ganadería', 'Agriculture and livestock', 'Agricultura e pecuária'],
    [
      'Cultivos, carne y lácteos conectan productores, cooperativas y exportadores. Para probar una solución de riego o trazabilidad, buscá un establecimiento que pueda medir el resultado durante una campaña.',
      'Crops, meat and dairy connect farms, cooperatives and exporters. For an irrigation or traceability pilot, find a farm that can measure results over a season.',
      'Grãos, carne e leite conectam produtores, cooperativas e exportadores. Para testar irrigação ou rastreabilidade, procure uma propriedade que possa medir resultados durante uma safra.',
    ],
    'https://www.uruguayxxi.gub.uy/es/centro-informacion/articulo/informe-sector-ganadero-2024/',
  ],
  [
    ['Forestal y madera', 'Forestry and timber', 'Florestas e madeira'],
    [
      'La cadena va del vivero a la celulosa, los aserraderos y la construcción en madera. Identificá si tu cliente es el productor, el contratista de cosecha o la planta industrial.',
      'From nurseries to pulp mills, sawmills and timber construction, identify whether your customer is a grower, a harvesting contractor or a processing plant.',
      'De viveiros a fábricas de celulose, serrarias e construção em madeira, identifique se o cliente é o produtor, o prestador de serviços de colheita ou a indústria.',
    ],
    'https://www.uruguayxxi.gub.uy/es/centro-informacion/articulo/sector-forestal-en-uruguay/',
  ],
  [
    ['Servicios globales', 'Global services', 'Serviços globais'],
    [
      'Desde Uruguay se atienden operaciones regionales de compras, soporte, administración y análisis de datos. Definí los idiomas del equipo, los horarios de cobertura y los procesos que vas a gestionar.',
      'Teams in Uruguay handle regional procurement, support, administration and analytics. Specify working languages, coverage hours and processes you can manage.',
      'Equipes no Uruguai atendem compras, suporte, administração e análise de dados para a região. Defina idiomas, horários de atendimento e processos.',
    ],
    'https://www.uruguayxxi.gub.uy/es/centro-informacion/servicios-globales-2/',
  ],
  [
    ['Logística y distribución', 'Logistics and distribution', 'Logística e distribuição'],
    [
      'Puertos, depósitos y transporte terrestre conectan cadenas regionales. Para comparar operadores, cotizá el mismo recorrido con tiempos de despacho, almacenaje y entrega.',
      'Ports, warehouses and overland transport connect regional supply chains. Compare providers on the same route, including clearance, storage and delivery times.',
      'Portos, armazéns e transporte terrestre conectam cadeias regionais. Compare o mesmo trajeto considerando desembaraço, armazenagem e prazos de entrega.',
    ],
    'https://www.uruguayxxi.gub.uy/es/centro-informacion/articulo/uruguay-centro-logistico/',
  ],
  [
    [
      'Arquitectura, diseño e ingeniería',
      'Architecture, design and engineering',
      'Arquitetura, design e engenharia',
    ],
    [
      'Los estudios trabajan en proyectos locales y exportan diseño, visualización y modelado BIM. Para asociarte con un estudio, prepará ejemplos de entregables y definí quién coordina cada disciplina.',
      'Local firms work on domestic projects and export design, visualisation and BIM modelling. To partner with a studio, show sample deliverables and define who coordinates each discipline.',
      'Escritórios trabalham em projetos locais e exportam design, visualização e modelagem BIM. Mostre exemplos de entregas e defina quem coordena cada disciplina.',
    ],
    'https://www.uruguayxxi.gub.uy/es/centro-informacion/articulo/informe-del-sector-arquitectura-ingenieria-y-construccion/',
  ],
  [
    ['Tecnología y software', 'Technology and software', 'Tecnologia e software'],
    [
      'Hay empresas de producto y equipos de desarrollo para clientes internacionales. Si ofrecés software al agro, la banca o la logística, proponé una prueba con un problema concreto y una métrica de éxito.',
      'Product companies and development teams serve international clients. For agricultural, banking or logistics software, propose a pilot with a specific problem and a measurable outcome.',
      'Empresas de produto e equipes de desenvolvimento atendem clientes internacionais. Para software agrícola, bancário ou logístico, proponha um piloto com um problema concreto e uma meta mensurável.',
    ],
    'https://www.uruguayxxi.gub.uy/es/centro-informacion/articulo/sector-tic-en-uruguay/',
  ],
  [
    ['Biotecnología', 'Biotechnology', 'Biotecnologia'],
    [
      'El sector conecta investigación, salud, producción agropecuaria e industria. Universidades, centros de investigación e incubadoras pueden orientar la búsqueda de socios para validar una idea.',
      'The sector brings together research, healthcare, agriculture and industry. Universities, research centres and incubators can help identify partners to validate a business idea.',
      'O setor conecta pesquisa, saúde, agropecuária e indústria. Universidades, centros de pesquisa e incubadoras podem ajudar a encontrar parceiros para validar uma ideia.',
    ],
    'https://www.uruguayxxi.gub.uy/es/noticias/articulo/biotecnologia-en-uruguay-un-ecosistema-en-expansion-que-gana-atractivo-para-invertir/',
  ],
  [
    ['Producción audiovisual', 'Film and audiovisual production', 'Produção audiovisual'],
    [
      'Productoras y estudios ofrecen rodajes, animación y posproducción. Para pedir presupuesto indicá locaciones, días de filmación, equipo técnico y formatos de entrega.',
      'Production companies and studios offer filming, animation and post-production. Specify locations, shoot days, crew and final formats when asking for quotes.',
      'Produtoras e estúdios oferecem filmagem, animação e pós-produção. Informe locações, diárias, equipe e formatos de entrega ao pedir orçamentos.',
    ],
    'https://www.uruguayxxi.gub.uy/es/centro-informacion/articulo/business-case-audiovisual/',
  ],
  [
    ['Servicios financieros y fintech', 'Financial services and fintech', 'Serviços financeiros e fintech'],
    [
      'Bancos, empresas de pagos y proveedores tecnológicos trabajan en cobros, conciliación y gestión de riesgos. Definí qué parte del servicio prestaría tu empresa y consultá el alcance regulatorio antes de operar.',
      'Banks, payment firms and technology providers work on collections, reconciliation and risk management. Define your role and check regulatory requirements before launching.',
      'Bancos, empresas de pagamentos e fornecedores de tecnologia atuam em cobranças, conciliação e gestão de riscos. Defina seu papel e consulte as exigências regulatórias antes de operar.',
    ],
    'https://www.uruguayxxi.gub.uy/es/noticias/articulo/fintech-summit-2024-el-flujo-del-capital-hacia-el-pais-es-positivo-afirmo-presidente-de-la-camara-uruguaya-de-fintech/',
  ],
] as const
const zones = [
  [
    'Zona Franca del Plata',
    'Colonia del Sacramento',
    'https://www.gub.uy/ministerio-economia-finanzas/politicas-y-gestion/zona-franca-del-plata-sas',
  ],
  [
    'WTC Free Zone',
    'Montevideo · Buceo',
    'https://www.gub.uy/ministerio-economia-finanzas/zonas-francas/wtc-free-zone-sa',
  ],
  [
    'Aguada Park',
    'Montevideo · Aguada',
    'https://www.gub.uy/ministerio-economia-finanzas/zonas-francas/aguadapark-sa',
  ],
  ['Zonamerica', 'Montevideo · Ruta 8', 'https://www.gub.uy/ministerio-economia-finanzas/zonas-francas-pais'],
] as const
export default function BusinessGuide({ locale }: { locale: string }) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const resources = officialResources(locale)
  const local = (title: string, path: string) => (
    <a key={path} href={localizeHref(path, locale)}>
      {title} →
    </a>
  )
  const ext = (title: string, path: string) => (
    <a key={path} href={path} {...linkTarget(path)}>
      {title} ↗
    </a>
  )
  return (
    <div className="business-guide">
      <div className="discovery-actions">
        {local(
          t(
            'NomadUY · Asesoramiento personalizado',
            'NomadUY · Personal support',
            'NomadUY · Ajuda personalizada',
          ),
          '/ayuda-personalizada',
        )}
        {local(t('Ver todos los servicios', 'All services', 'Ver todos os serviços'), '/servicios')}
      </div>
      <details className="topic-fold" id="ecosistema">
        <summary>
          <h2>{t('Ecosistema emprendedor', 'Startup ecosystem', 'Ecossistema empreendedor')}</h2>
        </summary>
        <p>
          {t(
            'En Uruguay podés empezar con un Centro Pyme de ANDE para revisar tu modelo de negocio y tus costos. Si necesitás validar una innovación, las incubadoras de universidades y centros tecnológicos te conectan con mentores y posibles socios. Consultá los llamados de ANII y ANDE según la etapa de tu proyecto. Para exportar o instalar una operación regional, Uruguay XXI ofrece información sectorial y orientación al inversor.',
            'Start with an ANDE small business centre to review your business model and costs. University and technology incubators can connect you with mentors and partners to test an idea. Check ANII and ANDE programmes for your stage. Uruguay XXI provides market information and guidance for exporters and investors.',
            'Comece por um Centro Pyme da ANDE para revisar o modelo de negócio e os custos. Incubadoras de universidades e centros tecnológicos conectam você a mentores e parceiros para validar uma inovação. Consulte editais da ANII e da ANDE conforme a fase do projeto. O Uruguay XXI orienta exportadores e investidores.',
          )}
        </p>
        <div className="discovery-actions">
          {ext('ANDE', 'https://ande.org.uy/centros-pymes.html')}
          {ext('ANII', 'https://www.anii.org.uy/apoyos/emprendimientos/')}
          {ext('Uruguay Emprendedor', 'https://www.uruguayemprendedor.uy/')}
          {ext('Uruguay XXI · ' + resources.guide.title, resources.guide.href)}
        </div>
      </details>
      <details className="topic-fold" id="softlanding">
        <summary>
          <h2>
            {t(
              'Softlanding para instalarte y abrir tu empresa',
              'Soft landing for founders and their teams',
              'Soft landing para empreendedores e equipes',
            )}
          </h2>
        </summary>
        <div className="service-body">
          <p>
            {t(
              'Antes de abrir la empresa, definí dónde vas a facturar, si contratarás personal y qué domicilio fiscal necesitás. NomadUY puede coordinar una consulta contable y jurídica, la apertura, las gestiones bancarias y la llegada de tu familia o equipo.',
              'Before registering, decide where you will invoice clients, whether you will hire staff and what you need for a tax address. NomadUY can coordinate legal and accounting advice, company formation, banking and relocation for families or teams.',
              'Antes de abrir a empresa, defina onde vai faturar, se vai contratar e qual endereço fiscal precisa. O NomadUY pode coordenar assessoria contábil e jurídica, abertura da empresa, serviços bancários e mudança da família ou equipe.',
            )}
          </p>
          <div className="business-links">
            {local(
              t('Proveedores de softlanding', 'Soft landing providers', 'Fornecedores de soft landing'),
              '/servicios#softlanding',
            )}
            {categoriesFor(locale).map((item) => local(item.title[i], '/servicios#softlanding-' + item.id))}
            {local(t('Planes para empresas', 'Corporate plans', 'Planos empresariais'), '/corporaciones')}
            {local(
              t('Espacios de coworking', 'Coworking spaces', 'Espaços de coworking'),
              '/trabajo#coworks',
            )}
            {local(t('Buscar alquiler', 'Find a rental', 'Buscar aluguel'), '/servicios#vivienda')}
          </div>
        </div>
      </details>
      <details className="topic-fold" id="sectores">
        <summary>
          <h2>
            {t(
              'Industrias y oportunidades en Uruguay',
              'Industries and opportunities in Uruguay',
              'Setores e oportunidades no Uruguai',
            )}
          </h2>
        </summary>
        <div className="service-body discovery-grid">
          {sectors.map(([title, description, url]) => (
            <article key={url} className="discovery-card">
              <h4>{title[i]}</h4>
              <p>{description[i]}</p>
              <div className="discovery-actions">{ext('Uruguay XXI · ' + title[i], url)}</div>
            </article>
          ))}
        </div>
      </details>
      <details className="topic-fold" id="zonas-francas">
        <summary>
          <h2>
            {t(
              'Zonas francas de servicios globales',
              'Free zones for global services',
              'Zonas francas de serviços globais',
            )}
          </h2>
        </summary>
        <div className="service-body">
          <p>
            {t(
              'Para operar desde Colonia del Sacramento, considerá Zona Franca del Plata. En Montevideo, compará WTC Free Zone, Aguada Park y Zonamerica. Pedí una propuesta para la misma cantidad de puestos y revisá conectividad, acceso del equipo, costos y requisitos de usuario con cada operador y tus asesores.',
              'Consider Zona Franca del Plata in Colonia del Sacramento. In Montevideo compare WTC Free Zone, Aguada Park and Zonamerica. Request quotes for the same team size and review connectivity, commuting, costs and user requirements with each operator and your advisers.',
              'Em Colonia del Sacramento, considere a Zona Franca del Plata. Em Montevidéu, compare WTC Free Zone, Aguada Park e Zonamerica. Peça propostas para o mesmo número de postos e verifique conectividade, acesso, custos e requisitos com cada operador e seus assessores.',
            )}
          </p>
          <div className="business-links">
            {zones.map(([title, city, url]) => ext(title + ' · ' + city, url))}
          </div>
        </div>
      </details>
      <div className="discovery-actions">
        {['business', 'startups', 'finance', 'company', 'data'].map((k) =>
          ext(resources[k].title, resources[k].href),
        )}
      </div>
    </div>
  )
}
