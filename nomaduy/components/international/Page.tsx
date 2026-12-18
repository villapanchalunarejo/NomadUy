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
import {localizeHref} from '@/lib/locale'
import {linkTarget} from '@/lib/link-target'
export type InternationalProps={params:Promise<{path?:string[]}>}
const nav=[['/llegada','Ankunft','初到乌拉圭'],['/vivir','Wohnen','生活与住房'],['/trabajo','Arbeit','工作'],['/estudiar','Studium','学习'],['/emprender','Unternehmen','创业'],['/conocer-uruguay','Entdecken','探索'],['/comunidad','Gemeinschaft','社区'],['/servicios','Services','服务'],['/ayuda','Hilfe','需要帮助']]as const
export function internationalStaticParams(){return internationalPages.map(p=>({path:p.path==='/'?[]:p.path.slice(1).split('/')}))}
export async function internationalMetadata({params}:InternationalProps,locale:InternationalLocale){const path='/'+((await params).path??[]).join('/'),p=internationalGuide(path);return p?pageSeo(path,locale,p.title[locale],p.intro[locale]):{}}
export default async function Page({params,locale}:{params:InternationalProps['params'];locale:InternationalLocale}){
 setRequestLocale(locale)
 const path='/'+((await params).path??[]).join('/')
 if(internationalAliases[path])permanentRedirect('/'+locale+(internationalAliases[path]==='/'?'':internationalAliases[path]))
 const p=internationalGuide(path);if(!p)notFound()
 const t=(de:string,zh:string)=>locale==='de'?de:zh
 const home='/'+locale
 return <>
 <header className="intl-header"><a className="intl-brand" href={home}>Nomad<span>UY</span></a><nav className="intl-languages" aria-label={t('Sprache','语言')}>{[['es','Español'],['en','English'],['pt','Português'],['de','Deutsch'],['zh','简体中文']].map(([l,label])=><a key={l} href={l==='es'?'/es'+(path==='/'?'':path):localizeHref(path,l)} lang={l} hrefLang={l} aria-current={l===locale?'page':undefined}>{label}</a>)}</nav><details className="intl-menu"><summary>{t('Menü','菜单')}</summary><nav aria-label={t('Hauptmenü','主菜单')}>{nav.map(([url,de,zh])=><a key={url} href={home+url}>{t(de,zh)}</a>)}</nav></details></header>
 {path==='/'?<EditorialHome locale={locale}/>:<> <header className="page-header page-header-blue intl-hero"><div className="page-header-inner"><p>{t('Kostenloser Ratgeber · NomadUY','免费指南 · NomadUY')}</p><h1>{p.title[locale]}</h1><p>{p.intro[locale]}</p><TopicPhoto topic={path} locale={locale} variant="header"/></div></header></>}
 <main className="main-wrap arrival-wrap intl-main">{path!=='/'&&<a href={home}>{t('Alle Themen','所有主题')}</a>}{path!=='/'&&<><article className="arrival-card moving-article">{p.sections.map((s,i)=><section key={i} id={'id' in s ? String(s.id) : undefined}><h2>{s.heading[locale]}</h2><p>{s.body[locale]}</p></section>)}</article>
 {p.links.length>0&&<section className="arrival-card"><h2>{t('Quellen und nächste Schritte','资料来源与下一步')}</h2><ul>{p.links.map(l=><li key={l.href}><a href={localizeHref(l.href,locale)} {...linkTarget(l.href)}>{l.label[locale]}</a></li>)}</ul></section>}
 <NomadContact locale={locale} topic={p.title[locale]}/>
 </>}<p className="intl-editorial">{t('Diese redaktionelle Ausgabe fasst die wichtigsten Schritte auf Deutsch zusammen. Ausführliche Verzeichnisse, Formulare und interaktive Werkzeuge sind auch in der englischen Ausgabe verfügbar.','此中文版整理了主要步骤。英文版还提供更详细的目录、表单和互动工具。')} <a href={path==='/'?'/en':'/en'+path} target="_blank" rel="noopener noreferrer">{t('Englische Ausgabe öffnen','打开英文版')}</a></p>
 {path==='/'&&<HomeInvitation locale={locale}/>}
 {path==='/'&&<div id="intl-search"><Search locale={locale} items={internationalPages.filter(p=>internationalPaths.includes(p.path)&&p.path!=='/').map(p=>({path:p.path,title:p.title[locale],intro:p.intro[locale]}))}/></div>}
 </main><EditorialFooter locale={locale}/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':path==='/'?'WebPage':'Article',headline:p.title[locale],description:p.intro[locale],inLanguage:locale,isAccessibleForFree:true,url:siteOrigin+home+(path==='/'?'':path),publisher:{'@type':'Organization',name:'NomadUY',url:siteOrigin,email:'info@nomad.com.uy'},author:{'@type':'Organization',name:'NomadUY'},dateModified:'2026-12-16'}).replace(/</g,'\\u003c')}}/>
 </>
}
