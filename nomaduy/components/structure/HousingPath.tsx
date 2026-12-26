import {structureText as t} from '@/lib/site-structure'
import {localizeHref} from '@/lib/locale'
import {serviceInquiryHref} from '@/lib/service-inquiry'
export default function HousingPath({locale}:{locale:string}){
 const steps=[['location',localizeHref('/vivir',locale)+'#comparar-lugares'],['temporary',localizeHref('/llegada',locale)+'#alojamiento'],['rental',localizeHref('/guias/encontrar-apartamento',locale)],['contract',localizeHref('/guias/encontrar-apartamento',locale)+'#garantias'],['housingHelp',serviceInquiryHref(locale,'vivienda',t('housingHelp',locale))]] as const
 return <section className="housing-path" id="vivienda" data-topic-theme="living" aria-labelledby="housing-title"><h2 id="housing-title">{t('housing',locale)}</h2><p>{t('housingIntro',locale)}</p><ol>{steps.map(([key,href],i)=><li key={key}><a href={href}><span className="housing-step-number">{i+1}</span><span>{t(key,locale)}{i===4&&<small>{t('paid',locale)}</small>}</span></a></li>)}</ol></section>
}
