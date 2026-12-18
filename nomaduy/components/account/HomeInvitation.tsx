import easternUI from '@/lib/international/eastern-ui.json'
import {accountCopy,accountPath} from '@/lib/account/copy'
import {localeOf} from '@/lib/account/model'
import {accountsEnabled} from '@/lib/account/server'
export default function HomeInvitation({locale}:{locale:string}){
 const lang=localeOf(locale),t=accountCopy(lang),enabled=accountsEnabled()
 return <section className="account-home-invitation" aria-labelledby="member-invitation"><div><p className="account-eyebrow">MI URUGUAY</p><h2 id="member-invitation">{t('title')}</h2><p>{t('privateHelp')}</p>{!enabled&&<p>{lang in easternUI?easternUI[lang as keyof typeof easternUI].comingSoon:lang==='es'?'Próximamente: tu cuenta gratuita en NomadUY.':lang==='en'?'Coming soon: your free NomadUY account.':lang==='pt'?'Em breve: sua conta gratuita no NomadUY.':lang==='de'?'Demnächst: dein kostenloses NomadUY-Konto.':'即将推出：你的免费NomadUY账户。'}</p>}</div><div className="account-actions"><a data-button-kind="primary" href={accountPath(lang,'/registro')}>{enabled?t('signup'):lang in easternUI?easternUI[lang as keyof typeof easternUI].exploreSpace:lang==='es'?'Conocer mi espacio':lang==='en'?'Explore my space':lang==='pt'?'Conhecer meu espaço':lang==='de'?'Bereich entdecken':'了解我的空间'}</a><a data-button-kind="secondary" href={accountPath(lang)}>{t('title')}</a></div></section>
}

