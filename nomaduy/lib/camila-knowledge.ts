import { unstable_cache } from 'next/cache'
import { sanityFetch, assistantRecommendationsQuery } from './sanity'
import type { Recommendation } from './recommendation-fields'
import { searchCatalog } from './search-catalog'
import { searchScore } from './search-ranking'
import { localizeHref } from './locale'
import { nomadIdentity } from './nomad-identity'
import intentExtras from './intent-extras'
import { safeChatUrl, type ChatLocale } from './camila'
import type { SearchItem } from './planner'

const catalog = unstable_cache(async (locale: ChatLocale) => {
  const items = await searchCatalog(locale)
  const recommendations = await sanityFetch<Recommendation[]>(assistantRecommendationsQuery).catch(() => [])
  for (const item of recommendations) items.push({ href: safeChatUrl(item.href) ?? '/comunidad#recomendar', title: item.title, summary: item.description, keywords: [item.town, item.region, item.kind].join(' '), kind: 'Community' })
  const i = { es: 0, en: 1, pt: 2 }[locale]
  for (const [intent, entries] of Object.entries(intentExtras)) {
    for (const [questions, answers] of entries) items.push({ href: '/uruguay/' + intent, title: questions[i], summary: answers[i], kind: 'NomadUY' })
  }
  items.push({ href: '/sobre-nomad', title: nomadIdentity[locale].title, summary: Object.values(nomadIdentity[locale]).join(' '), kind: 'NomadUY' })
  return items
}, ['camila-catalog-v1'], { revalidate: 3600 })

export function rankKnowledge(items: SearchItem[], query: string) {
  return items.map(item => ({ item, score: searchScore(item, query) })).filter(row => row.score > 0).sort((a, b) => b.score - a.score).slice(0, 10).map(row => row.item)
}
function htmlText(html: string) {
  return html.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim()
}
async function publicPage(href: string, locale: ChatLocale) {
  // Only published NomadUY pages are fetched by our server; user URLs are never fetched.
  if (!href.startsWith('/') || href.startsWith('//') || /^\/(api|studio|_next)(\/|$)/.test(href)) return ''
  try {
    const url = new URL(localizeHref(href, locale), 'https://www.nomad.com.uy')
    url.hash = ''
    const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4500), redirect: 'error' })
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return ''
    const reader = response.body?.getReader()
    if (!reader) return ''
    let html = '', size = 0
    const decoder = new TextDecoder()
    while (size < 500_000) {
      const { value, done } = await reader.read()
      if (done) break
      size += value.length; html += decoder.decode(value, { stream: true })
    }
    await reader.cancel()
    return htmlText(html).slice(0, 9000)
  } catch { return '' }
}
export async function camilaKnowledge(locale: ChatLocale, query: string) {
  const items = await catalog(locale)
  const selected = rankKnowledge(items, query)
  const pages = [...new Set(selected.filter(item => item.href.startsWith('/')).map(item => item.href.split('#')[0]))].slice(0, 3)
  const pageText = await Promise.all(pages.map(async href => ({ href, text: await publicPage(href, locale) })))
  const sources = selected.map(item => ({ title: item.title, url: safeChatUrl(localizeHref(item.href, locale))! })).filter(item => item.url)
  const external = rankKnowledge(items.filter(item => /^https?:/.test(item.href)), query)
  const domains = new Set(['nomad.com.uy', 'gub.uy', 'uruguaynatural.com', 'liveinuruguay.uy', 'descubrimontevideo.uy', 'turismorocha.gub.uy'])
  for (const item of [...external, ...selected]) {
    const url = safeChatUrl(item.href)
    if (url && !item.href.startsWith('/')) domains.add(new URL(url).hostname.replace(/^www\./, ''))
  }
  const context = selected.map((item, index) => ({ source: index + 1, title: item.title, url: sources.find(source => source.title === item.title)?.url, text: (item.summary + '\n' + (item.keywords ?? '')).slice(0, 2600) }))
  return { sources, domains: [...domains].slice(0, 30), context: JSON.stringify({ entries: context, publishedPages: pageText }).slice(0, 25000) }
}
