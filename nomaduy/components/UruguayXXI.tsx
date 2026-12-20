import PreviewCard from '@/components/ui/PreviewCard'
import { officialResources, type Topic } from '@/lib/uruguay-xxi'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'

const sections: [string[], Topic[]][] = [
  [
    ['Llegada y residencia', 'Arrival and residency', 'Chegada e residência'],
    ['entry', 'papers', 'arrival', 'remote', 'taxhome', 'relocation'],
  ],
  [
    ['Vivienda y vida diaria', 'Housing and daily life', 'Moradia e vida cotidiana'],
    ['life', 'housing', 'cost', 'health', 'culture'],
  ],
  [
    ['Educación', 'Education', 'Educação'],
    ['school', 'study', 'degree', 'spanish'],
  ],
  [
    ['Trabajo y salarios', 'Jobs and pay', 'Trabalho e salários'],
    ['work', 'pay', 'labor', 'social', 'hr', 'hire'],
  ],
  [
    ['Emprender', 'Entrepreneurship', 'Empreendedorismo'],
    ['business', 'support', 'startups', 'finance', 'cowork'],
  ],
  [
    ['Empresas e inversión', 'Business and investment', 'Empresas e investimento'],
    ['company', 'tax', 'benefits', 'invest', 'guide'],
  ],
  [
    ['Servicios profesionales', 'Professional services', 'Serviços profissionais'],
    ['banks', 'insurance', 'accounting', 'legal', 'directory'],
  ],
  [
    ['Economía y territorio', 'Economy and regions', 'Economia e regiões'],
    ['departments', 'sectors', 'data', 'why', 'tech', 'agro'],
  ],
]

const guides: Record<string, Topic[]> = {
  viajar: ['entry', 'arrival', 'culture'],
  'estadia-temporal': ['remote', 'housing', 'cost', 'taxhome'],
  mudarse: ['papers', 'taxhome', 'relocation', 'school', 'health'],
  'legal-visas': ['entry', 'papers', 'remote', 'taxhome'],
  'encontrar-apartamento': ['housing', 'relocation', 'cost'],
  'barrios-montevideo': ['housing', 'cost', 'school'],
  'salud-mutualistas': ['health', 'social'],
  'cultura-uruguay': ['culture', 'spanish'],
  'gastronomia-uruguaya': ['culture', 'agro'],
  'moverse-uruguay': ['arrival', 'life'],
}

type Props = { locale: string; guide?: string; topics?: readonly Topic[]; hub?: boolean; inline?: boolean }

export default function UruguayXXI({ locale, topics, guide, hub, inline }: Props) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const resources = officialResources(locale)
  const selected = topics ?? guides[guide ?? ''] ?? []
  const links = (keys: readonly Topic[]) =>
    keys.map((key) => {
      const { href, title, source } = resources[key]
      return (
        <a key={key} href={href} {...linkTarget(href)} title={source}>
          {title}
        </a>
      )
    })
  if (hub)
    return (
      <section className="discovery-section" id="uruguay-xxi">
        <PreviewCard className="topic-fold">
          <summary>
            <h2>{['Uruguay XXI por tema', 'Uruguay XXI by topic', 'Uruguay XXI por tema'][i]}</h2>
          </summary>
          <header className="discovery-heading">
            <p>
              {
                [
                  'Consultá las guías de Uruguay XXI y su portal Live in Uruguay antes de mudarte, trabajar o invertir.',
                  'Explore guides from Uruguay XXI and its Live in Uruguay portal before you move, work or invest.',
                  'Consulte os guias do Uruguay XXI e seu portal Live in Uruguay antes de se mudar, trabalhar ou investir.',
                ][i]
              }
            </p>
            <a href="https://www.liveinuruguay.uy/" {...linkTarget('https://www.liveinuruguay.uy/')}>
              Live in Uruguay</a>
          </header>
          <div className="discovery-grid">
            {sections.map(([name, keys]) => (
              <div className="discovery-card" key={name[0]}>
                <h3>{name[i]}</h3>
                <div className="discovery-actions xxi-list">{links(keys)}</div>
              </div>
            ))}
          </div>
        </PreviewCard>
      </section>
    )
  if (!selected.length) return null
  const row = (
    <div className="discovery-actions xxi-links">
      <strong>Uruguay XXI</strong>
      {links(selected)}
      {!inline && (
        <a href={localizeHref('/recursos#uruguay-xxi', locale)}>
          {['Ver todos los temas', 'All topics', 'Todos os temas'][i]}</a>
      )}
    </div>
  )
  return inline ? (
    row
  ) : (
    <aside className="discovery-section" aria-label="Uruguay XXI">
      {row}
    </aside>
  )
}
