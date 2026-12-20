import PreviewCard from '@/components/ui/PreviewCard'
import {audienceContent} from '@/lib/audience-content'
import {cityCostCopy} from '@/lib/city-costs'
import copy from '@/lib/international/relocation-questions.json'
import {localizeHref} from '@/lib/locale'
import {linkTarget} from '@/lib/link-target'
const paths=['/vivir-en-uruguay/relocalizacion','/llegada','/vivir','/servicios']
export default function RelocationQuestions({locale}:{locale:string}){
 const c=copy[locale as keyof typeof copy]
 const a=audienceContent[locale as keyof typeof audienceContent]
 const cc=cityCostCopy[locale as keyof typeof cityCostCopy]
 const titles=a&&cc?[a[2][3],a[2][0],cc[6],cc[8]]:[]
 if(!c)return null
 return <section className="arrival-card relocation-questions"><h2>{c[0]}</h2>{paths.map((path,i)=>{
 const href=localizeHref(path,locale)
 return <PreviewCard key={path}><summary><h3>{titles[i]}</h3></summary><p>{c[2+i*2]}</p><a href={href} {...linkTarget(href)}>{c[9]}</a></PreviewCard>
 })}</section>
}
