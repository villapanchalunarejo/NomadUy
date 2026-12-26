import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import InternationalHeader from '@/components/layout/InternationalHeader'
import EditorialFooter from '@/components/layout/EditorialFooter'
import Planner from '@/components/planner/Planner'
import Search from '@/components/international/Search'
import {searchCatalog} from '@/lib/search-catalog'
import {internationalPages,internationalAliases,type InternationalLocale} from '@/lib/international/catalog'
import {structureText as t} from '@/lib/site-structure'
import {isEditorialLanguage} from '@/lib/languages'
import {setRequestLocale} from 'next-intl/server'

export type SearchParams={q?:string|string[];favoritos?:string}
export default async function PublicSearchPage({locale,inputs}:{locale:string;inputs:SearchParams}){
 setRequestLocale(locale)
 const international=isEditorialLanguage(locale),query=(Array.isArray(inputs.q)?inputs.q[0]:inputs.q??'').slice(0,250)
 const catalog=international?[]:await searchCatalog(locale)
 const lang=locale as InternationalLocale
 return <>{international?<InternationalHeader locale={locale} path="/buscar"/>:<Nav/>}
  <header className="page-header page-header-blue"><div className="page-header-inner"><h1>{t('search',locale)}</h1><p>{t('searchIntro',locale)}</p></div></header>
  <main className="main-wrap public-search-page" id="buscador" data-topic-theme="resources">{international?<Search locale={lang} initialQuery={query} items={internationalPages.filter(p=>p.path!=='/'&&!internationalAliases[p.path]).map(p=>({path:p.path,title:p.title[lang],intro:p.intro[lang],keywords:p.sections.map(s=>s.heading[lang]+' '+s.body[lang]).join(' ')}))}/>:<Planner key={query+String(inputs.favoritos)} catalog={catalog} initialQuery={query} initialSaved={inputs.favoritos==='1'}/>}</main>
  {international?<EditorialFooter locale={locale}/>:<Footer/>}
 </>
}
