import { companyTitle } from '@/lib/corporate'
import { localizeHref } from '@/lib/locale'
export default function CorporateLink({ locale }: { locale: string }) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  return (
    <a className="company-link" href={localizeHref('/corporaciones', locale)}>
      <span>
        <strong>{companyTitle[i]}</strong>
        {
          [
            'Planes de Recursos Humanos para traslados y apoyo continuo a equipos internacionales en Uruguay.',
            'Tailored relocation and ongoing support for international teams in Uruguay.',
            'Planos de RH para mudanças e apoio contínuo a equipes internacionais no Uruguai.',
          ][i]
        }
      </span>
      <b>{['Ver cómo funciona', 'How it works', 'Como funciona'][i]} →</b>
    </a>
  )
}
