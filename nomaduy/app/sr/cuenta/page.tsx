import {redirectAccount,type AccountSearch} from '@/lib/account/redirect'
export const dynamic='force-dynamic'
export const metadata={robots:{index:false,follow:false}}
export default function Page({searchParams}:{searchParams:Promise<AccountSearch>}){return redirectAccount('sr',false,searchParams)}
