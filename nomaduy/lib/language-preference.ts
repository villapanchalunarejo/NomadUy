import {siteLanguages} from './languages'
export const supportedLanguages=siteLanguages
export type SiteLanguage=typeof supportedLanguages[number]
export function preferredLanguage(header:string|null,cookie?:string):SiteLanguage{
 if(supportedLanguages.includes(cookie as SiteLanguage))return cookie as SiteLanguage
 const candidates=(header??'').split(',').map((entry,order)=>{
  const[tag,...params]=entry.trim().split(';')
  const raw=params.find(p=>p.trim().startsWith('q='))?.trim().slice(2)
  return {language:tag.toLowerCase().split('-')[0],quality:raw===undefined?1:Number(raw),order}
 }).filter(x=>Number.isFinite(x.quality)&&x.quality>0&&x.quality<=1).sort((a,b)=>b.quality-a.quality||a.order-b.order)
 for(const item of candidates)if(supportedLanguages.includes(item.language as SiteLanguage))return item.language as SiteLanguage
 return 'es'
}
