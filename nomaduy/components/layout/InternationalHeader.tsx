import MenuContent from './MenuContent'
import HeaderSearch from './HeaderSearch'
import {structureText} from '@/lib/site-structure'
import {navigationLabel} from '@/lib/navigation'
import {localizeHref} from '@/lib/locale'
import {languageOptions} from '@/lib/languages'

export default function InternationalHeader({locale,path='/'}:{locale:string;path?:string}){
 return <header className="intl-header">
  <details className="intl-menu"><summary aria-label={structureText('menu',locale)}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><span>{structureText('menu',locale)}</span></summary><nav aria-label={structureText('menu',locale)}><MenuContent locale={locale} path={path}/></nav></details>
  <a className="intl-brand" href={localizeHref('/',locale)}>Nomad<span>UY</span></a>
  <HeaderSearch locale={locale}/>
  <a className="nav-member-link" href={localizeHref('/mi-uruguay',locale)}>{navigationLabel('mi_uruguay',locale)}</a>
  <nav className="intl-languages" aria-label="Language">{languageOptions.map(([l,label])=><a key={l} href={l==='es'?'/es'+(path==='/'?'':path):localizeHref(path,l)} lang={l} hrefLang={l} aria-current={l===locale?'page':undefined}>{label}</a>)}</nav>
 </header>
}
