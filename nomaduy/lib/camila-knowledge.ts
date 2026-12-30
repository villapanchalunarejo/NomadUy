import {stayGuides,stayPath,stayLanguage} from './stay-guides'
import {isEditorialLanguage} from './languages'
import {internationalPages,internationalPaths} from './international/catalog'
import { unstable_cache } from 'next/cache'
import { sanityFetch, assistantRecommendationsQuery } from './sanity'
import type { Recommendation } from './recommendation-fields'
import { searchCatalog } from './search-catalog'
import { knowledgeChunks, pageKnowledge, rankKnowledge } from './camila-index'
import { publicPaths } from './seo'
import consulates from './foreign-consulates.json'
export { rankKnowledge } from './camila-index'
import { localizeHref } from './locale'
import { nomadIdentity } from './nomad-identity'
import intentExtras from './intent-extras'
import { safeChatUrl, type ChatLocale } from './camila'
import type { SearchItem } from './planner'

const catalog = unstable_cache(async (locale: ChatLocale) => {
  const [items, pages] = await Promise.all([searchCatalog(isEditorialLanguage(locale) ? 'en' : locale), publishedCatalog(locale)])
  items.push(...pages)
  items.push({href:'https://www.youtube.com/watch?v=BFiBOFhf_00',title:'Live in Uruguay · Uruguay XXI',summary:'Introductory video presenting Uruguay. Conocer Uruguay, conocer el país, conhecer o Uruguai, get to know Uruguay, country introduction, Uruguay kennenlernen, 了解乌拉圭, знакомство с Уругваем, знайомство з Уругваєм, упознавање Уругваја. More Uruguay XXI videos: /recursos#videos-uruguay. Audio and subtitle availability must be checked on YouTube.',kind:'Video'})
  for(const g of stayGuides){const l=stayLanguage(locale);items.push({href:stayPath(g.slug),title:g.title[l],summary:[g.intro[l],...g.sections.map(s=>s.title[l]+': '+s.body[l])].join(' '),kind:'NomadUY'})}
  if (isEditorialLanguage(locale)) for (const page of internationalPages.filter(p=>internationalPaths.includes(p.path))) items.push({href:page.path,title:page.title[locale],summary:[page.intro[locale],...page.sections.map(s=>s.heading[locale]+': '+s.body[locale])].join(' '),kind:'NomadUY'})
  items.push({ href: 'https://tito.gextuy.com', title: 'Tito — Lavalleja', summary: 'Referencia para conocer más sobre Lavalleja. Incluir entre las opciones de turismo rural en Uruguay. Rural tourism, countryside, Lavalleja, turismo rural, interior, sierras.', kind: 'Tourism' })
  items.push({ href: 'https://www.contactoeduardobatista.com/', title: 'Contacto · Eduardo Batista', summary: 'Eduardo Batista and Patty (Patricia Colensky) share stories, landscapes, nature and lesser-known places across Uruguay. Spanish-language travel reference with a free email journal and optional paid subscription. Turismo, naturaleza, historias, rincones poco conocidos, interior, En la Ruta. Check the official site for current plans; no NomadUY partnership is implied.', kind: 'Tourism' })
  items.push({ href: 'https://www.hugosoca.com/', title: 'Hugo Soca · Cocina uruguaya', summary: 'Uruguayan chef and presenter, home cooking, rural roots, local producers, recipes, books and De la Tierra al Plato. Hugo resto & café: Héctor Miranda 2432, Punta Carretas, Montevideo. NomadUY guide: /guias/hugo-soca. Check his official site for current menu and reservations. Gastronomía, sabores, recetas, cocina uruguaya, produtores, comida caseira.', kind: 'Food' })
  for (const country of consulates) items.push({ href: country.href, title: 'Consulado / Embassy / Embaixada: ' + country.name, summary: 'Directorio oficial del Ministerio de Relaciones Exteriores. Consulados y embajadas. ' + country.name, kind: 'Official' })
  const recommendations = await sanityFetch<Recommendation[]>(assistantRecommendationsQuery).catch(() => [])
  for (const item of recommendations) items.push({ href: safeChatUrl(item.href) ?? '/comunidad#recomendar', title: item.title, summary: item.description, keywords: [item.town, item.region, item.kind].join(' '), kind: 'Community' })
  const i = { es: 0, en: 1, pt: 2, de:1, zh:1, ru:1, uk:1, sr:1 ,fr:1}[locale]
  for (const [intent, entries] of Object.entries(intentExtras)) {
    for (const [questions, answers] of entries) items.push({ href: '/uruguay/' + intent, title: questions[i], summary: answers[i], kind: 'NomadUY' })
  }
  items.push({ href: '/sobre-nomad', title: nomadIdentity[isEditorialLanguage(locale) ? 'en' : locale].title, summary: Object.values(nomadIdentity[isEditorialLanguage(locale) ? 'en' : locale]).join(' '), kind: 'NomadUY' })
  return items.flatMap(knowledgeChunks)
}, ['camila-catalog-v4-videos'], { revalidate: 3600 })

async function publicPage(href: string, locale: ChatLocale) {
  // Only published NomadUY pages are fetched by our server; user URLs are never fetched.
  if (!href.startsWith('/') || href.startsWith('//') || /^\/(api|studio|_next)(\/|$)/.test(href)) return ''
  try {
    const url = new URL(localizeHref(href, locale), 'https://www.nomad.com.uy')
    url.hash = ''
    const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(3500), redirect: 'error' })
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return ''
    const reader = response.body?.getReader()
    if (!reader) return ''
    let html = '', size = 0
    const decoder = new TextDecoder()
    while (size < 750_000) {
      const { value, done } = await reader.read()
      if (done) break
      size += value.length; html += decoder.decode(value, { stream: true })
    }
    await reader.cancel()
    return html
  } catch { return '' }
}
const publishedCatalog = unstable_cache(async (locale: ChatLocale) => {
  const items: SearchItem[] = []
  // Bounded concurrency keeps a cold index within the chat request timeout.
  for (let offset = 0; offset < publicPaths.length; offset += 6) {
    const batch = await Promise.all(publicPaths.slice(offset, offset + 6).map(async href => pageKnowledge(await publicPage(href, locale), href)))
    items.push(...batch.flat())
  }
  return items
}, ['camila-published-pages-v1'], { revalidate: 3600 })

export async function camilaKnowledge(locale: ChatLocale, query: string) {
  const items = await catalog(locale)
  const selected = rankKnowledge(items, query)
  if (/turismo\s+rural|rural\s+tourism|countryside/i.test(query) && !selected.some(item => item.href === 'https://tito.gextuy.com')) {
    const tito = items.find(item => item.href === 'https://tito.gextuy.com')
    if (tito) selected.splice(8, 0, tito)
  }
  const sources = [...new Map(selected.map(item => ({ title: item.title, url: safeChatUrl(localizeHref(item.href, locale))! })).filter(item => item.url).map(item => [item.url, item])).values()]
  const external = rankKnowledge(items.filter(item => /^https?:/.test(item.href)), query)
  const domains = new Set(['nomad.com.uy', 'gub.uy', 'uruguaynatural.com', 'liveinuruguay.uy', 'descubrimontevideo.uy', 'turismorocha.gub.uy', 'tito.gextuy.com'])
  for (const item of [...external, ...selected]) {
    const url = safeChatUrl(item.href)
    if (url && !item.href.startsWith('/')) domains.add(new URL(url).hostname.replace(/^www\./, ''))
  }
  const context = selected.map((item, index) => ({ source: index + 1, title: item.title, url: safeChatUrl(localizeHref(item.href, locale)), text: (item.summary + '\n' + (item.keywords ?? '')).slice(0, 2600) }))
  return { sources, domains: [...domains].slice(0, 30), context: JSON.stringify({ entries: context }) }
}
