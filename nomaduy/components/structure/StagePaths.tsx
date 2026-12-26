import {structureText as t} from '@/lib/site-structure'
import {localizeHref} from '@/lib/locale'
export default function StagePaths({locale}:{locale:string}){
 return <section className="stage-paths" aria-labelledby="stage-title"><h2 id="stage-title">{t('stage',locale)}</h2><div className="structure-grid">
  {([['evaluating','/uruguay/mudarse','arrival'],['preparing','/llegada','arrival'],['already','/uruguay/expats-en-uruguay','community']] as const).map(([key,href,theme],i)=><a className="structure-card" data-topic-theme={theme} href={localizeHref(href,locale)} key={key}><small>0{i+1}</small><h3>{t(key,locale)}</h3></a>)}
 </div></section>
}
