'use client'
import {useState} from 'react'
import Image from 'next/image'
import {linkTarget} from '@/lib/link-target'
type Entry={title:string;summary?:string;href:string}
export type RegionPanel={key:string;title:string;intro:string;image:{src:string;alt:string;author:string;source:string;license:string;licenseUrl:string};destinations:Entry[];routes:Entry[];official:string}
export default function RegionBrowser({panels,labels}:{panels:RegionPanel[];labels:{choose:string;destinations:string;routes:string;official:string}}){
 const [selected,setSelected]=useState(panels[0]?.key ?? '')
 return <>
  <nav className="region-switcher" aria-label={labels.choose}>{panels.map(p=><button key={p.key} data-button-kind="secondary" type="button" aria-pressed={selected===p.key} aria-controls={'region-'+p.key} onClick={()=>setSelected(p.key)}>{p.title}</button>)}</nav>
  {panels.map(p=><section className="region-panel" id={'region-'+p.key} key={p.key} hidden={selected!==p.key} aria-label={p.title}>
   <div className="region-panel-content"><h3>{p.title}</h3><p className="region-panel-intro">{p.intro}</p>
    {p.destinations.length>0&&<section><h4>{labels.destinations}</h4><ul className="region-destinations">{p.destinations.map(d=><li key={d.href}><a href={d.href} {...linkTarget(d.href)}>{d.title}</a>{d.summary&&<p>{d.summary}</p>}</li>)}</ul></section>}
    {p.routes.length>0&&<section><h4>{labels.routes}</h4><ul className="region-routes">{p.routes.map(r=><li key={r.href}><a href={r.href} {...linkTarget(r.href)}>{r.title}</a></li>)}</ul></section>}
    <a className="region-official" href={p.official} {...linkTarget(p.official)}>{labels.official}</a>
   </div>
   <figure className="region-panel-photo"><Image src={p.image.src} alt={p.image.alt} width={1200} height={900} sizes="(max-width:760px) 90vw, 38vw"/><figcaption><strong>{p.image.alt}</strong><span><a href={p.image.source} target="_blank" rel="noopener noreferrer">{p.image.author}</a> · <a href={p.image.licenseUrl} target="_blank" rel="noopener noreferrer">{p.image.license}</a></span></figcaption></figure>
  </section>)}
 </>
}
