import { safeChatUrl, type ChatLocale, type ChatSource } from './camila'
import { localizeHref } from './locale'

export type CamilaTextPart = { text: string; href?: string }
const linkPattern = /\[([^\]\n]{1,180})\]\((https?:\/\/[^\s<>]+|\/[^\s<>]+)\)|https?:\/\/[^\s<>]+|(?<![\w/:])\/(?:(?:es|en|pt|de|zh|ru|uk|sr|fr)\/)?(?:servicios|guias|vivir-en-uruguay|vivir|comunidad|recursos|explora|llegada|mi-uruguay|conocer-uruguay|sobre-nomad|uruguay|ayuda)(?=[/?#\s.,;:!?)]|$)[^\s<>]*|info@nomad\.com\.uy/gi
function cleanBareUrl(value: string) {
  let result = value.replace(/[.,;:!?]+$/, '')
  while (result.endsWith(')') && (result.match(/\)/g)?.length ?? 0) > (result.match(/\(/g)?.length ?? 0)) result = result.slice(0, -1)
  return result
}
export function camilaLinkUrl(value: string, locale: ChatLocale) {
  const url = safeChatUrl(value)
  return url ? safeChatUrl(localizeHref(url, locale)) : null
}
/** Parse text into React-safe segments; never evaluate HTML or arbitrary Markdown. */
export function camilaTextParts(text: string, locale: ChatLocale): CamilaTextPart[] {
  const parts: CamilaTextPart[] = []
  let cursor = 0
  for (const match of text.matchAll(linkPattern)) {
    const start = match.index!, raw = match[0]
    if (start > cursor) parts.push({ text: text.slice(cursor, start) })
    if (raw.toLowerCase() === 'info@nomad.com.uy') {
      parts.push({ text: raw, href: 'mailto:info@nomad.com.uy' })
    } else {
      const rawCandidate = match[2] ?? raw
      const candidate = cleanBareUrl(rawCandidate)
      const href = camilaLinkUrl(candidate, locale)
      if (href) {
        parts.push({ text: match[1] ?? candidate, href })
        if (candidate.length < rawCandidate.length) parts.push({ text: rawCandidate.slice(candidate.length) })
      } else parts.push({ text: raw })
    }
    cursor = start + raw.length
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor) })
  return parts
}
export function withCamilaGuidanceLinks(answer: string, sources: ChatSource[], locale: ChatLocale) {
  if (camilaTextParts(answer, locale).some(part => part.href?.startsWith('https:') || part.href?.startsWith('http:'))) return answer
  const unique = new Map<string, string>()
  for (const source of sources) {
    const href = camilaLinkUrl(source.url, locale)
    if (href) unique.set(href, source.title.replace(/[\[\]\r\n]/g, ' ').slice(0, 160))
    if (unique.size === 2) break
  }
  if (!unique.size) unique.set(camilaLinkUrl('/explora', locale)!, { de:'NomadUY entdecken', zh:'探索 NomadUY', es: 'Explorá NomadUY', en: 'Explore NomadUY', pt: 'Explore o NomadUY' ,ru:"Откройте для себя направление NomadUY",uk:"Дослідіть NomadUY",sr:"Истражите NomadUY",fr:"Explorer NomadUY"}[locale])
  const heading = { de:'Nützliche Links:', zh:'实用链接：', es: 'Enlaces útiles para seguir:', en: 'Useful links to get started:', pt: 'Links úteis para continuar:' ,ru:"Полезные ссылки для начала:",uk:"Корисні посилання для початку:",sr:"Корисне везе за почетак:",fr:"Liens utiles pour commencer :"}[locale]
  return answer.trimEnd() + '\n\n' + heading + '\n' + [...unique].map(([url, title]) => `- [${title}](${url})`).join('\n')
}
