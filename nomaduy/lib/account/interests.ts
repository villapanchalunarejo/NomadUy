import type {AccountLocale,Interest} from './model'
import {sanityClient,memberInterestsQuery} from '@/lib/sanity'
export const defaultInterests=[
 ['housing',['Vivienda','Housing','Moradia','Wohnen','住房']],
 ['paperwork',['Trámites y residencia','Paperwork and residency','Documentação e residência','Formalitäten und Aufenthalt','手续与居留']],
 ['work',['Trabajo y coworking','Work and coworking','Trabalho e coworking','Arbeit und Coworking','工作与共享办公']],
 ['business',['Emprender','Starting a business','Empreender','Unternehmertum','创业']],
 ['community',['Conocer gente','Meeting people','Conhecer pessoas','Neue Kontakte','结识朋友']],
 ['languages',['Idiomas','Languages','Idiomas','Sprachen','语言']],
 ['food',['Gastronomía y vinos','Food and wine','Gastronomia e vinhos','Essen und Wein','美食与葡萄酒']],
 ['nature',['Naturaleza y senderismo','Nature and hiking','Natureza e trilhas','Natur und Wandern','自然与徒步']],
 ['beaches',['Playas y escapadas','Beaches and getaways','Praias e passeios','Strände und Ausflüge','海滩与短途旅行']],
 ['culture',['Cultura y espectáculos','Culture and shows','Cultura e espetáculos','Kultur und Veranstaltungen','文化与演出']],
 ['sports',['Deportes','Sports','Esportes','Sport','运动']],
 ['family',['Vida en familia','Family life','Vida em família','Familienleben','家庭生活']],
] as const
export async function memberInterests(locale:AccountLocale):Promise<Interest[]>{
 try{
  const docs=await sanityClient.fetch<Array<{key:string;title:string;title_en?:string;title_pt?:string;title_de?:string;title_zh?:string;active?:boolean}>>(memberInterestsQuery,{}, {next:{revalidate:60}})
  if(docs.length)return docs.filter(d=>d.active!==false&&/^[a-z0-9-]{1,60}$/.test(d.key)).map(d=>({id:d.key,label:locale==='es'?d.title:d[('title_'+locale) as 'title_en'|'title_pt'|'title_de'|'title_zh']||d.title}))
 }catch{/* Defaults keep the public form usable during a CMS outage. */}
 const i=['es','en','pt','de','zh'].indexOf(locale)
 return defaultInterests.map(([id,labels])=>({id,label:labels[i]}))
}
