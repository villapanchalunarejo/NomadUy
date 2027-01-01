import copy from '@/lib/move-questions.json'
import {localizeHref} from '@/lib/locale'
import styles from './MoveQuestions.module.css'

const topics = [
 ['budget','/vivir-en-uruguay/costo-de-vida-2027'],
 ['rent','/guias/encontrar-apartamento','https://bhu.com.uy/ahorro/garantia-de-alquiler','BHU'],
 ['residency','/vivir-en-uruguay/residencia-para-extranjeros','https://www.gub.uy/tramites/residencia-legal','Migración'],
 ['bank','/llegada','https://www.brou.com.uy/personas/agenda-no-residentes','BROU'],
 ['retire','/vivir-en-uruguay/jubilarse'],
 ['argentina','/comparar-paises'],
 ['portugal','/comparar-paises'],
 ['buy','/vivir-en-uruguay/comprar-vivienda'],
 ['cities','/vivir'],
 ['family','/vivir-en-uruguay/vivir-con-hijos'],
]

export default function MoveQuestions({locale,path}:{locale:string;path:string}) {
 const t=copy[locale as keyof typeof copy]
 if(!t) return null
 const all=path==='/guias'
 if(!all && !topics.some(([,url])=>url===path)) return null
 return <section id="plan-uruguay" className={styles.plan}>
 {all && <h2>{t.title}</h2>}
 {topics.map(([id,url,source,label],i)=>{
   if(!all && url!==path) return null
   const [q,a]=t.rows[i]
   return <details key={id} id={'plan-'+id} open={!all}>
    <summary>{q}</summary>
    <p>{a}</p>
    {all && <a data-topic-id={id} href={localizeHref(url,locale)}>{t.cta}{id==='buy'&&!['es','en','pt'].includes(locale)?' (EN)':''} →</a>}
    {source && <a data-topic-id={id} href={source}>{label} ↗</a>}
   </details>
 })}
 </section>
}
