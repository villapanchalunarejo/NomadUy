import UruguayXXI from '@/components/UruguayXXI'
import NomadContact from '@/components/NomadContact'
import Image from 'next/image'
import { softlandingCopy as copy, softlandingProviders, categoriesFor } from '@/lib/softlanding'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import { arrivalLocale } from '@/lib/arrival-links'
import SaveButton from '@/components/planner/Favorites'

const references = {
  residencias: ['papers', 'taxhome', 'remote'],
  relocacion: ['relocation', 'housing'],
  colegios: ['school', 'degree'],
  empresas: ['company', 'tax', 'benefits'],
  profesionales: ['accounting', 'legal'],
  empleo: ['work', 'hr'],
  integracion: ['culture', 'spanish'],
  bancos: ['banks', 'insurance'],
} as const

export default function Softlanding({ locale, topic }: { locale: string; topic?: string }) {
  const i = { es: 0, en: 1, pt: 2 }[arrivalLocale(locale)]
  const category = categoriesFor(locale).find((item) => item.id === topic)
  if (category)
    return (
      <div className="softlanding-services">
        <div>
          <p>{category.description[i]}</p>
          <ul>
            <li>
              <a href={localizeHref('/ayuda-personalizada', locale)}>
                NomadUY · {['Ayuda personalizada', 'Personal support', 'Ajuda personalizada'][i]}
              </a>
            </li>
            {category.links.map((link) => {
              const title = typeof link.title === 'string' ? link.title : link.title[i]
              const href = localizeHref(link.href, locale)
              return (
                <li key={link.href}>
                  <a href={href} {...linkTarget(href)}>
                    {title} →
                  </a>
                  <SaveButton item={{ href: link.href, title, kind: copy.arrival[i] }} />
                </li>
              )
            })}
          </ul>
          <UruguayXXI locale={locale} inline topics={references[category.id]} />
          <NomadContact locale={locale} topic={category.title[i]} />
        </div>
      </div>
    )
  return (
    <div className="softlanding-section">
      <p>{copy.intro[i]}</p>
      <h3>{copy.providers[i]}</h3>
      <div className="softlanding-providers">
        <article className="softlanding-provider">
          <div className="softlanding-logo">
            <strong className="softlanding-border-wordmark">NomadUY</strong>
          </div>
          <h4>{['Ayuda personalizada', 'Personal support', 'Ajuda personalizada'][i]}</h4>
          <p>
            {
              [
                'Contanos tu plan y te ayudamos a elegir y coordinar los servicios para instalarte en Uruguay.',
                'Tell us your plans and we’ll help you select and coordinate services for your move to Uruguay.',
                'Conte seus planos e ajudamos a escolher e coordenar serviços para sua mudança ao Uruguai.',
              ][i]
            }
          </p>
          <a href={localizeHref('/ayuda-personalizada', locale)}>
            {['Consultar a NomadUY', 'Contact NomadUY', 'Falar com o NomadUY'][i]}
          </a>
        </article>
        {softlandingProviders.map((company) => (
          <article key={company.name} className="softlanding-provider">
            <div className="softlanding-logo">
              {company.logo ? (
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={220}
                  height={100}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <span className="softlanding-border-wordmark">Border Hub</span>
              )}
            </div>
            <h4>{company.name}</h4>
            <p>{company.description[i]}</p>
            <a
              href={company.href}
              {...linkTarget(company.href)}
              aria-label={copy.visit[i] + ' · ' + company.name}
            >
              {copy.visit[i]} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
      <p className="softlanding-note">{copy.note[i]}</p>
    </div>
  )
}
