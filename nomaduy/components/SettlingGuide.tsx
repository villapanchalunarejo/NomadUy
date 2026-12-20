import PreviewCard from '@/components/ui/PreviewCard'
import { healthTopics, rentTopics, healthPath } from '@/lib/settling'
import { localizeHref } from '@/lib/locale'
import './health-tools.css'
export default function SettlingGuide({ locale, health }: { locale: string; health: boolean }) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const url = (path: string) => localizeHref(path, locale)
  return (
    <div>
      {health && (
        <div className="services-shortcuts">
          <a data-button-kind="secondary" href={url(healthPath + '#comparador')}>
            {['Comparar coberturas', 'Compare providers', 'Comparar prestadores'][i]}</a>
          <a data-button-kind="secondary" href={url(healthPath + '#gasto-salud')}>
            {['Estimar gastos', 'Estimate costs', 'Estimar gastos'][i]}</a>
          <a data-button-kind="secondary" href={url('/ayuda')}>{['Emergencias', 'Emergencies', 'Emergências'][i]}</a>
        </div>
      )}
      {(health ? healthTopics : rentTopics).map(([id, title, body, links]) => (
        <PreviewCard id={id} key={id} className="topic-fold care">
          <summary>
            <h2>{title[i]}</h2>
          </summary>
          <p>{body[i]}</p>
          {links.length > 0 && (
            <div className="care-links">
              {links.map(([name, href]) =>
                href.startsWith('/') ? (
                  <a href={url(href)} key={href}>
                    {name}</a>
                ) : (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                    {name}</a>
                ),
              )}
            </div>
          )}
        </PreviewCard>
      ))}
      <p>
        {
          [
            'Fuentes revisadas el 15 de diciembre de 2026. Confirmá condiciones y precios antes de contratar.',
            'Sources checked December 15, 2026. Confirm terms and prices before signing.',
            'Fontes consultadas em 15 de dezembro de 2026. Confirme condições e preços antes de contratar.',
          ][i]
        }
      </p>
      <div className="services-shortcuts">
        <a data-button-kind="secondary" href={url('/ayuda-personalizada?servicio=' + (health ? 'salud' : 'vivienda') + '#consulta')}>
          {
            (health
              ? [
                  'Pedir apoyo para comparar coberturas',
                  'Get help comparing coverage',
                  'Pedir ajuda para comparar planos',
                ]
              : [
                  'Pedir ayuda con vivienda y garantías',
                  'Get help with rentals and guarantees',
                  'Pedir ajuda com aluguel e garantias',
                ])[i]
          }{' '}</a>
      </div>
    </div>
  )
}
