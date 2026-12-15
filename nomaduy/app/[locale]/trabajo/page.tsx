import { CoworkContent } from '@/components/sections/discover/Content'
import NomadContact from '@/components/NomadContact'
import UruguayXXI from '@/components/UruguayXXI'
import { setRequestLocale } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { arrivalLocale } from '@/lib/arrival-links'
import { linkTarget } from '@/lib/link-target'
import { pageSeo } from '@/lib/seo'

const copy = {
  es: {
    title: 'Trabajar en Uruguay',
    intro:
      'Buscá empleo o proyectos freelance, compará sueldos de tecnología y encontrá espacios de coworking.',
    tip: 'Para empezar, buscá el mismo puesto con dos nombres, por ejemplo “atención al cliente” y “soporte”. Si vivís en el interior, probá también con el departamento y las localidades cercanas.',
    groups: [
      'Trabajo por sector y proyectos freelance',
      'Sueldos de tecnología en Uruguay',
      'Portales de empleo',
      'Consultoras de selección',
      'Servicios públicos y llamados',
    ],
  },
  en: {
    title: 'Working in Uruguay',
    intro: 'Find jobs, freelance projects and coworking spaces, and compare tech salaries.',
    tip: 'Many listings are in Spanish. Try “atención al cliente” and “soporte” for customer support, or “remoto” for remote work. Search nearby towns and the department as well as your city.',
    groups: [
      'Jobs by industry and freelance projects',
      'Tech salaries in Uruguay',
      'Job boards',
      'Recruitment agencies',
      'Public employment services and government jobs',
    ],
  },
  pt: {
    title: 'Trabalhar no Uruguai',
    intro: 'Busque vagas, projetos freelance e espaços de coworking e compare salários de tecnologia.',
    tip: 'Pesquise também em espanhol. Para atendimento ao cliente, tente “atención al cliente” e “soporte”. No interior, inclua o departamento e as cidades vizinhas na busca.',
    groups: [
      'Vagas por setor e projetos freelance',
      'Salários de tecnologia no Uruguai',
      'Portais de emprego',
      'Consultorias de recrutamento',
      'Serviços públicos e concursos',
    ],
  },
}

const groups = [
  [
    [
      'Grupo Trabajo',
      'https://www.grupotrabajo.com/',
      'Creá tu perfil para conectar con empresas de turismo, hotelería y gastronomía.',
      'Create a profile to connect with employers in tourism, hotels and food service.',
      'Crie seu perfil para se conectar com empresas de turismo, hotelaria e gastronomia.',
    ],
    [
      'Get on Board',
      'https://www.getonbrd.com/',
      'Buscá puestos de programación, datos y diseño. Para trabajar a distancia, verificá si aceptan postulaciones desde Uruguay.',
      'Find jobs in software, data and design. For remote roles, check whether you can work from Uruguay.',
      'Busque vagas em programação, dados e design. Para vagas remotas, confira se é possível trabalhar do Uruguai.',
    ],
    [
      'AgroNexo',
      'https://app.agronexo.work/',
      'Explorá oportunidades en el agro y revisá la ubicación de cada puesto.',
      'Explore agricultural jobs and check where each role is based.',
      'Confira vagas no agronegócio e a localização de cada oportunidade.',
    ],
    [
      'Workana',
      'https://www.workana.com/es/jobs?country=UY',
      'Encontrá proyectos freelance publicados desde Uruguay y enviá tu propuesta.',
      'Find freelance projects posted by clients in Uruguay and submit a proposal.',
      'Encontre projetos freelance de clientes no Uruguai e envie sua proposta.',
    ],
  ],
  [
    [
      'Nivela',
      'https://nivela.io/',
      'Compará tu sueldo con referencias del sector IT en Uruguay. Buscá tu rol, por ejemplo desarrollo de software, análisis de datos o QA.',
      'Compare your pay with IT salary benchmarks in Uruguay for roles such as software developer, data analyst or QA tester.',
      'Compare seu salário com referências de TI no Uruguai para funções como desenvolvimento de software, análise de dados ou testes de qualidade.',
    ],
  ],
  [
    [
      'Buscojobs',
      'https://www.buscojobs.com.uy/',
      'Buscá por área y localidad.',
      'Browse by field and location.',
      'Busque por área e cidade.',
    ],
    [
      'Computrabajo',
      'https://uy.computrabajo.com/',
      'Filtrá por cargo y departamento.',
      'Filter by role and department.',
      'Filtre por cargo e departamento.',
    ],
    [
      'Gallito Luis · El País',
      'https://trabajo.gallito.com.uy/',
      'Revisá los clasificados de trabajo.',
      'Browse local job ads.',
      'Confira os classificados de emprego.',
    ],
    [
      'LinkedIn Jobs',
      'https://www.linkedin.com/jobs/search/?location=Uruguay',
      'Creá alertas por cargo o empresa.',
      'Set alerts for a role or company.',
      'Crie alertas por cargo ou empresa.',
    ],
  ],
  [
    [
      'Advice Uruguay',
      'https://advice.zohorecruit.com/jobs/Careers',
      'Consultá las búsquedas abiertas de Advice.',
      'Explore current searches managed by Advice.',
      'Veja os processos seletivos da Advice.',
    ],
    [
      'LALA',
      'https://lala.uy/ofertas-laborales/',
      'Revisá el perfil y las tareas de cada puesto.',
      'Check the profile and duties for each opening.',
      'Confira o perfil e as funções de cada vaga.',
    ],
  ],
  [
    [
      'Vía Trabajo · MTSS',
      'https://viatrabajo.mtss.gub.uy/',
      'Registrá tu perfil laboral en el servicio de empleo.',
      'Register your profile with the employment service.',
      'Cadastre seu perfil no serviço de emprego.',
    ],
    [
      'Uruguay Concursa',
      'https://www.uruguayconcursa.gub.uy/',
      'Leé las bases, los requisitos y el plazo de cada llamado estatal.',
      'Check the eligibility rules and deadline for each public vacancy.',
      'Confira o edital, os requisitos e o prazo de cada concurso.',
    ],
  ],
] as const

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const { title, intro } = copy[arrivalLocale(locale)]
  return pageSeo('/trabajo', locale, title, intro)
}

export default async function JobsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const language = arrivalLocale(locale)
  const t = copy[language]
  const index = { es: 0, en: 1, pt: 2 }[language]
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </header>
      <main className="main-wrap arrival-wrap">
        <p>{t.tip}</p>
        {groups.map((group, i) => (
          <section className="arrival-card" key={t.groups[i]}>
            <details className="topic-fold">
              <summary>
                <h2>{t.groups[i]}</h2>
              </summary>
              <ul>
                {group.map(([name, url, ...details]) => (
                  <li key={url}>
                    <a href={url} {...linkTarget(url)}>
                      {name} ↗
                    </a>{' '}
                    — {details[index]}
                  </li>
                ))}
              </ul>
            </details>
          </section>
        ))}
        <CoworkContent locale={locale} />
        <NomadContact locale={locale} topic={t.title} />
        <UruguayXXI locale={locale} topics={['work', 'pay', 'labor', 'social', 'hr', 'degree']} />
      </main>
      <Footer />
    </>
  )
}
