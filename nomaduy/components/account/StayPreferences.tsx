'use client'
import {stayStages,stayDurations,stayReasons,stayContextLabel,suggestedStayGuides,type StayContext} from '@/lib/account/stay-context'
import type {Profile,AccountLocale} from '@/lib/account/model'
import {localizeHref} from '@/lib/locale'
export default function StayPreferences({profile,onChange,locale}:{profile:Profile;onChange:(p:Profile)=>void;locale:AccountLocale}){
 return <div className="account-fields">{([['stay_stage','stage',stayStages],['stay_duration','duration',stayDurations],['stay_reason','reason',stayReasons]] as const).map(([key,label,options])=><label key={key}>{stayContextLabel(label,locale)}<select name={key} value={profile[key]??''} onChange={e=>onChange({...profile,[key]:e.target.value})}>{options.map(value=><option key={value} value={value}>{stayContextLabel(value||'empty',locale)}</option>)}</select></label>)}</div>
}
export function StayRecommendations({profile,locale}:{profile:Partial<StayContext>;locale:AccountLocale}){
 return <aside className="account-stay-recommendations"><h3>{stayContextLabel('recommendations',locale)}</h3><div className="account-actions">{suggestedStayGuides(profile).map(slug=><a key={slug} data-button-kind="secondary" href={localizeHref('/uruguay/'+slug,locale)}>{stayContextLabel(slug as 'nomadas-digitales',locale)}</a>)}</div></aside>
}
