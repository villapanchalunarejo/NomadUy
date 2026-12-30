'use client'
import {trackNomadEvent} from '@/lib/analytics'
import {useEffect,useState,type ReactNode} from 'react'

type Group={id:string;title:string;theme:string;items:{id:string;search:string;content:ReactNode}[]}
const copy:Record<string,string[]>={
 es:['Encontrá el servicio que necesitás','Buscar un servicio','Todas las categorías','Limpiar filtros','No encontramos servicios con esos filtros.','servicios disponibles'],
 en:['Find the support you need','Search services','All categories','Clear filters','No services match these filters.','available services'],
 pt:['Encontre o serviço que precisa','Buscar um serviço','Todas as categorias','Limpar filtros','Nenhum serviço corresponde a esses filtros.','serviços disponíveis'],
 de:['Finde die passende Unterstützung','Services suchen','Alle Kategorien','Filter zurücksetzen','Keine passenden Services gefunden.','verfügbare Services'],
 zh:['寻找所需服务','搜索服务','所有类别','清除筛选','没有符合条件的服务。','项可用服务'],
 ru:['Найдите нужную помощь','Поиск услуг','Все категории','Сбросить фильтры','Услуги не найдены.','доступных услуг'],
 uk:['Знайдіть потрібну допомогу','Пошук послуг','Усі категорії','Скинути фільтри','Послуг не знайдено.','доступних послуг'],
 sr:['Пронађите потребну подршку','Претрага услуга','Све категорије','Поништи филтере','Нема одговарајућих услуга.','доступних услуга'],
fr:["Trouvez le soutien dont vous avez besoin","Services de recherche","Toutes les catégories","Effacer les filtres","Aucun service ne correspond à ces filtres.","services disponibles"]}
const normalize=(s:string)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase()
export default function ServiceDirectory({groups,locale}:{groups:Group[];locale:string}){
 const t=copy[locale]??copy.en
 const [query,setQuery]=useState(''),[category,setCategory]=useState('')
 const words=normalize(query).trim().split(/\s+/).filter(Boolean)
 const matches=groups.map(group=>({...group,items:group.items.filter(item=>(!category||category===group.id)&&words.every(word=>normalize(group.title+' '+item.search).includes(word)))}))
 const count=matches.reduce((n,g)=>n+g.items.length,0)
 useEffect(()=>{if(!query.trim()||count)return;const timer=setTimeout(()=>trackNomadEvent('nomad_search_empty',{search_area:'services',result_count:0}),1200);return()=>clearTimeout(timer)},[query,count])
 return <div className="service-directory">
  <section className="service-finder" aria-labelledby="service-finder-title">
   <h2 id="service-finder-title">{t[0]}</h2>
   <label htmlFor="service-query">{t[1]}</label>
   <input id="service-query" type="search" value={query} onChange={event=>setQuery(event.target.value)} aria-controls="service-results"/>
   <nav className="service-category-index" aria-label={t[2]}>
    <button type="button" aria-pressed={!category} onClick={()=>setCategory('')}>{t[2]}</button>
    {groups.map(group=><button type="button" key={group.id} data-topic-theme={group.theme} aria-pressed={category===group.id} onClick={()=>setCategory(category===group.id?'':group.id)}>{group.title}</button>)}
   </nav>
   <p role="status">{count} {t[5]}</p>
   {(query||category)&&<button type="button" onClick={()=>{setQuery('');setCategory('')}}>{t[3]}</button>}
  </section>
  <div id="service-results">{matches.map(group=><section className="service-group" key={group.id} id={group.id} data-topic-theme={group.theme} hidden={!group.items.length}>
   <h2>{group.title}</h2><div className="service-cards-grid">{group.items.map(item=><div key={item.id} className="service-result">{item.content}</div>)}</div>
  </section>)}{!count&&<p>{t[4]}</p>}</div>
 </div>
}
