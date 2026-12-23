import {StayGuideLinks} from '@/components/stays/StayGuideContent'
import PreviewCard from '@/components/ui/PreviewCard'
import BusinessLinks from '@/components/partners/BusinessLinks'
import PagePhoto from '@/components/photos/PagePhoto'
import { localizeHref } from '@/lib/locale'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { pageSeo } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { arrivalLocale } from '@/lib/arrival-links'
import { whatsappHref } from '@/lib/camila'
import { benefits, creditTitle, activities, companyTitle, companyIntro, planLabel } from '@/lib/corporate'
import CompanyForm from './CompanyForm'
import '../ayuda-personalizada/help.css'

type Props = { params: Promise<{ locale: string }> }
const index = (locale: string) => ({ es: 0, en: 1, pt: 2 })[arrivalLocale(locale)]
export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return pageSeo('/corporaciones', locale, companyTitle[index(locale)], companyIntro[index(locale)])
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const i = index(locale)
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const wa = new URL(whatsappHref(arrivalLocale(locale)))
  wa.searchParams.set(
    'text',
    t(
      'Hola, me interesa un plan corporativo para nuestro equipo en Uruguay.',
      'Hi, I’m interested in a corporate plan for our team in Uruguay.',
      'Olá, tenho interesse em um plano empresarial para nossa equipe no Uruguai.',
    ),
  )
  const steps = [
    [
      t('Antes de la mudanza', 'Before the move', 'Antes da mudança'),
      t(
        'Definimos con RR. HH. qué necesita cada familia. Organizamos documentos y fechas, coordinamos trámites de visa y residencia con especialistas y comparamos ciudades, barrios y colegios.',
        'We work with HR to identify each family’s needs, organise documents and deadlines, coordinate visas and residency with specialists and compare cities, neighbourhoods and schools.',
        'Alinhamos com o RH as necessidades de cada família. Organizamos documentos e prazos, coordenamos vistos e residência com especialistas e comparamos cidades, bairros e escolas.',
      ),
    ],
    [
      t('Al llegar a Uruguay', 'On arrival', 'Na chegada ao Uruguai'),
      t(
        'Acompañamos la búsqueda de alojamiento temporal y vivienda, las visitas y las gestiones de alquiler. Orientamos a la familia para elegir cobertura de salud, abrir una cuenta y resolver transporte y conectividad.',
        'We help families arrange temporary accommodation, view homes and navigate rentals. We guide them through healthcare options, banking, transport and getting connected.',
        'Apoiamos a busca de hospedagem temporária e moradia, as visitas e os trâmites de aluguel. Orientamos a família sobre saúde, abertura de conta, transporte e conectividade.',
      ),
    ],
    [
      t('Una vez instalados', 'Once settled', 'Depois da mudança'),
      t(
        'Ofrecemos un contacto local para escuchar y resolver dudas, incluso si la persona lleva años en Uruguay. Hacemos seguimiento, orientamos a la pareja en la búsqueda laboral y conectamos a las familias con actividades y comunidades afines.',
        'A local contact listens and helps with everyday questions, even for people who have lived here for years. We check in, guide partners in their job search and introduce families to local activities and communities.',
        'Oferecemos um contato local para ouvir e tirar dúvidas, mesmo para quem já vive aqui há anos. Acompanhamos a adaptação, orientamos parceiros na busca de emprego e aproximamos as famílias de atividades e comunidades locais.',
      ),
    ],
  ]
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <h1>{companyTitle[i]}</h1>
          <p>{companyIntro[i]}</p>
        <PagePhoto/></div>
      </header>
      <main className="main-wrap arrival-wrap help-wrap"><StayGuideLinks locale={locale} compact slugs={['asignacion-internacional']}/>
        <BusinessLinks locale={locale} current="corporaciones"/>
        <p><a href={localizeHref('/partners',locale)} target="_blank" rel="noopener noreferrer">{t('¿Derivás clientes a Uruguay? Conocé nuestra propuesta para partners.','Referring clients to Uruguay? Explore our partner proposal.','Indica clientes ao Uruguai? Conheça nossa proposta para parceiros.')}</a></p>
        <div className="corp-actions">
          <a data-button-kind="secondary" href="#consulta">{planLabel[i]} ↓</a>
          <a data-button-kind="secondary" href={wa.href} target="_blank" rel="noopener noreferrer">
            WhatsApp</a>
          <a data-button-kind="secondary" href="mailto:info@nomad.com.uy?subject=NomadUY%20Corporaciones">info@nomad.com.uy</a>
        </div>
        <div className="corp-steps">
          {steps.map(([title, copy], n) => (
            <section key={title} className="arrival-card">
              <small>0{n + 1}</small>
              <PreviewCard className="topic-fold">
                <summary>
                  <h2>{title}</h2>
                </summary>
                <p>{copy}</p>
              </PreviewCard>
            </section>
          ))}
        </div>
        <section className="arrival-card" id="salud">
        <PreviewCard className="topic-fold"><summary><h2>{t('Cobertura médica para empleados y familias','Health coverage for employees and families','Cobertura de saúde para funcionários e famílias')}</h2></summary>
        <p>{t('Acompañamos a Recursos Humanos y al empleado para revisar fechas de alta, beneficiarios, opciones de atención por ciudad y costos del plan familiar.','We help HR and employees check start dates, dependents, local providers and family plan costs.','Apoiamos o RH e o funcionário na verificação de datas de adesão, dependentes, rede local e custos do plano familiar.')}</p>
        <div className="services-shortcuts"><a data-button-kind="secondary" href="#consulta">{planLabel[i]}</a><a data-button-kind="secondary" href={localizeHref('/vivir/salud',locale)}>{t('Comparar opciones','Compare options','Comparar opções')}</a></div></PreviewCard></section>
        <section className="arrival-card" id="creditos" style={{ scrollMarginTop: 98 }}>
          <PreviewCard className="topic-fold">
            <summary>
              <h2>{creditTitle[i]}</h2>
            </summary>
            <p>
              {t(
                'La empresa contrata una bolsa de créditos y cada persona elige cómo usarlos. Alguien que viaja por trabajo puede pedir cuidado para su perro. Otra persona puede usar sus créditos para coordinar un traslado o encontrar comidas sin gluten cerca de casa.',
                'Your company funds a pool of credits and each employee chooses how to use them. Someone travelling for work might need care for their dog. A colleague might use credits to arrange a ride or find gluten-free meals close to home.',
                'A empresa contrata um pacote de créditos e cada pessoa escolhe como usá-los. Quem viaja a trabalho pode pedir cuidados para o cachorro. Outra pessoa pode usar os créditos para organizar um traslado ou encontrar refeições sem glúten perto de casa.',
              )}
            </p>
            <ul>
              {[
                t(
                  'Guardería, paseos y alojamiento durante viajes.',
                  'Daycare, walks and boarding during trips.',
                  'Creche, passeios e hospedagem durante viagens.',
                ),
                t(
                  'Viajes al aeropuerto, a citas o a la oficina.',
                  'Rides to the airport, appointments or the office.',
                  'Viagens ao aeroporto, a compromissos ou ao escritório.',
                ),
                t(
                  'Coordinación del lavado, retiro y entrega de ropa.',
                  'Laundry pickup, cleaning and delivery.',
                  'Organização da lavagem, coleta e entrega de roupas.',
                ),
                t(
                  'Búsqueda de tiendas y coordinación de pedidos según las necesidades de cada persona.',
                  'Finding shops and arranging orders for individual dietary needs.',
                  'Busca de lojas e organização de pedidos conforme as necessidades de cada pessoa.',
                ),
                t(
                  'Comparación de opciones, visitas y coordinación de revisiones. Los créditos cubren el acompañamiento, no el precio del vehículo.',
                  'Comparing options, arranging visits and inspections. Credits cover assistance only. The vehicle is purchased separately.',
                  'Comparação de opções, visitas e agendamento de vistorias. Os créditos cobrem a assessoria. O veículo é pago à parte.',
                ),
              ].map((copy, n) => (
                <li key={n}>
                  <a
                    href={localizeHref(
                      [
                        '/servicios#mascotas',
                        '/explora#apps-transporte',
                        '/servicios#lavanderias',
                        '/servicios#alimentacion',
                        '/servicios#comprar-auto',
                      ][n],
                      locale,
                    )}
                  >
                    {benefits[n][i]}</a>{' '}
                  {copy}
                </li>
              ))}
            </ul>
            <h3>{t('Cómo se usan los créditos', 'How credits work', 'Como usar os créditos')}</h3>
            <p>
              {t(
                'Con Recursos Humanos acordamos presupuesto, valor del crédito, vigencia, límites por persona y qué gastos de proveedores se incluyen. Cada empleado pide el servicio a NomadUY. Antes de reservar, le confirmamos cuántos créditos usaría y si hay algún costo adicional. Coordinamos el servicio cuando lo aprueba.',
                'We agree on a budget, credit value, expiry, individual limits and covered provider fees with HR. Employees contact NomadUY with a request. We confirm the credits needed and any extra costs before booking, then arrange the service once the employee approves.',
                'Definimos com o RH o orçamento, o valor do crédito, a validade, os limites por pessoa e os custos de fornecedores incluídos. Cada pessoa solicita o serviço ao NomadUY. Informamos quantos créditos serão usados e eventuais custos adicionais antes da reserva. Após a aprovação, coordenamos o serviço.',
              )}
            </p>
            <div className="corp-actions">
              <a data-button-kind="secondary" href="#consulta">
                {t(
                  'Solicitar una propuesta de créditos',
                  'Request a credit plan',
                  'Solicitar proposta de créditos',
                )}{' '}
                ↓
              </a>
            </div>
          </PreviewCard>
        </section>
        <section className="arrival-card" id="integracion" style={{ scrollMarginTop: 98 }}>
          <PreviewCard className="topic-fold">
            <summary>
              <h2>
                {t(
                  'Hacer amigos y descubrir Uruguay',
                  'Make friends and explore Uruguay',
                  'Fazer amizades e descobrir o Uruguai',
                )}
              </h2>
            </summary>
            <p>
              {t(
                'Una de las primeras preguntas después de mudarse es «¿con quién hago planes el fin de semana?». Diseñamos actividades para que quienes llegan y quienes ya viven acá puedan conocerse y volver a encontrarse.',
                'After a move, a simple question can be hard to answer. Who can I make weekend plans with? We bring newcomers and long-time residents together and give them reasons to meet again.',
                'Uma das primeiras perguntas depois da mudança é “com quem vou sair no fim de semana?”. Criamos atividades para aproximar quem acaba de chegar de quem já mora aqui e dar continuidade a essas amizades.',
              )}
            </p>
            {[
              t(
                'Proponemos un asado de bienvenida o un taller de cocina uruguaya en grupos pequeños, con compañeros locales e internacionales de distintas áreas.',
                'We can organise a welcome barbecue or a Uruguayan cooking workshop in small groups, bringing together local and international colleagues from different departments.',
                'Podemos organizar um churrasco de boas-vindas ou uma oficina de culinária uruguaia em pequenos grupos com colegas locais e internacionais de diferentes áreas.',
              ),
              t(
                'Armamos un calendario de caminatas por la rambla, cafés de intercambio de idiomas y tardes de juegos. Hay propuestas para quienes llegan solos, en pareja o con hijos.',
                'We plan regular waterfront walks, language exchanges over coffee and game afternoons for people moving on their own, with a partner or with children.',
                'Organizamos caminhadas pela rambla, cafés para praticar idiomas e tardes de jogos para quem chega só, em casal ou com filhos.',
              ),
              t(
                'Podemos organizar un día en Colonia del Sacramento, una salida a las sierras de Rocha o un fin de semana de naturaleza en el Valle del Lunarejo. Coordinamos traslados, comidas, guías y alojamiento según el plan.',
                'Options include a day in Colonia del Sacramento, a trip to the hills of Rocha or a weekend outdoors in Valle del Lunarejo. We coordinate transport, meals, guides and accommodation as needed.',
                'As opções incluem um dia em Colonia del Sacramento, um passeio pelas serras de Rocha ou um fim de semana na natureza no Valle del Lunarejo. Coordenamos transporte, refeições, guias e hospedagem conforme o plano.',
              ),
            ].map((copy, n) => (
              <div key={n}>
                <h3>{activities[n][i]}</h3>
                <p>{copy}</p>
              </div>
            ))}
            <p>
              {t(
                'Acordamos con Recursos Humanos la frecuencia, los idiomas, la accesibilidad y el presupuesto de cada actividad.',
                'We agree on frequency, languages, accessibility and budget with HR.',
                'Definimos com o RH a frequência, os idiomas, a acessibilidade e o orçamento de cada atividade.',
              )}
            </p>
            <div className="corp-actions">
              <a data-button-kind="secondary" href="#consulta">
                {t(
                  'Incluir actividades en mi plan',
                  'Add activities to my plan',
                  'Incluir atividades no meu plano',
                )}{' '}
                ↓
              </a>
              <a data-button-kind="secondary" href={localizeHref('/comunidad', locale)}>
                {t('Conocer la comunidad', 'Meet the community', 'Conhecer a comunidade')}</a>
              <a data-button-kind="secondary" href={localizeHref('/conocer-uruguay', locale)}>
                {t('Explorar destinos', 'Explore destinations', 'Explorar destinos')}</a>
            </div>
          </PreviewCard>
        </section>
        <section className="arrival-card">
          <PreviewCard className="topic-fold">
            <summary>
              <h2>{t('Un plan para cada equipo', 'A plan for your team', 'Um plano para cada equipe')}</h2>
            </summary>
            <p>
              {t(
                'Podemos acompañar un traslado puntual o brindar apoyo continuo como beneficio para el equipo internacional. Por ejemplo, una familia puede necesitar ayuda para elegir colegio antes de viajar y otra, ya instalada, puede buscar actividades para que sus hijos hagan amigos.',
                'Choose support for a single move or ongoing assistance as an employee benefit. One family might need help choosing a school before moving. Another may already be here and want activities where their children can make friends.',
                'Podemos apoiar uma mudança pontual ou oferecer acompanhamento contínuo como benefício para a equipe internacional. Uma família pode precisar escolher a escola antes da viagem. Outra, já instalada, pode buscar atividades para os filhos fazerem amigos.',
              )}
            </p>
            <p>
              {t(
                'Contanos cuántas personas necesitan apoyo, dónde están y qué les preocupa. Coordinamos una conversación con Recursos Humanos y preparamos una propuesta con servicios, plazos, seguimiento y presupuesto.',
                'Tell us how many people need support, where they are and what matters to them. We’ll meet with HR and propose services, timing, follow-up and costs.',
                'Conte quantas pessoas precisam de apoio, onde estão e quais são as prioridades. Conversamos com o RH e preparamos uma proposta com serviços, prazos, acompanhamento e orçamento.',
              )}
            </p>
          </PreviewCard>
        </section>
        <section id="consulta">
          <PreviewCard className="topic-fold">
            <summary>
              <h2>
                {t(
                  'Solicitar un plan para tu empresa',
                  'Request a company plan',
                  'Solicitar um plano para sua empresa',
                )}
              </h2>
            </summary>
            <CompanyForm i={i} />
          </PreviewCard>
        </section>
      </main>
      <Footer />
    </>
  )
}
