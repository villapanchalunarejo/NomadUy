import StayGuideContent,{StayGuideLinks,StayGuideSchema} from '@/components/stays/StayGuideContent'
import {stayGuide} from '@/lib/stay-guides'
import IntentStart from '@/components/IntentStart'
import HenleyReference from '@/components/HenleyReference'
import UruguayVideos,{UruguayVideosLink} from '@/components/UruguayVideos'
import ServiceDirectory from '@/components/sections/servicios/ServiceDirectory'
import InternationalPlaceFinder from './PlaceFinder'
import {allPlaces} from '@/lib/regional-places'
import {topicTheme} from '@/lib/topic-theme'
import SecretWorld from '@/components/sections/home/SecretWorld'
import MonthlyCosts from '@/components/MonthlyCosts'
import {mainNavigation,navigationLabel} from '@/lib/navigation'
import PreviewCard from '@/components/ui/PreviewCard'
import RelocationQuestions from './RelocationQuestions'
import CityCosts from '@/components/CityCosts'
import BusinessLinks from '@/components/partners/BusinessLinks'
import PartnersContent from '@/components/partners/PartnersContent'
import {partnersTitle,partnersIntro} from '@/lib/partners'
import AboutStory from '@/components/about/AboutStory'
import {aboutTitle} from '@/lib/about-nomad'
import SaveButton from '@/components/planner/Favorites'
import HomeInvitation from '@/components/account/HomeInvitation'
import TopicPhoto from '@/components/photos/TopicPhoto'
import EditorialFooter from '@/components/layout/EditorialFooter'
import EditorialHome from '@/components/sections/home/EditorialHome'
import NomadContact from '@/components/NomadContact'
import {notFound,permanentRedirect} from 'next/navigation'
import {setRequestLocale} from 'next-intl/server'
import {internationalAliases,internationalGuide,internationalPages,internationalPaths,type InternationalLocale} from '@/lib/international/catalog'
import {pageSeo,siteOrigin} from '@/lib/seo'
import Search from './Search'
import HeaderSearch from '@/components/layout/HeaderSearch'
import {localizeHref} from '@/lib/locale'
import {linkTarget} from '@/lib/link-target'
import {languageOptions} from '@/lib/languages'
import easternUI from '@/lib/international/eastern-ui.json'
export type InternationalProps={params:Promise<{path?:string[]}>}
const guidePath='/vivir-en-uruguay/desde-rusia-y-bielorrusia'
const ui={
 de:{language:'Sprache',menu:'Menü',mainMenu:'Hauptmenü',freeGuide:'Kostenloser Ratgeber · NomadUY',allTopics:'Alle Themen',sources:'Quellen und nächste Schritte',edition:'Diese redaktionelle Ausgabe fasst die wichtigsten Schritte auf Deutsch zusammen. Ausführliche Verzeichnisse, Formulare und interaktive Werkzeuge sind auch in der englischen Ausgabe verfügbar.',english:'Englische Ausgabe öffnen',nav:['Ankunft','Wohnen','Arbeit','Studium','Unternehmen','Entdecken','Gemeinschaft','Services','Hilfe'],russiaGuide:'Umzug aus Russland oder Belarus? Hier findest du die ersten Schritte.',reviewed:'Quellen am 18. Dezember 2026 geprüft. Anforderungen vor der Reise erneut bestätigen.',contents:'Auf dieser Seite'},
 zh:{language:'语言',menu:'菜单',mainMenu:'主菜单',freeGuide:'免费指南 · NomadUY',allTopics:'所有主题',sources:'资料来源与下一步',edition:'此中文版整理了主要步骤。英文版还提供更详细的目录、表单和互动工具。',english:'打开英文版',nav:['抵达','生活与住房','工作','学习','创业','探索','社区','服务','需要帮助'],russiaGuide:'从俄罗斯或白俄罗斯搬来？先了解这份指南。',reviewed:'资料核查日期：2026年12月18日。安排行程前请再次确认要求。',contents:'本页目录'},
 ...easternUI,
}
export function internationalStaticParams(){return internationalPages.map(p=>({path:p.path==='/'?[]:p.path.slice(1).split('/')}))}
export async function internationalMetadata({params}:InternationalProps,locale:InternationalLocale){
 const path='/'+((await params).path??[]).join('/'),p=internationalGuide(path)
 return p?pageSeo(path,locale,p.title[locale],p.intro[locale]):{}
}
export default async function Page({params,locale}:{params:InternationalProps['params'];locale:InternationalLocale}){
 setRequestLocale(locale)
 const path='/'+((await params).path??[]).join('/')
 if(internationalAliases[path])permanentRedirect('/'+locale+(internationalAliases[path]==='/'?'':internationalAliases[path]))
 const p=internationalGuide(path);if(!p)notFound()
 const journey=path.startsWith('/uruguay/')?stayGuide(path.split('/').pop()!):undefined
 const t=ui[locale],home='/'+locale,isCountryGuide=path===guidePath
 const places=path==='/vivir'?await allPlaces('en'):[]
 const englishPath=isCountryGuide?'/vivir-en-uruguay/residencia-para-extranjeros':path
 return <>
 <header className="intl-header"><details className="intl-menu"><summary aria-label={t.menu}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></summary><nav aria-label={t.mainMenu}>{mainNavigation.map(item=><a key={item.href} href={localizeHref(item.href,locale)}>{navigationLabel(item.key,locale)}</a>)}</nav></details><a className="intl-brand" href={home}>Nomad<span>UY</span></a><HeaderSearch locale={locale}/><nav className="intl-languages" aria-label={t.language}>{languageOptions.map(([l,label])=><a key={l} href={l==='es'?'/es'+(isCountryGuide?'/llegada':path==='/'?'':path):localizeHref(path,l)} lang={l} hrefLang={l} aria-current={l===locale?'page':undefined}>{label}</a>)}</nav></header>
 {path==='/'?<EditorialHome locale={locale}/>:<header className="page-header page-header-blue intl-hero"><div className="page-header-inner"><p>{t.freeGuide}</p><h1>{path==='/sobre-nomad'?aboutTitle(locale):path==='/partners'?partnersTitle(locale):p.title[locale]}</h1><p>{path==='/partners'?partnersIntro(locale):p.intro[locale]}</p>{!['/servicios','/llegada'].includes(path)&&<TopicPhoto topic={path} locale={locale} variant="header"/>}</div></header>}
 <main className="main-wrap arrival-wrap intl-main" data-topic-theme={topicTheme(path)}>
 {['/llegada','/vivir-en-uruguay/residencia-para-extranjeros'].includes(path)&&<p className="arrival-card"><a href={home+guidePath}>{t.russiaGuide}</a></p>}
 {path.startsWith('/uruguay/')&&!journey&&<IntentStart slug={path.split('/').pop()!} locale={locale}/>}
 {path!=='/'&&<a href={home}>{t.allTopics}</a>}
 {path==='/sobre-nomad'&&<AboutStory locale={locale}/>}
 {['/corporaciones','/partners'].includes(path)&&<BusinessLinks locale={locale} current={path==='/partners'?'partners':'corporaciones'}/>}
 {['/servicios','/corporaciones'].includes(path)&&<StayGuideLinks locale={locale} compact slugs={path==='/corporaciones'?['asignacion-internacional']:undefined}/>}
 {path==='/partners'&&<PartnersContent locale={locale}/>}
 {path==='/comparar-paises'&&<HenleyReference locale={locale}/>}
 {path==='/recursos'&&<UruguayVideos locale={locale}/>}
 {path==='/vivir'&&<UruguayVideosLink locale={locale}/>}
 {path==='/emprender'&&<UruguayVideosLink locale={locale} kind="investing"/>}
 {path==='/vivir'&&<InternationalPlaceFinder locale={locale} places={places}/> }
 {path==='/guias'&&<div className="service-cards-grid">{internationalPages.filter(g=>(g.path.startsWith('/uruguay/')||g.path.startsWith('/guias/')||g.path.startsWith('/vivir-en-uruguay/'))&&!internationalAliases[g.path]).map(g=><a className="arrival-card" key={g.path} href={localizeHref(g.path,locale)} data-topic-theme={topicTheme(g.path)} style={{background:'var(--topic-pastel)'}}><h2>{g.title[locale]}</h2><p>{g.intro[locale]}</p></a>)}</div>}
 {journey&&<><StayGuideSchema guide={journey} locale={locale}/><StayGuideContent guide={journey} locale={locale}/></>}
 {!journey&&path!=='/'&&path!=='/guias'&&path!=='/sobre-nomad'&&path!=='/partners'&&<>
 <SaveButton item={{href:home+path,title:p.title[locale],kind:t.freeGuide}}/>
 {isCountryGuide&&<><p className="intl-editorial"><time dateTime="2026-12-18">{t.reviewed}</time></p><nav className="intl-contents" aria-label={t.contents}><strong>{t.contents}</strong><ul>{p.sections.map((s,i)=>'id' in s&&<li key={i}><a href={'#'+s.id}>{s.heading[locale]}</a></li>)}</ul></nav></>}
 {path==='/servicios'?<ServiceDirectory locale={locale} groups={[{id:'services',title:p.title[locale],theme:'services',items:p.sections.map((s,i)=>({id:'service-'+i,search:s.heading[locale]+' '+s.body[locale],content:<PreviewCard id={'service-'+i}><summary><h2>{s.heading[locale]}</h2></summary><p>{s.body[locale]}</p></PreviewCard>}))}]}/>:!path.startsWith('/uruguay/')&&<article className="arrival-card moving-article">{p.sections.map((s,i)=><PreviewCard key={i} id={'id' in s?String(s.id):undefined}><summary><h2>{s.heading[locale]}</h2></summary><p>{s.body[locale]}</p>{'sourceHref' in s&&s.sourceLabel&&<p><a href={s.sourceHref} target="_blank" rel="noopener noreferrer">{s.sourceLabel[locale]}</a></p>}</PreviewCard>)}</article>}
 {p.links.length>0&&<section className="arrival-card"><h2>{t.sources}</h2><ul>{p.links.map(l=><li key={l.href}><a href={localizeHref(l.href,locale)+(path==='/vivir'&&l.href==='/vivir/lugares'?'#comparar-lugares':'')} {...linkTarget(l.href)}>{l.label[locale]}</a></li>)}</ul></section>}
 <NomadContact locale={locale} topic={p.title[locale]}/>
 </>}
 {path==='/vivir-en-uruguay/costo-de-vida-2027'&&<><MonthlyCosts locale={locale}/><CityCosts locale={locale}/></>}
 <p className="intl-editorial">{t.edition} <a href={englishPath==='/'?'/en':'/en'+englishPath} target="_blank" rel="noopener noreferrer">{t.english}</a></p>
 {path==='/'&&<RelocationQuestions locale={locale}/>}
 {path==='/'&&<HomeInvitation locale={locale}/>}
 {path==='/'&&<div id="intl-search"><Search locale={locale} items={internationalPages.filter(p=>internationalPaths.includes(p.path)&&p.path!=='/').map(p=>({path:p.path,title:p.title[locale],intro:p.intro[locale],keywords:p.sections.map(s=>s.heading[locale]+' '+s.body[locale]).join(' ')}))}/></div>}
 {path==='/'&&<SecretWorld locale={locale}/>}
 </main><EditorialFooter locale={locale}/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':path==='/'?'WebPage':'Article',headline:p.title[locale],description:p.intro[locale],inLanguage:locale,isAccessibleForFree:true,url:siteOrigin+home+(path==='/'?'':path),publisher:{'@type':'Organization',name:'NomadUY',url:siteOrigin,email:'info@nomad.com.uy'},author:{'@type':'Organization',name:'NomadUY'},...(isCountryGuide?{dateModified:'2026-12-18'}:{})}).replace(/</g,'\\u003c')}}/>
 </>
}
