'use client'
import type {InternationalLocale} from '@/lib/international/catalog'
import easternUI from '@/lib/international/eastern-ui.json'
import {trackNomadEvent} from '@/lib/analytics'
import {useEffect,useState} from 'react'
type Item={path:string;title:string;intro:string;keywords?:string}
export default function Search({locale,items}:{locale:InternationalLocale;items:Item[]}){
 const ui=locale in easternUI?easternUI[locale as keyof typeof easternUI]:null
 const[query,setQuery]=useState('')
 useEffect(()=>{setQuery((new URLSearchParams(window.location.search).get('q')||'').slice(0,250))},[])
 const normalize=(s:string)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
 const terms=normalize(query).trim().split(/\s+/).filter(Boolean)
 const rows=items.filter(p=>terms.every(t=>normalize(p.title+' '+p.intro+' '+(p.keywords||'')).includes(t)))
 useEffect(()=>{if(!query.trim()||rows.length)return;const timer=setTimeout(()=>trackNomadEvent('nomad_search_empty',{search_area:'site',result_count:0}),1200);return()=>clearTimeout(timer)},[query,rows.length])
 return <section className="intl-search"><h2>{ui?ui.searchTitle:locale==='de'?'Uruguay-Ratgeber durchsuchen':'搜索乌拉圭指南'}</h2><label htmlFor="intl-query">{ui?ui.searchLabel:locale==='de'?'Thema suchen, z. B. Aufenthalt, Wohnung oder Kosten':'搜索主题，例如居留、租房或生活成本'}</label><input id="intl-query" type="search" value={query} onChange={e=>setQuery(e.target.value)} maxLength={250}/><p role="status">{ui?`${ui.topics} ${rows.length}`:locale==='de'?`${rows.length} Themen`:`${rows.length} 个主题`}</p><div className="intl-topic-grid">{rows.map(p=><a key={p.path} href={'/'+locale+(p.path==='/'?'':p.path)}><h3>{p.title}</h3><p>{p.intro}</p></a>)}</div></section>
}
