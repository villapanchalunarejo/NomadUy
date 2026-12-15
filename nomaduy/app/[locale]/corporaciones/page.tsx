import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { pageSeo } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { arrivalLocale } from '@/lib/arrival-links'
import { whatsappHref } from '@/lib/camila'
import { companyTitle, companyIntro, planLabel } from '@/lib/corporate'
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
        </div>
      </header>
      <main className="main-wrap arrival-wrap help-wrap">
        <div className="corp-actions">
          <a href="#consulta">{planLabel[i]} ↓</a>
          <a href={wa.href} target="_blank" rel="noopener noreferrer">
            WhatsApp ↗
          </a>
          <a href="mailto:info@nomad.com.uy?subject=NomadUY%20Corporaciones">info@nomad.com.uy</a>
        </div>
        <div className="corp-steps">
          {steps.map(([title, copy], n) => (
            <section key={title} className="arrival-card">
              <small>0{n + 1}</small>
              <h2>{title}</h2>
              <p>{copy}</p>
            </section>
          ))}
        </div>
        <section className="arrival-card">
          <h2>{t('Un plan para cada equipo', 'A plan for your team', 'Um plano para cada equipe')}</h2>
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
        </section>
        <section id="consulta">
          <CompanyForm i={i} />
        </section>
      </main>
      <Footer />
    </>
  )
}
