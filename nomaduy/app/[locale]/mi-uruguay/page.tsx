import AccountPage from '@/components/account/Page'
import {localeOf} from '@/lib/account/model'
import {redirect} from 'next/navigation'
import {localizeHref} from '@/lib/locale'
import {pageSeo} from '@/lib/seo'
import {structureText} from '@/lib/site-structure'
export const dynamic='force-dynamic'
type Props={params:Promise<{locale:string}>;searchParams:Promise<{q?:string|string[];favoritos?:string;registro?:string;buscar?:string;portalLocale?:string}>}
export async function generateMetadata({params}:Props){const {locale}=await params;return {...pageSeo('/mi-uruguay',locale,'Mi Uruguay',structureText('accountIntro',locale)),robots:{index:false,follow:false},referrer:'no-referrer' as const}}
export default async function MyUruguay({params,searchParams}:Props){
 const {locale}=await params,inputs=await searchParams
 if(inputs.q!==undefined||inputs.buscar==='1'||inputs.favoritos==='1'){
  const query=(Array.isArray(inputs.q)?inputs.q[0]:inputs.q??'').slice(0,250),p=new URLSearchParams()
  if(query)p.set('q',query)
  if(inputs.favoritos==='1')p.set('favoritos','1')
  redirect(localizeHref('/buscar',locale)+(p.size?'?'+p.toString():''))
 }
 return <AccountPage locale={localeOf(inputs.portalLocale||locale)} register={inputs.registro==='1'}/>
}
