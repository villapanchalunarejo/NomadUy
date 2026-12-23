import {siteOrigin,siteUrl} from '@/lib/seo'
import {stayGuides,stayResources,stayPath,stayLanguage,stayText,stayReviewed,type StayGuide} from '@/lib/stay-guides'
import {localizeHref} from '@/lib/locale'
import {linkTarget} from '@/lib/link-target'
import PreviewCard from '@/components/ui/PreviewCard'
import IntentStart from '@/components/IntentStart'
import NomadContact from '@/components/NomadContact'
export function StayGuideLinks({locale,compact=false,slugs}:{locale:string;compact?:boolean;slugs?:string[]}){
 const l=stayLanguage(locale)
 return <section className="stay-paths" aria-label={stayText('start',l)}><h2>{stayText('start',l)}</h2>{!compact&&<p>{stayText('intro',l)}</p>}<div className="stay-grid">{stayGuides.filter(g=>!slugs||slugs.includes(g.slug)).map(g=><a className="stay-path-card" data-topic-theme={g.theme} href={localizeHref(stayPath(g.slug),l)} key={g.slug}><h3>{g.title[l]}</h3>{!compact&&<p>{g.intro[l]}</p>}</a>)}</div></section>
}
export default function StayGuideContent({guide:g,locale}:{guide:StayGuide;locale:string}){
 const l=stayLanguage(locale)
 return <div className="stay-guide" data-topic-theme={g.theme}>
 {g.slug==='estadia-temporal'&&<IntentStart slug={g.slug} locale={l}/>}
 <p className="arrival-checked">{stayText('team',l)} · {stayText('checked',l)}: <time dateTime={stayReviewed}>{new Intl.DateTimeFormat(l==='zh'?'zh-CN':l,{dateStyle:'long',timeZone:'UTC'}).format(new Date(stayReviewed+'T12:00:00Z'))}</time></p>
 <nav className="stay-contents" aria-label={stayText('contents',l)}><ol>{g.sections.map((s,i)=><li key={i}><a href={'#paso-'+(i+1)}>{s.title[l]}</a></li>)}</ol></nav>
 <div className="stay-grid">{g.sections.map((s,i)=><PreviewCard key={i} id={'paso-'+(i+1)} className="stay-section" preview={s.body[l]} open={i===0}><summary><h2>{s.title[l]}</h2></summary><p>{s.body[l]}</p><ul className="stay-resources">{s.links.map(key=>{const r=stayResources[key as keyof typeof stayResources];return <li key={key}><a href={localizeHref(r.href,l)} {...linkTarget(r.href)}>{r.label[l]}</a></li>})}</ul></PreviewCard>)}</div>
 <section className="stay-account"><p>{stayText('free',l)}</p><a data-button-kind="primary" href={localizeHref('/mi-uruguay',l)+'?registro=1&recorrido='+g.slug}>{stayText('account',l)}</a></section>
 <NomadContact locale={l} topic={g.title[l]} service={g.service}/>
 <StayGuideLinks locale={l} compact/>
 </div>
}

export function StayGuideSchema({guide,locale}:{guide:StayGuide;locale:string}){const l=stayLanguage(locale);return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'WebPage',url:siteUrl(stayPath(guide.slug),l),name:guide.title[l],description:guide.intro[l],inLanguage:l,dateModified:stayReviewed,isAccessibleForFree:true,publisher:{'@id':siteOrigin+'/#organization'}}).replace(/</g,'\\u003c')}}/>}
