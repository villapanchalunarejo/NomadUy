import moveQuestions from './move-questions.json'
import {stayGuides,stayPath,stayGuide,stayLanguage} from './stay-guides'
import {cityCostCopy} from './city-costs'
import {audienceContent,audiencePaths} from './audience-content'
import {relocationSeo} from './relocation-seo'
import {editorialLanguages} from './languages'
import {internationalPaths} from './international/paths'
import {flavors,flavorPath} from '@/lib/flavors'
import {movingPath,movingGuides} from './moving-guides'
import type { Metadata } from 'next'
import { localizeHref } from '@/lib/locale'

export const siteOrigin = 'https://www.nomad.com.uy'
export const publicPaths = ['/', '/sobre-nomad', '/corporaciones', '/partners', '/explora', '/mi-uruguay', '/comparar-paises', ...stayGuides.map(g=>stayPath(g.slug)), '/uruguay/viajar', '/uruguay/mudarse', '/servicios', '/estudiar', '/trabajo', '/emprender', '/llegada', '/ayuda', '/guias', '/guias/primeras-48h', '/vivir', '/vivir/salud', '/vivir/lugares', '/conocer-uruguay', '/recursos', '/comunidad', ...flavors.map(f=>flavorPath(f.slug)), ...movingGuides.map(g=>movingPath(g.slug))]

export function siteUrl(path: string, locale: string) {
  return new URL(localizeHref(path, locale).replace(/\/$/, '') || '/', siteOrigin).href
}

export function languageUrls(path: string) {
  if(path === '/vivir-en-uruguay/desde-rusia-y-bielorrusia')return {...Object.fromEntries(editorialLanguages.map(l=>[l==='zh'?'zh-Hans':l,siteUrl(path,l)])),'x-default':siteUrl(path,'ru')}
  return { es: siteUrl(path, 'es'), en: siteUrl(path, 'en'), pt: siteUrl(path, 'pt'), ...(internationalPaths.includes(path) ? {de:siteUrl(path,'de'),'zh-Hans':siteUrl(path,'zh'),ru:siteUrl(path,'ru'),uk:siteUrl(path,'uk'),sr:siteUrl(path,'sr'),fr:siteUrl(path,'fr')} : {}), 'x-default': siteUrl(path, 'es') }
}

export function pageSeo(path: string, locale: string, title: string, description: string): Metadata {
  const intent = relocationSeo[path]?.[locale]
  if (intent) [title,description] = intent
  const audience = audienceContent[locale as keyof typeof audienceContent]
  const intentPath = path
  const audienceIndex = audiencePaths.findIndex(p => p === intentPath)
  if (audience && audienceIndex >= 0) [title, description] = [audience[2][audienceIndex], audience[3][audienceIndex]]
  if (audience && path === '/') {
    title = ({es:'Vivir en Uruguay: nómades, expats y relocation',en:'Living in Uruguay: nomads, expats and relocation',pt:'Morar no Uruguai: nômades, expats e realocação',de:'Leben in Uruguay: digitale Nomaden, Expats und Entsendung',zh:'乌拉圭生活指南：数字游民、外籍居民与派驻',ru:'Жизнь в Уругвае: цифровые кочевники, экспаты и переезд',uk:'Життя в Уругваї: цифрові кочівники, експати та переїзд',sr:'Живот у Уругвају: дигитални номади, експати и пресељење',fr:"Vivre en Uruguay : nomades, expatriés et délocalisation"} as Record<string,string>)[locale]
    description = audience[1]
  }
  const cityCopy = cityCostCopy[locale as keyof typeof cityCostCopy]
  if (cityCopy && path === '/vivir-en-uruguay/costo-de-vida-2027') [title, description] = [cityCopy[4], cityCopy[5]]
  if (cityCopy && path === '/vivir') [title, description] = [cityCopy[6], cityCopy[7]]
  if (cityCopy && path === '/servicios') title = cityCopy[8]
  const stay=path.startsWith('/uruguay/')?stayGuide(path.split('/').pop()!):undefined
  if(stay){const l=stayLanguage(locale);title=stay.title[l];description=stay.intro[l]}
  const questions = moveQuestions[locale as keyof typeof moveQuestions]
  if (questions && path === '/guias/encontrar-apartamento') {
    const [question,answer] = questions.rows[1]
    description = question + ' ' + answer.split(/[.。]/)[0] + (locale === 'zh' ? '。' : '.')
  }
  if (questions && path === '/comparar-paises') {
    description = questions.rows[5][0] + ' ' + questions.rows[6][0] + ' ' + description
  }
  const canonical = siteUrl(path, locale)
  const shareLocale = { es: 'es_UY', en: 'en_US', pt: 'pt_BR', de: 'de_DE', zh: 'zh_CN', ru:'ru_RU', uk:'uk_UA', sr:'sr_RS',fr:'fr_FR' }[locale] ?? 'es_UY'
  return {
    title: title + ' — NomadUY',
    description,
    alternates: { canonical, languages: languageUrls(path) },
    openGraph: { type: 'website', siteName: 'NomadUY', title, description, url: canonical, locale: shareLocale },
  }
}
