import {isEditorialLanguage,siteLanguages} from '@/lib/languages'
import {localizeHref} from '@/lib/locale'

const copy=[
 ['Buscar en NomadUY','Guías, ciudades, servicios…','Buscar'],
 ['Search NomadUY','Guides, cities, services…','Search'],
 ['Buscar no NomadUY','Guias, cidades, serviços…','Buscar'],
 ['NomadUY durchsuchen','Ratgeber, Städte, Services…','Suchen'],
 ['搜索 NomadUY','指南、城市、服务…','搜索'],
 ['Поиск по NomadUY','Гиды, города, услуги…','Найти'],
 ['Пошук на NomadUY','Путівники, міста, послуги…','Знайти'],
 ['Претрага NomadUY','Водичи, градови, услуге…','Претражи'],
] as const

export default function HeaderSearch({locale}:{locale:string}){
 const index=siteLanguages.indexOf(locale as typeof siteLanguages[number]),t=copy[index<0?0:index]
 const action=isEditorialLanguage(locale)?localizeHref('/',locale)+'#intl-search':localizeHref('/mi-uruguay',locale)+'#buscador'
 return <form className="nav-search header-search" role="search" aria-label={t[0]} action={action} method="get">
  <input type="search" name="q" placeholder={t[1]} aria-label={t[0]} maxLength={250} required/>
  <button data-button-kind="secondary" type="submit" aria-label={t[2]}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><span>{t[2]}</span></button>
 </form>
}
