import { movingGuides, movingPath } from '@/lib/moving-guides'
import { localizeHref } from '@/lib/locale'
export default function MovingGrid({ locale, related }: { locale: string; related?: number[] }) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const rows = related ? related.map((id) => movingGuides[id]) : movingGuides
  return (
    <section className="moving-index" id="instalarse">
      <h2>
        {
          (related
            ? ['Seguí planificando', 'Keep planning', 'Continue planejando']
            : ['Instalarse en Uruguay', 'Settling in Uruguay', 'Morar no Uruguai'])[i]
        }
      </h2>
      <div>
        {rows.map((g) => (
          <a key={g.slug} href={localizeHref(movingPath(g.slug), locale)}>
            {g.title[i]} <span aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </section>
  )
}
