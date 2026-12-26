import PublicSearchPage,{type SearchParams} from '@/components/structure/PublicSearchPage'
import {structureText} from '@/lib/site-structure'
export const metadata={title:structureText('search','sr')+' — NomadUY',robots:{index:false,follow:true}}
export default async function Page({searchParams}:{searchParams:Promise<SearchParams>}){return <PublicSearchPage locale="sr" inputs={await searchParams}/>}
