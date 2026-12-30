import {structureText as t} from '@/lib/site-structure'
import {navigationLabel} from '@/lib/navigation'
import {localizeHref} from '@/lib/locale'
import {topicTheme} from '@/lib/topic-theme'
import RetirementCard from './RetirementCard'
export default function LivingTopics({locale}:{locale:string}){
 const health=['Salud','Healthcare','Saúde','Gesundheit','医疗','Здоровье','Здоров’я','Здравље',"Soins de santé"][['es','en','pt','de','zh','ru','uk','sr','fr'].indexOf(locale)]??'Salud'
 const links=[['/vivir/salud',health],['/vivir-en-uruguay/costo-de-vida-2027',t('budget',locale)],['/estudiar',navigationLabel('estudiar',locale)],['/trabajo',navigationLabel('trabajo',locale)],['/emprender',navigationLabel('emprender',locale)]]
 return <><RetirementCard locale={locale}/><nav className="living-topics" aria-label={t('everyday',locale)}><h2>{t('everyday',locale)}</h2><div>{links.map(([href,label])=><a data-topic-theme={topicTheme(href)} key={href} href={localizeHref(href,locale)}>{label}</a>)}</div></nav></>
}
