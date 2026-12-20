import PreviewCard from '@/components/ui/PreviewCard'
import { flavors, flavorLabels, flavorPath, type Flavor } from '@/lib/flavors'
import { localizeHref } from '@/lib/locale'
import './health-tools.css'
function Markets({ i }: { i: number }) {
  const labels = [
    ['Estados Unidos', 'United States', 'Estados Unidos'],
    ['China', 'China', 'China'],
    ['Unión Europea', 'European Union', 'União Europeia'],
  ]
  return (
    <figure style={{ margin: '24px 0', padding: 18, background: '#f1f6fc', borderRadius: 16 }}>
      <figcaption>
        <strong>
          {['Carne bovina en millones de US$', 'Beef in US$ millions', 'Carne bovina em milhões de US$'][i]} ·
          2025
        </strong>
      </figcaption>
      {[875, 721, 591].map((v, j) => (
        <div key={v} style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{labels[j][i]}</span>
            <strong>{v}</strong>
          </div>
          <div style={{ background: '#1b4f8a', height: 10, borderRadius: 5, width: (v / 875) * 100 + '%' }} />
        </div>
      ))}
      <small>Uruguay XXI · 2025</small>
    </figure>
  )
}
export function FlavorLinks({ locale, except }: { locale: string; except?: string }) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  return (
    <PreviewCard className="topic-fold care" id="sabores">
      <summary>
        <h2>{flavorLabels[i]}</h2>
      </summary>
      <div className="care-links">
        {flavors
          .filter((f) => f.slug !== except)
          .map((f) => (
            <a key={f.slug} href={localizeHref(flavorPath(f.slug), locale)}>
              {f.title[i]}</a>
          ))}
      </div>
    </PreviewCard>
  )
}
export default function FlavorGuide({ locale, flavor }: { locale: string; flavor: Flavor }) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  return (
    <div>
      {flavor.sections.map((s) => (
        <PreviewCard key={s.id} className="topic-fold care" id={s.id}>
          <summary>
            <h2>{s.heading[i]}</h2>
          </summary>
          {s.body.map((p, j) => (
            <p key={j}>{p[i]}</p>
          ))}
          {s.id === 'mercados' && <Markets i={i} />}
          {!!s.links.length && (
            <div className="care-links">
              {s.links.map(([name, url]) =>
                url.startsWith('/') ? (
                  <a key={url} href={localizeHref(url, locale)}>
                    {name}</a>
                ) : (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                    {name}</a>
                ),
              )}
            </div>
          )}
        </PreviewCard>
      ))}
      <FlavorLinks locale={locale} except={flavor.slug} />
    </div>
  )
}
