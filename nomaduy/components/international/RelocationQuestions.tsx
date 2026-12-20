import copy from '@/lib/international/relocation-questions.json'
import {localizeHref} from '@/lib/locale'
import {linkTarget} from '@/lib/link-target'
const paths=['/vivir-en-uruguay/relocalizacion','/llegada','/vivir','/servicios']
export default function RelocationQuestions({locale}:{locale:string}){
 const c=copy[locale as keyof typeof copy]
 if(!c)return null
 return <section className="arrival-card relocation-questions"><h2>{c[0]}</h2>{paths.map((path,i)=>{
 const href=localizeHref(path,locale)
 return <section key={path}><h3>{c[1+i*2]}</h3><p>{c[2+i*2]}</p><a href={href} {...linkTarget(href)}>{c[9]}</a></section>
 })}</section>
}
