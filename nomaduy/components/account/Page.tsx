import LegacyLinks from './LegacyLinks'
import InternationalHeader from '@/components/layout/InternationalHeader'
import {structureText} from '@/lib/site-structure'
import {isEditorialLanguage} from '@/lib/languages'
import easternUI from '@/lib/international/eastern-ui.json'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import EditorialFooter from '@/components/layout/EditorialFooter'
import {setRequestLocale} from 'next-intl/server'
import Account from './Account'
import {memberInterests} from '@/lib/account/interests'
import {accountsEnabled} from '@/lib/account/server'
import {accountCopy} from '@/lib/account/copy'
import type {AccountLocale} from '@/lib/account/model'
export default async function AccountPage({locale,register=false}:{locale:AccountLocale;register?:boolean}){
 setRequestLocale(locale)
 const t=accountCopy(locale),international=isEditorialLanguage(locale)
 const interests=await memberInterests(locale)
 return <><LegacyLinks locale={locale}/>{international?<InternationalHeader locale={locale} path={register?'/registro':'/mi-uruguay'}/>:<Nav/>}
 <main className="account-page" lang={locale}><header className="account-heading"><p className="account-eyebrow">NOMADUY · {locale in easternUI?easternUI[locale as keyof typeof easternUI].community:locale==='es'?'COMUNIDAD':locale==='pt'?'COMUNIDADE':locale==='de'?'COMMUNITY':locale==='zh'?'社区':'COMMUNITY'}</p><h1>{t('title')}</h1><p>{structureText('accountIntro',locale)}</p></header><Account key={locale} locale={locale} enabled={accountsEnabled()} interests={interests} initialMode={register?'signup':'login'}/></main>
 {international?<EditorialFooter locale={locale}/>:<Footer/>}</>
}

