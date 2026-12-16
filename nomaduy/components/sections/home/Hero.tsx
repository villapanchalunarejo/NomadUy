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
  return (
    <section className="welcome-uy">
      <div className="hero-media" aria-hidden="true">
        <video autoPlay muted loop playsInline className="hero-video" poster="/images/hero-poster.jpg">
          <source src="/videos/hero-compressed.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="welcome-inner">
        <div>
          <span className="welcome-kicker">{t('eyebrow')}</span>
          <h1>
            {t('h1_line1')} <br />
            <em>{t('h1_em')}</em>
          </h1>
          <p>{t('subtitle')}</p>
        </div>
        <nav aria-labelledby="stage">
          <h2 id="stage">
            {['¿En qué etapa estás?', 'Where are you in your move?', 'Em que etapa você está?'][i]}
          </h2>
          <div>
            {paths.map(([Icon, path, label, detail]) => (
              <a key={path} href={localizeHref(path, locale)}>
                <Icon size={27} weight="duotone" aria-hidden />
                <span>
                  <strong>{label[i]}</strong>
                  <small>{detail[i]}</small>
                </span>
                <span aria-hidden>→</span>
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  )
}
