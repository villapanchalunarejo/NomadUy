'use client'


import PreviewCard from '@/components/ui/PreviewCard'
import { useLocale, useTranslations } from 'next-intl'

const linkHrefs = [
  'https://www.instagram.com/hoyquehagomontevideo/',
  'https://voy.com.uy',
  'https://www.google.com/maps/search/mapa+cafes+montevideo/@-34.9213512,-56.1580083,14z/data=!4m2!2m1!6e5?entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D',
]

const titleKeys = ['external_link_6', 'external_link_7', 'external_link_9'] as const

export default function ExternalLinks() {
  const t = useTranslations('recursos')
  const locale = useLocale()

  return (
    <section className="discovery-section" id="paseos-locales">
      <PreviewCard className="topic-fold">
        <summary>
          <h2>
            {locale === 'en'
              ? 'Local outings and maps'
              : locale === 'pt'
                ? 'Passeios e mapas'
                : 'Paseos y mapas locales'}
          </h2>
        </summary>
        <div className="external-links-grid">
          {titleKeys.map((key, i) => (
            <a
              key={linkHrefs[i]}
              href={linkHrefs[i]}
              target="_blank"
              rel="noopener noreferrer"
              className="external-link-card"
            >
              <span>{t(key)}</span>

            </a>
          ))}
        </div>
      </PreviewCard>
    </section>
  )
}
