import { setRequestLocale } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { arrivalLocale } from '@/lib/arrival-links'
import { linkTarget } from '@/lib/link-target'
import { pageSeo } from '@/lib/seo'

const copy = {
  es: {
    title: 'Dónde buscar trabajo en Uruguay',
    intro: 'Encontrá ofertas por ciudad, sector y modalidad. Cada enlace te lleva al portal donde se publica la vacante.',
    tip: 'Para empezar, buscá el mismo puesto con dos nombres, por ejemplo “atención al cliente” y “soporte”. Si vivís en el interior, probá también con el departamento y las localidades cercanas.',
    groups: ['Portales de empleo', 'Consultoras de selección', 'Servicios públicos y llamados'],
  },
  en: {
    title: 'How to find a job in Uruguay',
    intro: 'Find openings by city, industry and work arrangement. Each link takes you to the site where you can apply.',
    tip: 'Many listings are in Spanish. Try “atención al cliente” and “soporte” for customer support, or “remoto” for remote work. Search nearby towns and the department as well as your city.',
    groups: ['Job boards', 'Recruitment agencies', 'Public employment services and government jobs'],
  },
  pt: {
    title: 'Onde procurar emprego no Uruguai',
    intro: 'Encontre vagas por cidade, setor e modalidade de trabalho. Cada link leva ao portal onde você pode se candidatar.',
    tip: 'Pesquise também em espanhol. Para atendimento ao cliente, tente “atención al cliente” e “soporte”. No interior, inclua o departamento e as cidades vizinhas na busca.',
    groups: ['Portais de emprego', 'Consultorias de recrutamento', 'Serviços públicos e concursos'],
  },
}

const groups = [
  [
    ['Buscojobs', 'https://www.buscojobs.com.uy/', 'Buscá por área y localidad.', 'Browse by field and location.', 'Busque por área e cidade.'],
    ['Computrabajo', 'https://uy.computrabajo.com/', 'Filtrá por cargo y departamento.', 'Filter by role and department.', 'Filtre por cargo e departamento.'],
    ['Gallito Luis · El País', 'https://trabajo.gallito.com.uy/', 'Revisá los clasificados de trabajo.', 'Browse local job ads.', 'Confira os classificados de emprego.'],
    ['LinkedIn Jobs', 'https://www.linkedin.com/jobs/search/?location=Uruguay', 'Creá alertas por cargo o empresa.', 'Set alerts for a role or company.', 'Crie alertas por cargo ou empresa.'],
  ],
  [
    ['Advice Uruguay', 'https://advice.zohorecruit.com/jobs/Careers', 'Consultá las búsquedas abiertas de Advice.', 'Explore current searches managed by Advice.', 'Veja os processos seletivos da Advice.'],
    ['LALA', 'https://lala.uy/ofertas-laborales/', 'Revisá el perfil y las tareas de cada puesto.', 'Check the profile and duties for each opening.', 'Confira o perfil e as funções de cada vaga.'],
  ],
  [
    ['Vía Trabajo · MTSS', 'https://viatrabajo.mtss.gub.uy/', 'Registrá tu perfil laboral en el servicio de empleo.', 'Register your profile with the employment service.', 'Cadastre seu perfil no serviço de emprego.'],
    ['Uruguay Concursa', 'https://www.uruguayconcursa.gub.uy/', 'Leé las bases, los requisitos y el plazo de cada llamado estatal.', 'Check the eligibility rules and deadline for each public vacancy.', 'Confira o edital, os requisitos e o prazo de cada concurso.'],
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
  return <>
    <Nav />
    <header className="page-header page-header-blue">
      <div className="page-header-inner"><h1>{t.title}</h1><p>{t.intro}</p></div>
    </header>
    <main className="main-wrap arrival-wrap">
      <p>{t.tip}</p>
      {groups.map((group, i) => (
        <section className="arrival-card" key={t.groups[i]}>
          <h2>{t.groups[i]}</h2>
          <ul>
            {group.map(([name, url, ...details]) => (
              <li key={url}><a href={url} {...linkTarget(url)}>{name} ↗</a> — {details[index]}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
    <Footer />
  </>
}
