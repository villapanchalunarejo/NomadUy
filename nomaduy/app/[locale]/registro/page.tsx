import type {Metadata} from 'next'
import AccountPage from '@/components/account/Page'
import {localeOf} from '@/lib/account/model'
import {accountCopy} from '@/lib/account/copy'
export const dynamic='force-dynamic'
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const t=accountCopy(localeOf((await params).locale));return {title:t('signup')+' · NomadUY',robots:{index:false,follow:false},referrer:'no-referrer'}
}
export default async function Page({params}:{params:Promise<{locale:string}>}){return <AccountPage locale={localeOf((await params).locale)} register/>}

