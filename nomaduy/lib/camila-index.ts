import type { SearchItem } from './planner'
import { normalizeSearch } from './planner'
import { searchScore } from './search-ranking'
import { safeChatUrl } from './camila'

function decode(text: string) {
  return text.replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, code: string) => {
    const n = code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : Number(code)
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : ' '
  }).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}
const plain = (html: string) => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim()

/** Keep every portion of long articles searchable, rather than truncating the end. */
export function knowledgeChunks(item: SearchItem): SearchItem[] {
  const text = [item.summary, item.keywords].filter(Boolean).join('\n')
  const result: SearchItem[] = []
  for (let start = 0; start < text.length; start += 1480) {
    result.push({ ...item, summary: text.slice(start, start + 1600), keywords: undefined })
  }
  return result.length ? result : [item]
}

/** Read only published page content. Scripts, navigation and forms are not knowledge. */
export function pageKnowledge(html: string, href: string): SearchItem[] {
  const title = plain(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? href)
  let body = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? ''
  body = body.replace(/<(script|style|noscript|nav|footer|dialog|form)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
  const items: SearchItem[] = []
  const sections = body.split(/(?=<h[2-3]\b)/i)
  for (const section of sections) {
    const heading = section.match(/^<h[2-3]\b([^>]*)>([\s\S]*?)<\/h[2-3]>/i)
    const anchor = heading?.[1].match(/\bid="([^"<>]+)"/i)?.[1]
    const url = href.split('#')[0] + (anchor ? '#' + anchor : '')
    const name = heading ? title + ' — ' + plain(heading[2]) : title
    const text = plain(section)
    if (text) items.push(...knowledgeChunks({ href: url, title: name, summary: text, kind: 'NomadUY' }))
    for (const link of section.matchAll(/<a\b[^>]*\bhref="([^"<>]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      const target = safeChatUrl(decode(link[1]))
      const label = plain(link[2])
      if (target && label && !new URL(target).hostname.endsWith('nomad.com.uy')) items.push({ href: target, title: label, summary: name + ': ' + text.slice(0, 500), kind: 'External' })
    }
  }
  return items
}
const filler = new Set('where can could find what which is are how please tell about there near site nomad nomaduy uruguay donde puedo podes hay que como cuales qual quais onde posso voce voce gostaria sobre sitio pagina encontrar buscar favor'.split(' '))
export function rankKnowledge(items: SearchItem[], query: string) {
  const terms = normalizeSearch(query).split(/[^a-z0-9]+/).filter(word => !filler.has(word))
  const focused = terms.join(' ').replace(/coworks|coworkings|coworking/g, 'cowork') || query
  const counts = new Map<string, number>()
  return items.map(item => ({ item, score: searchScore(item, focused) })).filter(row => row.score > 0).sort((a, b) => b.score - a.score).filter(({ item }) => {
    const key = item.href.split('#')[0]
    const count = counts.get(key) ?? 0
    counts.set(key, count + 1)
    return count < 2
  }).slice(0, 10).map(row => row.item)
}
