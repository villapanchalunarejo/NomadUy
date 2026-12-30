import type {AccountLocale,Interest} from './model'
import {sanityClient,memberInterestsQuery} from '@/lib/sanity'
export const defaultInterests=[
 ['housing',['Vivienda','Housing','Moradia','Wohnen','住房',"Жилье","житло","Становање","Logement"]],
 ['paperwork',['Trámites y residencia','Paperwork and residency','Documentação e residência','Formalitäten und Aufenthalt','手续与居留',"Оформление документов и проживание","Оформлення документів та прописка","Папирологија и боравак","Formalités administratives et résidence"]],
 ['work',['Trabajo y coworking','Work and coworking','Trabalho e coworking','Arbeit und Coworking','工作与共享办公',"Работа и коворкинг","Робота та коворкінг","Посао и цоворкинг","Travail et coworking"]],
 ['business',['Emprender','Starting a business','Empreender','Unternehmertum','创业',"Начало бизнеса","Відкриття бізнесу","Покретање бизниса","Démarrer une entreprise"]],
 ['community',['Conocer gente','Meeting people','Conhecer pessoas','Neue Kontakte','结识朋友',"Встреча с людьми","Зустрічі з людьми","Упознавање људи","Rencontrer des gens"]],
 ['languages',['Idiomas','Languages','Idiomas','Sprachen','语言',"Языки","Мови","Језици","Langues"]],
 ['food',['Gastronomía y vinos','Food and wine','Gastronomia e vinhos','Essen und Wein','美食与葡萄酒',"Еда и вино","Їжа та вино","Храна и вино","Mets et vins"]],
 ['nature',['Naturaleza y senderismo','Nature and hiking','Natureza e trilhas','Natur und Wandern','自然与徒步',"Природа и походы","Природа і походи","Природа и планинарење","Nature et randonnée"]],
 ['beaches',['Playas y escapadas','Beaches and getaways','Praias e passeios','Strände und Ausflüge','海滩与短途旅行',"Пляжи и отдых","Пляжі та відпочинок","Плаже и излети","Plages et escapades"]],
 ['culture',['Cultura y espectáculos','Culture and shows','Cultura e espetáculos','Kultur und Veranstaltungen','文化与演出',"Культура и шоу","Культура та шоу","Култура и емисије","Culture et spectacles"]],
 ['sports',['Deportes','Sports','Esportes','Sport','运动',"Спорт","спорт","Спортс","Sport"]],
 ['family',['Vida en familia','Family life','Vida em família','Familienleben','家庭生活',"Семейная жизнь","Сімейне життя","Породични живот","La vie de famille"]],
] as const
export async function memberInterests(locale:AccountLocale):Promise<Interest[]>{
 try{
  const docs=await sanityClient.fetch<Array<{key:string;title:string;title_en?:string;title_pt?:string;title_de?:string;title_zh?:string;title_ru?:string;title_uk?:string;title_sr?:string;active?:boolean}>>(memberInterestsQuery,{}, {next:{revalidate:60}})
  if(docs.length)return docs.filter(d=>d.active!==false&&/^[a-z0-9-]{1,60}$/.test(d.key)).map(d=>({id:d.key,label:locale==='fr'?(defaultInterests.find(([key])=>key===d.key)?.[1][8]??d.title_en??d.title):locale==='es'?d.title:d[('title_'+locale) as 'title_en'|'title_pt'|'title_de'|'title_zh'|'title_ru'|'title_uk'|'title_sr']||d.title}))
 }catch{/* Defaults keep the public form usable during a CMS outage. */}
 const i=['es','en','pt','de','zh','ru','uk','sr','fr'].indexOf(locale)
 return defaultInterests.map(([id,labels])=>({id,label:labels[i]}))
}
