import PreviewCard from '@/components/ui/PreviewCard'
import { linkTarget } from '@/lib/link-target'
import { ArrivalDetails } from '@/components/sections/discover/Content'
import Link from 'next/link'
import { getTranslations, getLocale } from 'next-intl/server'
import { localizeHref } from '@/lib/locale'
import {
  DeviceMobile,
  CurrencyDollar,
  Car,
  CreditCard,
  Buildings,
  IdentificationCard,
  FirstAid,
  Globe,
} from '@phosphor-icons/react/dist/ssr'
import type { Icon } from '@phosphor-icons/react'

const iconMap: Record<string, Icon> = {
  DeviceMobile,
  CurrencyDollar,
  Car,
  CreditCard,
  Buildings,
  IdentificationCard,
  FirstAid,
  Globe,
}

const phaseIds = ['fase-1', 'fase-2', 'fase-3']

type StepData = {
  num: number
  icon: string
  title: string
  subtitle: string
  priorityLabel: string
  body: string
  tips?: string[]
  infoType?: string
  infoTitle?: string
  infoBody?: string
}

type PhaseData = {
  badgeNum: string
  badgeColor: string
  time: string
  timeColor: string
  title: string
  steps: StepData[]
}

export default async function GuiaTimeline() {
  const [t, locale] = await Promise.all([getTranslations('guias.primeras48'), getLocale()])
  const phases = t.raw('phases') as PhaseData[]

  return (
    <div className="guide-layout">
      <aside className="guide-toc">
        <div className="toc-label">{t('toc_label')}</div>
        <ul className="toc-list">
          {phases.map((p, i) => (
            <li key={phaseIds[i]} className="toc-item">
              <a href={`#${phaseIds[i]}`}>
                <span className="toc-dot" />
                {p.title}
              </a>
            </li>
          ))}
        </ul>
        <a data-button-kind="primary"
          href={`/guides/guia-${locale}.pdf`}
          {...linkTarget(`/guides/guia-${locale}.pdf`)}
          className="toc-pdf-cta"
        >
          <strong>{t('pdf_cta_title')}</strong>
          <span>{t('pdf_cta_desc')}</span>
        </a>
      </aside>

      <div>
        <div className="guide-content">
          {phases.map((phase, pi) => (
            <section key={phaseIds[pi]} id={phaseIds[pi]} className="timeline-section">
              <PreviewCard className="topic-fold">
                <summary>
                  <span className="phase-header">
                    <span className={`phase-badge ${phase.badgeColor}`}>{phase.badgeNum}</span>
                    <span className="phase-meta">
                      <span className={`phase-time ${phase.timeColor}`}>{phase.time}</span>
                      <strong>{phase.title}</strong>
                    </span>
                  </span>
                </summary>
                <div className="steps-list">
                  {phase.steps.map((step) => {
                    const StepIcon = iconMap[step.icon] ?? Globe
                    return (
                      <div key={step.num} className="step-card">
                        <div className="step-header">
                          <div className="step-num">{step.num}</div>
                          <div className="step-icon">
                            <StepIcon size={22} weight="thin" />
                          </div>
                          <div className="step-title-group">
                            <div className="step-title">{step.title}</div>
                            <div className="step-subtitle">{step.subtitle}</div>
                          </div>
                          <span className="step-priority priority-now">{step.priorityLabel}</span>
                        </div>
                        <div className="step-body">
                          <p>{step.body}</p>
                          <ArrivalDetails step={step.num} />
                          {step.num === 2 && (
                            <p className="discovery-actions">
                              <Link href={localizeHref('/servicios#dinero', locale)}>
                                {locale === 'en'
                                  ? 'Cash, ATMs and exchange offices'
                                  : locale === 'pt'
                                    ? 'Dinheiro, caixas e casas de câmbio'
                                    : 'Efectivo, cajeros y casas de cambio'}{' '}</Link>
                            </p>
                          )}
                          {step.num === 3 && (
                            <p className="discovery-actions">
                              <Link href={localizeHref('/explora#apps-transporte', locale)}>
                                {locale === 'en'
                                  ? "Uber, Cabify, taxis and other apps"
                                  : locale === 'pt'
                                    ? "Uber, Cabify, táxis e outros apps"
                                    : "Uber, Cabify, taxis y otras apps"}
                              </Link>
                              <Link href={localizeHref('/vivir#alojamiento', locale)}>
                                {locale === 'en'
                                  ? "Where to stay when you arrive"
                                  : locale === 'pt'
                                    ? "Onde se hospedar ao chegar"
                                    : "Dónde quedarte al llegar"}
                              </Link>
                            </p>
                          )}
                          {step.num === 7 && (
                            <p className="discovery-actions">
                              <Link href={localizeHref('/guias/legal-visas', locale)}>
                                {t('residency_link')}</Link>
                            </p>
                          )}
                          {step.num === 8 && (
                            <p className="discovery-actions">
                              <Link href={localizeHref('/guias/salud-mutualistas', locale)}>
                                {t('health_link')}</Link>
                            </p>
                          )}
                          {step.tips && step.num !== 1 && step.num !== 4 && (
                            <div className="step-tips">
                              <div className="step-tips-label">
                                {locale === 'en'
                                  ? 'Community tips'
                                  : locale === 'pt'
                                    ? 'Dicas da comunidade'
                                    : 'Tips de la comunidad'}
                              </div>
                              <ul>
                                {step.tips.map((tip) => (
                                  <li key={tip}>{tip}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {step.infoType && (
                            <div className={`info-box ${step.infoType}`}>
                              <strong>{step.infoTitle}</strong>
                              <p>{step.infoBody}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </PreviewCard>
            </section>
          ))}
        </div>

        <div className="guide-cta-bar">
          <div>
            <h3>{t('footer_title')}</h3>
            <p>{t('footer_desc')}</p>
          </div>
          <div className="cta-bar-actions">
            <Link data-button-kind="primary"
              href={`/guides/guia-${locale}.pdf`}
              {...linkTarget(`/guides/guia-${locale}.pdf`)}
              className="btn-primary"
            >
              {t('footer_download')}
            </Link>
            <Link data-button-kind="secondary" href={localizeHref('/comunidad', locale)} className="btn-ghost">
              {t('footer_community')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
