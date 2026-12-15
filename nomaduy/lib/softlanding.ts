import { relocationLinks } from './relocation-links'
export type SoftlandingText = readonly [string, string, string]
const t = (es: string, en: string, pt: string): SoftlandingText => [es, en, pt]
export const softlandingCopy = {
 title: t('Softlanding: instalate vos y tu empresa', 'Soft landing for you and your business', 'Soft landing para você e sua empresa'),
 intro: t('Apoyo para llegar, establecer un negocio y construir una vida en Uruguay. Elegí qué necesitás y encontrá empresas, fuentes oficiales y recursos de la comunidad.', 'Support for arriving, setting up a business and building a life in Uruguay. Find companies, official sources and community resources by what you need.', 'Apoio para chegar, abrir um negócio e construir uma vida no Uruguai. Encontre empresas, fontes oficiais e recursos da comunidade conforme sua necessidade.'),
 providers: t('Empresas para tu desembarco', 'Companies to support your arrival', 'Empresas para apoiar sua chegada'),
 visit: t('Ver empresa', 'Visit company', 'Conhecer empresa'),
 note: t('NomadUY es una guía gratuita. Los servicios de terceros pueden tener costo: consultá alcance, honorarios e idiomas directamente con cada empresa. Cada proveedor tiene una especialidad distinta; su inclusión no implica una alianza comercial ni garantiza resultados.', 'NomadUY is a free guide. Third-party services may charge fees: ask each company about scope, pricing and languages. Providers have different specialities; listing them does not imply a commercial partnership or guarantee results.', 'O NomadUY é um guia gratuito. Serviços de terceiros podem ser pagos: consulte escopo, honorários e idiomas com cada empresa. Os prestadores têm especialidades diferentes; a inclusão não implica parceria comercial nem garante resultados.'),
 arrival: t('Softlanding empresarial y personal', 'Business and personal soft landing', 'Soft landing empresarial e pessoal'),
}
export const softlandingProviders = [
 {name: 'Amigo Latam', href: 'https://amigolatam.com/', logo: '/logos/softlanding/amigo-icon.png', description: t('Expansión de negocios en América Latina: estrategia, contactos locales, constitución empresarial y formación de equipos.', 'Business expansion in Latin America: strategy, local connections, company formation and team building.', 'Expansão de negócios na América Latina: estratégia, contatos locais, constituição de empresas e formação de equipes.')},
 {name: 'Border Hub', href: 'https://borderhub.la/', logo: null, description: t('Softlanding y networking en la frontera Uruguay–Brasil. Conexiones empresariales, espacios de trabajo y agendas para internacionalización.', 'Soft landing and networking on the Uruguay–Brazil border. Business connections, workspaces and international expansion programmes.', 'Soft landing e networking na fronteira Uruguai–Brasil. Conexões empresariais, espaços de trabalho e agendas de internacionalização.')},
 {name: 'Fintrade', href: 'https://www.fintrade.com.uy/', logo: '/logos/softlanding/fintrade.png', description: t('Gestión y representación de empresas, comercio exterior, tesorería internacional y asesoramiento financiero.', 'Company management and representation, foreign trade, international treasury and financial advisory services.', 'Gestão e representação de empresas, comércio exterior, tesouraria internacional e assessoria financeira.')},
 {name: 'El Faro Advising', href: 'https://www.uruguayxxi.gub.uy/es/directorio-servicio/el-faro-advising/', logo: '/logos/softlanding/el-faro.png', description: t('Asesoramiento para establecer y operar empresas en Uruguay. Consultá su perfil y contacto en Uruguay XXI.', 'Advice on establishing and operating businesses in Uruguay. Find its profile and contact details in Uruguay XXI’s directory.', 'Assessoria para estabelecer e operar empresas no Uruguai. Consulte o perfil e o contato no diretório do Uruguay XXI.')},
] as const
export function categoriesFor(locale: string) {
 const urls = relocationLinks(locale)
 return [
 {id:'residencias', title:t('Residencias y visas', 'Residency and visas', 'Residência e vistos'), description:t('Asistencia con documentación, traducciones y seguimiento de trámites. La residencia legal y la fiscal son procesos distintos: definí qué necesitás antes de contratar.', 'Help with documents, translations and application follow-up. Legal residency and tax residency are different processes: clarify what you need before hiring support.', 'Apoio com documentos, traduções e acompanhamento de processos. Residência legal e residência fiscal são processos diferentes: defina sua necessidade antes de contratar.'), links:[
  {title:t('Guía de visas y residencia','Visas and residency guide','Guia de vistos e residência'),href:'/guias/legal-visas'},
  {title:t('Residencia legal · trámite oficial', 'Legal residency · official process', 'Residência legal · procedimento oficial'),href:'https://www.gub.uy/tramites/residencia-legal-permanente'},
  {title:t('Residencia fiscal · DGI', 'Tax residency · DGI', 'Residência fiscal · DGI'),href:'https://www.gub.uy/direccion-general-impositiva/tematica/residencia-fiscal'},
  {title:'Uruguay Relocation',href:'https://www.uruguayrelocation.uy/'},
 ]},
 {id:'relocacion',title:t('Relocación: vivienda, colegios y familia', 'Relocation: housing, schools and family', 'Relocação: moradia, escolas e família'),description:t('Orientación de barrios, búsqueda de vivienda temporal o permanente, colegios, salud y mudanza. Consultá cobertura en tu ciudad, cupos escolares y qué incluye el acompañamiento.', 'Neighbourhood orientation, temporary or permanent housing, schools, healthcare and moving support. Ask about coverage in your city, school places and what is included.', 'Orientação sobre bairros, moradia temporária ou permanente, escolas, saúde e mudança. Consulte a cobertura na sua cidade, vagas escolares e o que está incluído.'),links:[
  {title:'RP Relocation',href:'https://www.rp-relocation.uy/servicios.html'},
  {title:t('Haven · Barrios y colegios','Haven · Neighbourhoods and schools','Haven · Bairros e escolas'),href:'https://uruguayhaven.com/'},
  {title:t('LARM · Asistencia a expatriados','LARM · Expat assistance (ES)','LARM · Apoio a expatriados (ES)'),href:'https://www.uruguayxxi.gub.uy/es/directorio-servicio/larm/'},
  {title:t('Relocation to Uruguay | neo · Plan de mudanza','Relocation to Uruguay | neo · Moving plan (ES)','Relocation to Uruguay | neo · Plano de mudança (ES)'),href:'https://www.uruguayxxi.gub.uy/es/directorio-servicio/relocation-to-uruguay-neo/'},
  {title:t('Uruvan Transport · Mudanzas internacionales','Uruvan Transport · International moves (ES)','Uruvan Transport · Mudanças internacionais (ES)'),href:'https://www.uruguayxxi.gub.uy/es/directorio-servicio/uruvan-transport/'},
  {title:t('Vivienda e inmobiliarias', 'Housing and real estate agencies', 'Moradia e imobiliárias'),href:'/servicios#vivienda'},
  {title:t('Buscar colegio','Finding a school','Encontrar uma escola'),href:'/servicios#softlanding-colegios'},
  {title:'Uruguay Relocation',href:'https://www.uruguayrelocation.uy/relocations.html'},
  {title:t('Sierra Atlántica · Relocalización individual y familiar','Sierra Atlántica · Individual and family relocation','Sierra Atlántica · Realocação individual e familiar (ES)'),href:urls.sierra},
  {title:t('Sierra Atlántica en Uruguay XXI','Sierra Atlántica on Uruguay XXI (ES)','Sierra Atlántica no Uruguay XXI (ES)'),href:'https://www.uruguayxxi.gub.uy/es/directorio-servicio/sierra-atlantica/'},
  {title:t('Guru’Guay · Consultas privadas para mudarte a Uruguay','Guru’Guay · Private consultations on moving to Uruguay','Guru’Guay · Consultas sobre mudança para o Uruguai (ES)'),href:urls.guruConsult},
 ]},
 {id:'colegios',title:t('Buscar colegio','Finding a school','Encontrar uma escola'),description:t('Contanos en qué zona vas a vivir, el nivel educativo y los idiomas que buscás. Confirmá los cupos con cada centro.', 'Tell us your neighbourhood, the grade level and preferred languages. Check availability with each school.', 'Conte em qual bairro vai morar, a etapa escolar e os idiomas de preferência. Confirme as vagas com cada escola.'),links:[
  {title:t('Haven · Orientación y coordinación con colegios','Haven · School guidance and coordination','Haven · Orientação e contato com escolas'),href:'https://uruguayhaven.com/'},
  {title:t('Mapa de centros educativos · ANEP','School map · ANEP','Mapa de escolas · ANEP'),href:'https://sig.anep.edu.uy/siganep'},
 ]},
 {id:'empresas',title:t('Abrir una empresa','Setting up a company','Abrir uma empresa'),description:t('Contanos qué actividad vas a desarrollar y si vas a tener socios o personal. Te ayudamos a encontrar apoyo contable y jurídico.', 'Tell us what your business will do and whether you plan to have partners or employees. We can help you find accounting and legal support.', 'Conte qual será a atividade da empresa e se terá sócios ou funcionários. Ajudamos a encontrar apoio contábil e jurídico.'),links:[
  {title:t('Recursos para emprender','Resources for founders','Recursos para empreender'),href:'/emprender'},
 ]},
 {id:'profesionales',title:t('Servicios contables, jurídicos y notariales', 'Accounting, legal and notarial services', 'Serviços contábeis, jurídicos e notariais'),description:t('Encontrá profesionales para empresas, contratos, impuestos y documentación notarial. Pedí una propuesta por escrito con alcance, honorarios y responsables de cada tarea.', 'Find professionals for business setup, contracts, taxes and notarial documents. Request a written proposal covering scope, fees and who handles each task.', 'Encontre profissionais para empresas, contratos, impostos e documentos notariais. Peça uma proposta por escrito com escopo, honorários e responsáveis por cada etapa.'),links:[
  {title:t('Directorio de servicios al inversor · Uruguay XXI', 'Investor services directory · Uruguay XXI', 'Diretório de serviços ao investidor · Uruguay XXI'),href:'https://www.uruguayxxi.gub.uy/es/directorio-servicios/'},
  {title:t('Apoyo para emprender', 'Support for entrepreneurs', 'Apoio para empreender'),href:'/emprender'},
 ]},
 {id:'empleo',title:t('Reinserción laboral', 'Getting back into work', 'Reinserção no mercado de trabalho'),description:t('Recursos para orientar tu búsqueda, adaptar el CV y encontrar capacitación y oportunidades. Si tu profesión lo requiere, revisá el reconocimiento del título antes de postularte.', 'Resources for planning your job search, adapting your CV and finding training and opportunities. For regulated professions, check qualification recognition before applying.', 'Recursos para orientar sua busca, adaptar o currículo e encontrar capacitação e oportunidades. Em profissões regulamentadas, verifique o reconhecimento do diploma antes de se candidatar.'),links:[
  {title:t('Ofertas de empleo y salarios','Job listings and salaries','Vagas e salários'),href:'/trabajo'},
  {title:t('Capacitación e INEFOP','Training and INEFOP','Capacitação e INEFOP'),href:'/estudiar#formacion'},
 ]},
 {id:'integracion',title:t('Eventos sociales de integración', 'Social events to settle in', 'Eventos sociais de integração'),description:t('Conocé personas con cenas compartidas, actividades, idiomas, talleres y encuentros de comunidad. Explorá la agenda y confirmá ciudad, fecha e inscripción con cada organizador.', 'Meet people through shared dinners, activities, language exchanges, workshops and community gatherings. Check the city, date and registration with each organiser.', 'Conheça pessoas em jantares, atividades, encontros de idiomas, oficinas e eventos da comunidade. Confirme cidade, data e inscrição com cada organizador.'),links:[
  {title:t('Conocer gente y actividades', 'Meet people and find activities', 'Conhecer pessoas e atividades'),href:'/comunidad#conocer-gente'},
  {title:t('Idiomas y talleres', 'Languages and workshops', 'Idiomas e oficinas'),href:'/estudiar#cursos-y-talleres'},
  {title:t('Agenda de espectáculos', 'Events and entertainment', 'Agenda de espetáculos'),href:'/comunidad#espectaculos'},
 ]},
 {id:'bancos',title:t('Apoyo con bancos y sistema financiero', 'Help with banking and finances', 'Apoio com bancos e sistema financeiro'),description:t('Orientación sobre cuentas, pagos, transferencias y necesidades financieras de personas o empresas. Confirmá requisitos y costos con la entidad; la aprobación de una cuenta corresponde al banco.', 'Guidance on accounts, payments, transfers and personal or business financial needs. Confirm requirements and fees with the institution; account approval is the bank’s decision.', 'Orientação sobre contas, pagamentos, transferências e necessidades financeiras pessoais ou empresariais. Confirme requisitos e tarifas com a instituição; a aprovação da conta cabe ao banco.'),links:[
  {title:'Fintrade',href:'https://www.fintrade.com.uy/'},
  {title:t('Cajeros, cambio y tarjetas', 'ATMs, currency exchange and cards', 'Caixas eletrônicos, câmbio e cartões'),href:'/servicios#dinero'},
  {title:'Banco Central del Uruguay',href:'https://www.bcu.gub.uy/'},
 ]},
] as const
}
export const softlandingCategories = categoriesFor('es')

export const ruralTourism = {
 href:'https://turismoruralynatural.uy/',
 title:t('Uruguay más allá de lo obvio', 'Uruguay beyond the obvious', 'Uruguai além do óbvio'),
 description:t('Descubrí Turismo Rural y Natural: estancias, alojamientos de campo, cabalgatas, senderismo, avistamiento de aves, bodegas y experiencias gastronómicas en distintas regiones de Uruguay. Buscá por región y actividad y consultá disponibilidad con cada propuesta.', 'Discover Turismo Rural y Natural: rural stays, horseback riding, hiking, birdwatching, wineries and food experiences across Uruguay. Search by region and activity, then check availability with each provider.', 'Conheça o Turismo Rural y Natural: hospedagens no campo, cavalgadas, trilhas, observação de aves, vinícolas e experiências gastronômicas em diferentes regiões do Uruguai. Busque por região e atividade e consulte a disponibilidade com cada prestador.'),
 action:t('Explorar Turismo Rural y Natural', 'Explore Turismo Rural y Natural', 'Explorar Turismo Rural y Natural'),
}

export const nomadSupport = {
 title:t('¿Preferís que te acompañemos a encontrar el servicio más adecuado para tu caso?', 'Would you like us to help you find the right service for your situation?', 'Quer nossa ajuda para encontrar o serviço mais adequado para o seu caso?'),
 description:t('Si preferís no organizar todo por tu cuenta, NomadUY ofrece un servicio pago de apoyo para tu llegada, instalación o desembarco empresarial en Uruguay. Podemos acompañarte con residencias, visas, apertura de empresas, relocación, vivienda y colegios, servicios contables, jurídicos y notariales, reinserción laboral, integración social y bancos.', 'If you would rather not arrange everything yourself, NomadUY offers a paid support service for arriving, settling in or establishing a business in Uruguay. We can help you navigate residency, visas, company formation, relocation, housing and schools, accounting, legal and notarial services, returning to work, social integration and banking.', 'Se preferir não organizar tudo por conta própria, o NomadUY oferece um serviço pago de apoio para sua chegada, instalação ou expansão empresarial no Uruguai. Podemos acompanhar você em questões de residência, vistos, abertura de empresas, relocação, moradia e escolas, serviços contábeis, jurídicos e notariais, reinserção profissional, integração social e bancos.'),
 terms:t('La guía y sus recursos siguen siendo gratuitos. Contanos qué necesitás y te confirmamos el alcance y el costo del acompañamiento antes de contratar.', 'The guide and its resources remain free. Tell us what you need and we will confirm the scope and cost of support before you book.', 'O guia e seus recursos continuam gratuitos. Conte o que você precisa e confirmaremos o escopo e o valor do acompanhamento antes da contratação.'),
 whatsapp:t('Consultar por WhatsApp', 'Ask us on WhatsApp', 'Consultar pelo WhatsApp'),
 email:t('Escribir a info@nomad.com.uy', 'Email info@nomad.com.uy', 'Escrever para info@nomad.com.uy'),
 message:t('Hola, quiero consultar por el servicio pago de apoyo de NomadUY para instalarme o desarrollar mi empresa en Uruguay.', 'Hi, I would like to ask about NomadUY’s paid support service for settling in or establishing my business in Uruguay.', 'Olá! Gostaria de saber mais sobre o serviço pago de apoio do NomadUY para me instalar ou estabelecer minha empresa no Uruguai.'),
 subject:t('Consulta por servicio pago de apoyo NomadUY', 'Enquiry about NomadUY paid support', 'Consulta sobre o serviço pago de apoio NomadUY'),
}
