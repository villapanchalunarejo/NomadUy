import {setRequestLocale} from 'next-intl/server'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import PagePhoto from '@/components/photos/PagePhoto'
import BusinessLinks from '@/components/partners/BusinessLinks'
import PartnersContent from '@/components/partners/PartnersContent'
import {partnersTitle,partnersIntro} from '@/lib/partners'
import {pageSeo,siteUrl} from '@/lib/seo'
type Props={params:Promise<{locale:string}>}
export async function generateMetadata({params}:Props){const {locale}=await params;return pageSeo('/partners',locale,partnersTitle(locale),partnersIntro(locale))}
export default async function Page({params}:Props){
 const {locale}=await params;setRequestLocale(locale)
 const schema={'@context':'https://schema.org','@type':'WebPage',name:partnersTitle(locale),description:partnersIntro(locale),inLanguage:locale,url:siteUrl('/partners',locale),publisher:{'@type':'Organization',name:'NomadUY',url:'https://www.nomad.com.uy/',email:'info@nomad.com.uy'}}
 return <><Nav/><header className="page-header page-header-blue"><div className="page-header-inner"><h1>{partnersTitle(locale)}</h1><p>{partnersIntro(locale)}</p><PagePhoto/></div></header><main className="main-wrap arrival-wrap partners-wrap"><BusinessLinks locale={locale} current="partners"/><PartnersContent locale={locale}/></main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/></>
}
