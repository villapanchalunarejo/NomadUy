import SecretWorld from '@/components/sections/home/SecretWorld'
import AudiencePaths from '@/components/AudiencePaths'
import HomeInvitation from '@/components/account/HomeInvitation'
import EditorialHome from '@/components/sections/home/EditorialHome'
import RelocationQuestions from '@/components/RelocationQuestions'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { setRequestLocale } from 'next-intl/server'
import { pageSeo } from '@/lib/seo'
import { organizationData, websiteData } from '@/lib/nomad-identity'
import { arrivalLocale } from '@/lib/arrival-links'
export default async function HomePage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params
 setRequestLocale(locale)
 const language=arrivalLocale(locale)
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[organizationData(language),websiteData(language)]}).replace(/</g,'\\u003c')}}/>
 <Nav/><main><EditorialHome locale={locale}/><AudiencePaths locale={locale}/><HomeInvitation locale={locale}/><RelocationQuestions locale={locale}/><SecretWorld locale={locale}/></main><Footer/></>
}
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params
 const title=locale==='en'?'Living and working in Uruguay':locale==='pt'?'Morar e trabalhar no Uruguai':'Vivir y trabajar en Uruguay'
 return pageSeo('/',locale,title,'NomadUY')
}
