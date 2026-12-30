'use client'

import {Children, isValidElement, useEffect, useState, type ReactNode, type ComponentPropsWithoutRef} from 'react'
import {useLocale} from 'next-intl'

const labels:Record<string,[string,string,string]>={
 es:['Ver detalle','Cerrar detalle','Información, opciones y enlaces para este tema.'],
 en:['View details','Close details','Information, options and useful links for this topic.'],
 pt:['Ver detalhes','Fechar detalhes','Informações, opções e links úteis sobre este tema.'],
 de:['Details ansehen','Details schließen','Informationen, Möglichkeiten und hilfreiche Links zu diesem Thema.'],
 zh:['查看详情','收起详情','查看此主题的实用信息、选项和相关链接。'],
 ru:['Подробнее','Свернуть','Информация, варианты и полезные ссылки по этой теме.'],
 uk:['Докладніше','Згорнути','Інформація, варіанти та корисні посилання на цю тему.'],
 sr:['Погледајте детаље','Затворите детаље','Информације, могућности и корисни линкови о овој теми.'],
fr:["Afficher les détails","Fermer les détails","Informations, options et liens utiles sur ce sujet."]}

type NodeProps={children?:ReactNode;className?:string;value?:unknown}
function text(node:ReactNode):string {
 if(typeof node==='string'||typeof node==='number')return String(node)
 if(Array.isArray(node))return node.map(text).join(' ')
 if(!isValidElement<NodeProps>(node))return ''
 if(['button','input','select','textarea','svg','summary'].includes(String(node.type)))return ''
 if(node.props.className?.includes('service-card-toggle'))return ''
 return text(node.props.children)
}
function paragraph(nodes:ReactNode):string {
 for(const node of Children.toArray(nodes)){
  if(!isValidElement<NodeProps>(node))continue
  if(node.type==='p'&&!node.props.className?.includes('service-kind')){const value=text(node);if(value.trim())return value}
  if(node.type==='details'||node.type===PreviewCard)continue
  const found=paragraph(node.props.children)
  if(found)return found
 }
 return ''
}
function shorten(value:string){
 const clean=value.replace(/\s+/g,' ').trim()
 if(clean.length<=230)return clean
 const cut=clean.slice(0,230)
 return (cut.lastIndexOf(' ')>160?cut.slice(0,cut.lastIndexOf(' ')):cut)+'…'
}

/** A native disclosure keeps its content in the HTML and works with keyboard and without JS. */
export default function PreviewCard({children,className='',preview,...props}:ComponentPropsWithoutRef<'details'>&{preview?:string}){
 const locale=useLocale(),copy=labels[locale]??labels.en
 const nodes=Children.toArray(children)
 const summary=nodes.find(node=>isValidElement(node)&&node.type==='summary')
 const body=nodes.filter(node=>node!==summary)
 const title=isValidElement<NodeProps>(summary)?summary.props.children:undefined
 // RSC children may still be lazy during SSR. Derive an automatic excerpt only
 // after hydration so streamed server links cannot produce a different first render.
 const [derived,setDerived]=useState('')
 useEffect(()=>{if(!preview)setDerived(shorten(paragraph(body)||text(body)||copy[2]))},[children,preview,copy])
 const excerpt=shorten(preview||derived||copy[2])
 return <details {...props} className={`${className} preview-card`}>
  <summary>
   <span className="preview-card-title">{title}</span>
   <span className="preview-card-excerpt">{excerpt}</span>
   <span className="preview-card-action"><span className="preview-open-label">{copy[0]}</span><span className="preview-close-label">{copy[1]}</span></span>
  </summary>
  <div className="preview-card-body">{body}</div>
 </details>
}
