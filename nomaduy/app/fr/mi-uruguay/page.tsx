import {frenchAccountLocaleEnabled} from '@/lib/languages'
import AccountPage from '@/components/account/Page'
import type {AccountSearch} from '@/lib/account/redirect'
export const dynamic='force-dynamic'
export const metadata={title:'Mon Uruguay · NomadUY',robots:{index:false,follow:false}}
export default async function Page({searchParams}:{searchParams:Promise<AccountSearch>}){return <AccountPage locale={frenchAccountLocaleEnabled?"fr":"en"} register={(await searchParams).registro==='1'}/> }
