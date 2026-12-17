import Image from 'next/image'
import photos from '@/lib/editorial-photos.json'
import {
  Compass,
  Suitcase,
  AirplaneLanding,
  HouseLine,
  UsersThree,
  Buildings,
} from '@phosphor-icons/react/dist/ssr'
import { getTranslations } from 'next-intl/server'
import { localizeHref } from '@/lib/locale'
import { arrivalLocale } from '@/lib/arrival-links'
import './journeys.css'

export default async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations('home.hero')
  const i = { es: 0, en: 1, pt: 2 }[arrivalLocale(locale)]
  const paths = [
    [
      Compass,
      '/comparar-paises',
      ['Estoy evaluando Uruguay', 'I’m considering Uruguay', 'Estou avaliando o Uruguai'],
      ['Compará países y costos', 'Compare countries and costs', 'Compare países e custos'],
    ],
    [
      Suitcase,
      '/mi-uruguay#plan',
      ['Quiero mudarme', 'I want to move', 'Quero me mudar'],
      ['Armá tu plan de mudanza', 'Plan your move', 'Planeje sua mudança'],
    ],
    [
      AirplaneLanding,
      '/llegada',
      ['Acabo de llegar', 'I just arrived', 'Acabei de chegar'],
      ['Resolvé los primeros días', 'Get through your first days', 'Organize os primeiros dias'],
    ],
    [
      HouseLine,
      '/vivir',
      ['Ya vivo en Uruguay', 'I live in Uruguay', 'Já moro no Uruguai'],
      ['Vivienda y vida cotidiana', 'Housing and daily life', 'Moradia e dia a dia'],
    ],
    [
      UsersThree,
      '/comunidad#conocer-gente',
      ['Quiero conocer gente', 'I want to meet people', 'Quero conhecer pessoas'],
      ['Explorá actividades', 'Find meetups and activities', 'Encontre eventos e atividades'],
    ],
    [
      Buildings,
      '/corporaciones',
      ['Represento a una empresa', 'I represent a company', 'Represento uma empresa'],
      ['Apoyo para tu equipo', 'Relocate your team', 'Apoio para sua equipe'],
    ],
  ] as const
  const photo = photos.find(p => p.name === 'montevideo')!
  return (
    <section className="welcome-uy roam-welcome">
      <div className="roam-cover">
        <div className="hero-media" aria-hidden="true">
          <Image src="/images/editorial/montevideo.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div className="welcome-inner">
          <span className="welcome-kicker">{t('eyebrow')}</span>
          <h1>{t('h1_line1')}<br /><em>{t('h1_em')}</em></h1>
          <p>{t('subtitle')}</p>
          <div className="roam-actions">
            <a href={localizeHref('/llegada',locale)}>{['Organizá tu llegada','Plan your arrival','Organize sua chegada'][i]} →</a>
            <a href={localizeHref('/conocer-uruguay',locale)}>{['Descubrí Uruguay','Discover Uruguay','Descubra o Uruguai'][i]} →</a>
          </div>
        </div>
        <a className="roam-photo-credit" href={photo.source} target="_blank" rel="noopener noreferrer">Pocitos, Montevideo · {photo.author} · {photo.license}</a>
      </div>
      <nav className="welcome-stages" aria-labelledby="stage">
        <h2 id="stage">{['¿En qué etapa estás?','Where are you in your move?','Em que etapa você está?'][i]}</h2>
        <div>{paths.map(([Icon,path,label,detail])=>(
          <a key={path} href={localizeHref(path,locale)}>
            <Icon size={24} weight="regular" aria-hidden />
            <span><strong>{label[i]}</strong><small>{detail[i]}</small></span>
            <span aria-hidden>→</span>
          </a>
        ))}</div>
      </nav>
    </section>
  )
}
