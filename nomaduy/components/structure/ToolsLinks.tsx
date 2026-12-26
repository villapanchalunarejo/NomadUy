import {structureText as t} from '@/lib/site-structure'
import {localizeHref} from '@/lib/locale'
export default function ToolsLinks({locale}:{locale:string}){
 const foreign=!['es','en','pt'].includes(locale)
 return <section className="tools-links" aria-labelledby="tools-title"><h2 id="tools-title">{t('tools',locale)}</h2><div className="structure-grid">
  <a className="structure-card" data-topic-theme="living" href={localizeHref('/vivir',locale)+'#comparar-lugares'}><h3>{t('cities',locale)}</h3></a>
  <a className="structure-card" data-topic-theme="resources" href={localizeHref('/vivir-en-uruguay/costo-de-vida-2027',locale)}><h3>{t('budget',locale)}</h3></a>
  <a className="structure-card" data-topic-theme="arrival" href={localizeHref('/llegada',foreign?'en':locale)+'#plan'}><h3>{t('plan',locale)}</h3>{foreign&&<small>{t('EN',locale)}</small>}</a>
 </div></section>
}
