import content from '@/lib/intent-start.json'
import {localizeHref} from '@/lib/locale'
import {linkTarget} from '@/lib/link-target'
export default function IntentStart({slug,locale}:{slug:string;locale:string}) {
 const item=content[slug as keyof typeof content]
 if(!item)return null
 const language=(locale in item.label?locale:'en') as keyof typeof item.label
 return <section className="intent-start" aria-labelledby="intent-start-title"><h2 id="intent-start-title">{item.label[language]}</h2><ol>{item.steps.map(step=><li key={step.href}><a href={localizeHref(step.href,locale)} {...linkTarget(step.href)}><h3>{step.title[language]}</h3></a><p>{step.body[language]}</p></li>)}</ol></section>
}
