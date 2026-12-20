import PreviewCard from '@/components/ui/PreviewCard'
import PagePhoto from '@/components/photos/PagePhoto'
import { education, educationTitle, educationURL, educationLink } from '@/lib/education'
import { LearningContent } from '@/components/sections/discover/Content'
import { setRequestLocale } from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import NomadContact from '@/components/NomadContact'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import { pageSeo } from '@/lib/seo'
import { studyTitle, studyIntro } from '@/lib/study'
import StudyOptions from './StudyOptions'
import './study.css'

type Props = { params: Promise<{ locale: string }> }
const index = (locale: string) => (locale === 'en' ? 1 : locale === 'pt' ? 2 : 0)
const mec =
  'https://www.gub.uy/ministerio-educacion-cultura/politicas-y-gestion/instituciones-terciarias-privadas-autorizadas-carreras-reconocidas-privadas'
export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return pageSeo('/estudiar', locale, studyTitle[index(locale)], studyIntro[index(locale)])
}
export default async function StudyPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const i = index(locale)
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <h1>{studyTitle[i]}</h1>
          <p>{studyIntro[i]}</p>
        <PagePhoto/></div>
      </header>
      <main className="main-wrap arrival-wrap study-page">
        <section className="arrival-card" id="sistema-educativo">
          <PreviewCard className="topic-fold">
            <summary>
              <h2>{educationTitle[i]}</h2>
            </summary>
            {education.map(([heading, body]) => (
              <div key={heading[i]} style={{ marginBlock: '1.2rem' }}>
                <h3>{heading[i]}</h3>
                <p>{body[i]}</p>
              </div>
            ))}
            <a href={educationURL} {...linkTarget(educationURL)}>
              {educationLink[i]}</a>
          </PreviewCard>
        </section>
        <a className="study-school" href={localizeHref('/vivir-en-uruguay/colegios-internacionales', locale)}>
          <span>
            {
              [
                '¿Buscás colegio para tus hijos?',
                'Looking for a school for your children?',
                'Procurando escola para seus filhos?',
              ][i]
            }
          </span>
          <strong>
            {
              [
                'Ver guía de colegios internacionales',
                'Explore international schools',
                'Ver guia de escolas internacionais',
              ][i]
            }{' '}</strong>
        </a>
        <StudyOptions i={i} />
        <LearningContent locale={locale} />
        <section className="arrival-card">
          <PreviewCard className="topic-fold">
            <summary>
              <h2>{['Antes de inscribirte', 'Before you apply', 'Antes da matrícula'][i]}</h2>
            </summary>
            <p>
              {
                [
                  'Si estudiaste en otro país, preguntá qué documentación aceptan y si necesitás traducción o reválida. Confirmá el título que otorga el curso, los costos, las becas y qué semestres son presenciales.',
                  'If you studied abroad, ask which records are accepted and whether translation or recognition is required. Check the credential, fees, scholarships and which semesters require attendance on campus.',
                  'Se estudou em outro país, pergunte quais documentos são aceitos e se precisa de tradução ou revalidação. Confira o título, os custos, as bolsas e quais semestres são presenciais.',
                ][i]
              }
            </p>
            <a href={mec} {...linkTarget(mec)}>
              {
                [
                  'Consultar instituciones privadas autorizadas y carreras reconocidas por el MEC',
                  'Check private institutions and programs recognized by the Ministry of Education',
                  'Consultar instituições privadas autorizadas e cursos reconhecidos pelo MEC',
                ][i]
              }{' '}</a>
          </PreviewCard>
        </section>
        <NomadContact locale={locale} topic={studyTitle[i]} featured />
      </main>
      <Footer />
    </>
  )
}
