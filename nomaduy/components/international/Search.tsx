'use client'
import {useState} from 'react'
type Item={path:string;title:string;intro:string}
export default function Search({locale,items}:{locale:'de'|'zh';items:Item[]}){
 const[query,setQuery]=useState('')
 const normalize=(s:string)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
 const terms=normalize(query).trim().split(/\s+/).filter(Boolean)
 const rows=items.filter(p=>terms.every(t=>normalize(p.title+' '+p.intro).includes(t)))
 return <section className="intl-search"><h2>{locale==='de'?'Uruguay-Ratgeber durchsuchen':'搜索乌拉圭指南'}</h2><label htmlFor="intl-query">{locale==='de'?'Thema suchen, z. B. Aufenthalt, Wohnung oder Kosten':'搜索主题，例如居留、租房或生活成本'}</label><input id="intl-query" type="search" value={query} onChange={e=>setQuery(e.target.value)} maxLength={150}/><p role="status">{locale==='de'?`${rows.length} Themen`:`${rows.length} 个主题`}</p><div className="intl-topic-grid">{rows.map(p=><a key={p.path} href={'/'+locale+(p.path==='/'?'':p.path)}><h3>{p.title}</h3><p>{p.intro}</p></a>)}</div></section>
}
