import PublicSearchPage,{type SearchParams} from '@/components/structure/PublicSearchPage'
import {structureText} from '@/lib/site-structure'
export const metadata={title:structureText('search','zh')+' — NomadUY',robots:{index:false,follow:true}}
export default async function Page({searchParams}:{searchParams:Promise<SearchParams>}){return <PublicSearchPage locale="zh" inputs={await searchParams}/>}
