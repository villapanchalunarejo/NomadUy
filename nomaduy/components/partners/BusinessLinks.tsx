import {localizeHref} from '@/lib/locale'
import {siteLanguages} from '@/lib/languages'
const company=['Corporaciones','Companies','Empresas','Unternehmen','企业','Компаниям','Компаніям','Компаније',"Entreprises"]
const partners=['Partners','Partners','Parceiros','Partner','合作伙伴','Партнёрам','Партнерам','Партнери',"Partenaires"]
export default function BusinessLinks({locale,current}:{locale:string;current:'corporaciones'|'partners'}){
 const i=Math.max(0,siteLanguages.indexOf(locale as typeof siteLanguages[number]))
 return <nav className="business-links" aria-label={company[i]+' / '+partners[i]}>{(['corporaciones','partners'] as const).map((p,n)=><a key={p} data-button-kind={current===p?'primary':'secondary'} href={localizeHref('/'+p,locale)} aria-current={current===p?'page':undefined}>{n===0?company[i]:partners[i]}</a>)}</nav>
}
