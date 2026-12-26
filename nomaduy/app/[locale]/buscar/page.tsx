import PublicSearchPage,{type SearchParams} from '@/components/structure/PublicSearchPage'
import {structureText} from '@/lib/site-structure'
import {pageSeo} from '@/lib/seo'
type Props={params:Promise<{locale:string}>;searchParams:Promise<SearchParams>}
export async function generateMetadata({params}:Props){const {locale}=await params;return {...pageSeo('/buscar',locale,structureText('search',locale),structureText('searchIntro',locale)),robots:{index:false,follow:true}}}
export default async function Page({params,searchParams}:Props){return <PublicSearchPage locale={(await params).locale} inputs={await searchParams}/>}
