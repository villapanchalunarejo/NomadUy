import TopicPhoto from '@/components/photos/TopicPhoto'
import PagePhoto from '@/components/photos/PagePhoto'
import { groups } from '@/lib/jobs'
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
        <PagePhoto/></div>
      </header>
      <main className="main-wrap arrival-wrap">
        <p>{t.tip}</p>
        {groups.map((group, i) => (
          <section className="arrival-card" key={t.groups[i]}>
            <details className="topic-fold">
              <summary>
                <h2>{t.groups[i]}</h2>
              </summary><TopicPhoto topic={t.groups[i]+' trabajo'} locale={locale} variant="small"/>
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
