import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import EditorialFooter from '@/components/layout/EditorialFooter'
import {setRequestLocale} from 'next-intl/server'
import Account from './Account'
import {memberInterests} from '@/lib/account/interests'
import {accountsEnabled} from '@/lib/account/server'
import {accountCopy,accountPath} from '@/lib/account/copy'
import type {AccountLocale} from '@/lib/account/model'
export default async function AccountPage({locale,register=false}:{locale:AccountLocale;register?:boolean}){
 setRequestLocale(locale)
 const t=accountCopy(locale),international=locale==='de'||locale==='zh'
 const interests=await memberInterests(locale)
 return <>{international?<header className="intl-header"><a className="intl-brand" href={'/'+locale}>Nomad<span>UY</span></a><nav className="intl-languages" aria-label={t('language')}>{[['es','ES'],['en','EN'],['pt','PT'],['de','DE'],['zh','中文']].map(([lang,label])=><a key={lang} href={accountPath(lang as AccountLocale,register?'/registro':'/cuenta')} lang={lang} aria-current={lang===locale?'page':undefined}>{label}</a>)}</nav></header>:<Nav/>}
 <main className="account-page"><header className="account-heading"><p className="account-eyebrow">NOMADUY · {locale==='es'?'COMUNIDAD':locale==='pt'?'COMUNIDADE':locale==='de'?'COMMUNITY':locale==='zh'?'社区':'COMMUNITY'}</p><h1>{register?t('signup'):t('title')}</h1><p>{t('intro')}</p></header><Account key={locale} locale={locale} enabled={accountsEnabled()} interests={interests} initialMode={register?'signup':'login'}/></main>
 {international?<EditorialFooter locale={locale}/>:<Footer/>}</>
}

