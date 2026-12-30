'use client'
import StayPreferences from './StayPreferences'
import {languageOptions,frenchAccountLocaleEnabled} from '@/lib/languages'
import {accountCopy} from '@/lib/account/copy'
import type {AccountLocale,Interest,Profile} from '@/lib/account/model'
export default function ProfileFields({profile,onChange,interests,locale}:{profile:Profile;onChange:(profile:Profile)=>void;interests:Interest[];locale:AccountLocale}){
 const t=accountCopy(locale)
 return <><div className="account-fields">{(['first_name','last_name','phone','country','city','arrival_date'] as const).map(key=><label key={key}>{t(key)}<input name={key} type={key==='arrival_date'?'date':key==='phone'?'tel':'text'} autoComplete={{first_name:'given-name',last_name:'family-name',phone:'tel',country:'country-name',city:'address-level2',arrival_date:'off'}[key]} maxLength={key==='first_name'?80:key==='last_name'?100:key==='phone'?40:100} required={key==='first_name'||key==='last_name'} value={profile[key]} onChange={e=>onChange({...profile,[key]:e.target.value})}/></label>)}
 <label>{t('language')}<select name="language" value={profile.language} onChange={e=>onChange({...profile,language:e.target.value as AccountLocale})}>{languageOptions.filter(([value])=>value!=='fr'||frenchAccountLocaleEnabled).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label></div>
 <StayPreferences profile={profile} onChange={onChange} locale={locale}/>
 <fieldset className="account-interests"><legend>{t('interests')}</legend><p>{t('interestsHelp')}</p><div>{interests.map(item=><label key={item.id}><input type="checkbox" name="interests" value={item.id} checked={profile.interests.includes(item.id)} onChange={e=>onChange({...profile,interests:e.target.checked?[...profile.interests,item.id]:profile.interests.filter(id=>id!==item.id)})}/>{item.label}</label>)}</div></fieldset>
 <label className="account-check"><input type="checkbox" checked={profile.newsletter} onChange={e=>onChange({...profile,newsletter:e.target.checked})}/>{t('newsletter')}</label></>
}

