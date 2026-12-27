import { flavors, flavorPath } from '@/lib/flavors'
import { healthTitle, healthSummary, rentTitle, rentSummary } from '@/lib/settling'
import { studyTitle, studyIntro } from '@/lib/study'
import { sanityFetch, guidesQuery } from '@/lib/sanity'
import { movingGuides, movingPath } from '@/lib/moving-guides'
import type { GuideCard } from '@/types'
import GuiasGridClient from './GuiasGridClient'

// Reuse the cover of a related editorial guide, resolving the latest asset at render time.
const cards: Record<string, [string, GuideCard['icon'], string, string[]]> = {
  'comprar-vivienda': ['vivienda','house','encontrar-apartamento',['Compra de vivienda','Buying a home','Compra de imóvel']],
  'numero-estados-unidos-sms': ['llegada', 'airplane', 'primeras-48h', ['Telefonía', 'Connectivity', 'Telefonia']],
  relocalizacion: ['vivienda', 'house', 'encontrar-apartamento', ['Mudanza', 'Moving', 'Mudança']],
  'residencia-para-extranjeros': [
    'legal',
    'scales',
    'legal-visas',
    ['Residencia', 'Residency', 'Residência'],
  ],
  'costo-de-vida-2027': [
    'finanzas',
    'bank',
    'barrios-montevideo',
    ['Calculadora', 'Calculator', 'Calculadora'],
  ],
  'desde-brasil': ['llegada', 'map', 'cultura-uruguay', ['Brasil', 'Brazil', 'Brasil']],
  'desde-estados-unidos': ['llegada', 'airplane', 'primeras-48h', ['EE. UU.', 'USA', 'EUA']],
  'colegios-internacionales': [
    'familia',
    'mapPin',
    'barrios-montevideo',
    ['Educación', 'Education', 'Educação'],
  ],
  'mudarse-con-mascotas': ['llegada', 'heart', 'primeras-48h', ['Mascotas', 'Pets', 'Pets']],
  jubilarse: ['finanzas', 'bank', 'salud-mutualistas', ['Jubilación', 'Retirement', 'Aposentadoria']],
  'vivir-con-hijos': ['familia', 'usersThree', 'encontrar-apartamento', ['Familia', 'Family', 'Família']],
  'autos-y-electricos': ['moverse', 'bus', 'moverse-uruguay', ['Calculadora', 'Calculator', 'Calculadora']],
}
export default async function GuiasGrid({ locale }: { locale: string }) {
  const records = await sanityFetch<GuideCard[]>(guidesQuery, { locale })
  const guides = records.filter((g) => !flavors.some((f) => f.slug === g.slug.current))
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const moving = movingGuides.map((g) => {
    const [category, icon, source, tags] = cards[g.slug] ?? cards.relocalizacion
    return {
      _id: movingPath(g.slug),
      href: movingPath(g.slug),
      slug: { current: g.slug },
      title: g.title[i],
      summary: g.intro[i],
      status: 'ready' as const,
      category,
      icon,
      tags: [tags[i]],
      coverImage: guides.find((item) => item.slug.current === source)?.coverImage,
    }
  })
  return (
    <GuiasGridClient
      guides={[
        ...guides
          .filter((g) => g.status === 'ready')
          .map((g) =>
            g.slug.current === 'encontrar-apartamento'
              ? { ...g, title: rentTitle[i], summary: rentSummary[i] }
              : g.slug.current === 'salud-mutualistas'
                ? { ...g, title: healthTitle[i], summary: healthSummary[i] }
                : g,
          ),
        {
          _id: '/estudiar',
          href: '/estudiar',
          slug: { current: 'estudiar' },
          title: studyTitle[i],
          summary: studyIntro[i],
          status: 'ready',
          category: 'educacion',
          icon: 'mapPin',
          tags: [['Universidades', 'Universities', 'Universidades'][i]],
          coverImage: guides.find((g) => g.slug.current === 'barrios-montevideo')?.coverImage,
        },
        ...flavors.map((f) => ({
          _id: flavorPath(f.slug),
          href: flavorPath(f.slug),
          slug: { current: f.slug },
          title: f.title[i],
          summary: f.summary[i],
          status: 'ready' as const,
          category: 'sabores',
          icon: 'heart' as const,
          tags: [],
          coverImage: records.find((g) => g.slug.current === f.slug)?.coverImage,
        })),
        ...moving,
        ...guides.filter((g) => g.status !== 'ready'),
      ]}
    />
  )
}
