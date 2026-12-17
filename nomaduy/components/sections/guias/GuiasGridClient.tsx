'use client'

import {guidePhotoName} from '@/lib/guide-photos'
import {storyPhotos,photoLanguage} from '@/lib/photo-story'
import { discoveryCopy } from '@/lib/discovery-copy'

import SaveButton from '@/components/planner/Favorites'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Wine,
  ForkKnife,
  Leaf,
  Cow,
  GraduationCap,
  AirplaneTakeoff,
  Scales,
  MapPin,
  Bus,
  FirstAid,
  Bank,
  Laptop,
  UsersThree,
  ChatTeardropText,
  House,
  Heart,
  MapTrifold,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import { createClient } from 'next-sanity'
import { createImageUrlBuilder } from '@sanity/image-url'
import { useTranslations, useLocale } from 'next-intl'
import { localizeHref } from '@/lib/locale'
import type { GuideCard, GuideIcon } from '@/types'

const _client = createClient({
  projectId: 'ohjste83',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})
const _builder = createImageUrlBuilder(_client)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const urlFor = (source: any) => _builder.image(source)

const iconMap: Record<GuideIcon, Icon> = {
  airplane: AirplaneTakeoff,
  scales: Scales,
  mapPin: MapPin,
  bus: Bus,
  firstAid: FirstAid,
  bank: Bank,
  laptop: Laptop,
  usersThree: UsersThree,
  chatTeardrop: ChatTeardropText,
  house: House,
  heart: Heart,
  map: MapTrifold,
}

const foodCards: Record<string, [Icon, string]> = {
  'gastronomia-uruguaya': [ForkKnife, 'linear-gradient(125deg,#8c4a25,#db9732)'],
  'bodegas-y-vinos': [Wine, 'linear-gradient(125deg,#4c1638,#a64b62)'],
  'olivicultura-y-olivares': [Leaf, 'linear-gradient(125deg,#244637,#879543)'],
  'carne-uruguaya': [Cow, 'linear-gradient(125deg,#522b25,#bc5c37)'],
}
const categoryGradients: Record<string, string> = {
  llegada: '#1B4F8A',
  legal: '#2E7D52',
  vivienda: '#D4922A',
  trabajo: '#1B4F8A',
  moverse: '#2E7D52',
  salud: '#c0392b',
  familia: '#8e44ad',
  finanzas: '#16a085',
  idioma: '#D4922A',
}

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
          const food = foodCards[guide.slug.current]
          const GIcon =
            food?.[0] ?? (guide.slug.current === 'estudiar' ? GraduationCap : (iconMap[guide.icon] ?? Laptop))
          const bg = food?.[1] ?? categoryGradients[guide.category ?? ''] ?? '#1B4F8A'
          const href = guide.status === 'ready' ? (guide.href ?? `/guias/${guide.slug.current}`) : null
          const cover=storyPhotos.find(p=>p.name===guidePhotoName(guide.slug.current))
          const imgUrl = cover ? '/images/editorial/'+cover.name+'.jpg' : guide.coverImage ? urlFor(guide.coverImage).width(600).height(400).url() : null

          const inner = (
            <>
              {/* Blurred photo + icon */}
              <div className={"gcard-thumb"+(cover?" gcard-thumb-editorial":"")}>
                {imgUrl ? (
                  <>
                    <Image
                      src={imgUrl}
                      alt={cover?.labels[photoLanguage(locale)] ?? guide.title}
                      fill
                      sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                    {!cover && <div className="gcard-thumb-overlay" />}
                  </>
                ) : (
                  <div className="gcard-thumb-color" style={{ background: bg }} />
                )}
                {!cover && <div className="gcard-thumb-icon">
                  <GIcon size={32} weight="light" color="#fff" />
                </div>}
              </div>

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
              <Link href={localizeHref(href, locale)} className="gcard">
                {inner}
              </Link>
              {cover && <p className="photo-credit"><a href={cover.source} target="_blank" rel="noopener noreferrer">{cover.labels[photoLanguage(locale)]}</a> · <a href={'authorUrl' in cover?cover.authorUrl:cover.source} target="_blank" rel="noopener noreferrer">{cover.author}</a> · <a href={cover.licenseUrl} target="_blank" rel="noopener noreferrer">{cover.license}</a></p>}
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
