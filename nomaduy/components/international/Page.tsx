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
 const wa='https://wa.me/59897579380?text='+encodeURIComponent(t('Hallo, ich komme über NomadUY und wünsche Unterstützung zu: ','你好，我通过 NomadUY 找到你们，希望咨询：')+p.title[locale])
 return <>
 <header className="intl-header"><a className="intl-brand" href={home}>Nomad<span>UY</span></a><nav className="intl-languages" aria-label={t('Sprache','语言')}>{[['es','Español'],['en','English'],['pt','Português'],['de','Deutsch'],['zh','简体中文']].map(([l,label])=><a key={l} href={l==='es'?'/es'+(path==='/'?'':path):localizeHref(path,l)} lang={l} hrefLang={l} aria-current={l===locale?'page':undefined}>{label}</a>)}</nav><details className="intl-menu"><summary>{t('Menü','菜单')}</summary><nav aria-label={t('Hauptmenü','主菜单')}>{nav.map(([url,de,zh])=><a key={url} href={home+url}>{t(de,zh)}</a>)}</nav></details></header>
 <header className="page-header page-header-blue intl-hero"><div className="page-header-inner"><p>{t('Kostenloser Ratgeber · NomadUY','免费指南 · NomadUY')}</p><h1>{p.title[locale]}</h1><p>{p.intro[locale]}</p></div></header>
 <main className="main-wrap arrival-wrap intl-main">{path!=='/'&&<a href={home}>{t('Alle Themen','所有主题')}</a>}<article className="arrival-card moving-article">{p.sections.map((s,i)=><section key={i}><h2>{s.heading[locale]}</h2><p>{s.body[locale]}</p></section>)}</article>
 {p.links.length>0&&<section className="arrival-card"><h2>{t('Quellen und nächste Schritte','资料来源与下一步')}</h2><ul>{p.links.map(l=><li key={l.href}><a href={localizeHref(l.href,locale)} {...linkTarget(l.href)}>{l.label[locale]}</a></li>)}</ul></section>}
 <section className="arrival-card intl-contact"><h2>{t('Persönliche Unterstützung von NomadUY','NomadUY 个性化协助')}</h2><p>{t('Der Ratgeber ist kostenlos. Wenn du Begleitung bei deiner Ankunft oder deinem Umzug möchtest, schreib uns. Manche Leistungen sind kostenpflichtig; den Umfang vereinbaren wir vorab.','指南免费开放。如需抵达或搬迁过程中的协助，请联系我们。部分服务收费，服务范围及费用将提前确认。')}</p><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="mailto:info@nomad.com.uy">info@nomad.com.uy</a></section>
 <p className="intl-editorial">{t('Diese redaktionelle Ausgabe fasst die wichtigsten Schritte auf Deutsch zusammen. Ausführliche Verzeichnisse, Formulare und interaktive Werkzeuge sind auch in der englischen Ausgabe verfügbar.','此中文版整理了主要步骤。英文版还提供更详细的目录、表单和互动工具。')} <a href={path==='/'?'/en':'/en'+path} target="_blank" rel="noopener noreferrer">{t('Englische Ausgabe öffnen','打开英文版')}</a></p>
 {path==='/'&&<Search locale={locale} items={internationalPages.filter(p=>internationalPaths.includes(p.path)&&p.path!=='/').map(p=>({path:p.path,title:p.title[locale],intro:p.intro[locale]}))}/>}
 </main><footer className="intl-footer"><a href={home+'/sobre-nomad'}>{t('Über NomadUY','关于 NomadUY')}</a><span>{t('NomadUY-Team · kostenloser Ratgeber und Gemeinschaft','NomadUY 团队 · 免费指南与社区')}</span><a href="mailto:info@nomad.com.uy">info@nomad.com.uy</a></footer>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':path==='/'?'WebPage':'Article',headline:p.title[locale],description:p.intro[locale],inLanguage:locale,isAccessibleForFree:true,url:siteOrigin+home+(path==='/'?'':path),publisher:{'@type':'Organization',name:'NomadUY',url:siteOrigin,email:'info@nomad.com.uy'},author:{'@type':'Organization',name:'NomadUY'},dateModified:'2026-12-16'}).replace(/</g,'\\u003c')}}/>
 </>
}
