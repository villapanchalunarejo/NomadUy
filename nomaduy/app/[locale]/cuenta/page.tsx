import {redirectAccount,type AccountSearch} from '@/lib/account/redirect'
import {localeOf} from '@/lib/account/model'
export const dynamic='force-dynamic'
export const metadata={robots:{index:false,follow:false}}
export default async function Page({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<AccountSearch>}){return redirectAccount(localeOf((await params).locale),false,searchParams)}
