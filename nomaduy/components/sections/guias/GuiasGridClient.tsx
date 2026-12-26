'use client'
import {topicTheme} from '@/lib/topic-theme'

import GuideDoodle from '@/components/illustrations/GuideDoodle'
import { discoveryCopy } from '@/lib/discovery-copy'

import SaveButton from '@/components/planner/Favorites'
import { useState } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { localizeHref } from '@/lib/locale'
import type { GuideCard } from '@/types'

type Tile = Omit<GuideCard, 'readTime' | 'featured' | 'persona' | 'order'> & { href?: string }

export default function GuiasGridClient({ guides }: { guides: Tile[] }) {
  const t = useTranslations('guias')
  const locale = useLocale()
  const categories = Array.from(new Set(guides.map((g) => g.category).filter(Boolean))) as string[]
  const [active, setActive] = useState<string | null>(null)

  const categoryLabels: Record<string, string> = {
    sabores:
      locale === 'en' ? 'Flavors of Uruguay' : locale === 'pt' ? 'Sabores do Uruguai' : 'Sabores de Uruguay',
    llegada: t('cat_llegada'),
    legal: t('cat_legal'),
    vivienda: t('cat_vivienda'),
    trabajo: t('cat_trabajo'),
    moverse: t('cat_moverse'),
    salud: t('cat_salud'),
    educacion: t('cat_educacion'),
    familia: t('cat_familia'),
    finanzas: t('cat_finanzas'),
    idioma: t('cat_idioma'),
  }

  const statusConfig = {
    ready: { label: t('status_ready'), className: 'ready' },
    progress: { label: t('status_progress'), className: 'progress' },
    soon: { label: t('status_soon'), className: 'soon' },
  }

  const filtered = active
    ? guides.filter(
        (g) =>
          g.category === active || (active === 'educacion' && g.slug.current === 'colegios-internacionales'),
      )
    : guides

  return (
    <main className="main-wrap" id="instalarse" style={{ scrollMarginTop: 76 }}>
      {/* Cat strip */}
      <div className="cat-strip-inline">
        <button data-button-kind="secondary"
          aria-pressed={active === null}
          className={`cat-pill${active === null ? ' active' : ''}`}
          onClick={() => setActive(null)}
        >
          {t('all')}
        </button>
        {categories.map((cat) => (
          <button data-button-kind="secondary"
            key={cat}
            aria-pressed={active === cat}
            className={`cat-pill${active === cat ? ' active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {categoryLabels[cat] ?? cat}
          </button>
        ))}
      </div>

      <div className="guide-cards">
        {filtered.map((guide) => {
          const s = statusConfig[guide.status] ?? statusConfig.soon
          const href = guide.status === 'ready' ? (guide.href ?? `/guias/${guide.slug.current}`) : null

          const inner = (
            <>
              <div className="gcard-thumb"><GuideDoodle topic={guide.slug.current} category={guide.category} variant="card"/></div>

              {/* Text content */}
              <div className="gcard-body">
                <div className="gcard-top">
                  {guide.category && (
                    <span className="gcard-category">{categoryLabels[guide.category] ?? guide.category}</span>
                  )}
                  <span className={`guide-status ${s.className}`}>{s.label}</span>
                </div>
                <h3>{guide.title}</h3>
                {guide.tags && guide.tags.length > 0 && (
                  <div className="gcard-tags">
                    {guide.tags.map((t) => (
                      <span key={t} className="gcard-tag">
                        {discoveryCopy(t, locale)}
                      </span>
                    ))}
                  </div>
                )}
                <p>{guide.summary}</p>
                {href && <span className="gcard-arrow">{t('read')}</span>}
              </div>
            </>
          )

          return href ? (
            <div key={guide._id}>
              <Link href={localizeHref(href, locale)} className="gcard" data-topic-theme={topicTheme(href)}>
                {inner}
              </Link>
              <SaveButton item={{ href, title: guide.title, kind: guide.category }} />
            </div>
          ) : (
            <div key={guide._id} className="gcard gcard-soon">
              {inner}
            </div>
          )
        })}
      </div>

      <div className="help-strip">
        <p>
          <strong>{t('help_title')}</strong> {t('help_desc')}
        </p>
        <Link data-button-kind="primary" href={localizeHref('/comunidad', locale)} className="help-link">
          {t('help_cta')}
        </Link>
      </div>
    </main>
  )
}
