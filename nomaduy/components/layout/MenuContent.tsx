import {mainNavigation,secondaryNavigation,livingNavigation,navigationLabel} from '@/lib/navigation'
import {structureText as text} from '@/lib/site-structure'
import {localizeHref} from '@/lib/locale'
import {topicTheme} from '@/lib/topic-theme'

export default function MenuContent({locale,path=''}:{locale:string;path?:string}){
 const current=path.replace(/^\/(es|en|pt|de|zh|ru|uk|sr|fr)(?=\/|$)/,'')||'/'
 const link=(href:string,label:string,primary=false)=><a className={primary?'menu-primary-link':'menu-secondary-link'} data-topic-theme={topicTheme(href)} href={localizeHref(href,locale)} aria-current={current===href?'page':undefined}>{label}</a>
 return <div className="menu-content">
  <div className="menu-personal">{link('/mi-uruguay',navigationLabel('mi_uruguay',locale))}</div>
  <p className="menu-group-label">{text('explore',locale)}</p>
  <div className="menu-primary-group">{mainNavigation.map(item=><div className="menu-topic" key={item.href}>
   {link(item.href,navigationLabel(item.key,locale),true)}
   {item.key==='vivir'&&<div className="menu-children">{livingNavigation.map(child=><span key={child.href}>{link(child.href,navigationLabel(child.key,locale))}</span>)}</div>}
  </div>)}</div>
  <div className="menu-secondary-group"><p className="menu-group-label">{text('more',locale)}</p>{secondaryNavigation.map(item=><span key={item.href}>{link(item.href,navigationLabel(item.key,locale))}</span>)}{link('/sobre-nomad#contacto',text('contact',locale))}</div>
 </div>
}
