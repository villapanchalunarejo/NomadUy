import PublicSearchPage,{type SearchParams} from '@/components/structure/PublicSearchPage'
import {structureText} from '@/lib/site-structure'
export const metadata={title:structureText('search','ru')+' — NomadUY',robots:{index:false,follow:true}}
export default async function Page({searchParams}:{searchParams:Promise<SearchParams>}){return <PublicSearchPage locale="ru" inputs={await searchParams}/>}
