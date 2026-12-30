import {parseStayContext,type StayContext} from './stay-context'
import {safeItem,type SavedItem} from '@/lib/planner'
import {siteLanguages,frenchAccountLocaleEnabled} from '@/lib/languages'
export const accountLocales=siteLanguages
export type AccountLocale=typeof accountLocales[number]
export type Profile=Partial<StayContext>&{first_name:string;last_name:string;phone:string;country:string;city:string;arrival_date:string;language:AccountLocale;interests:string[];newsletter:boolean}
export type MemberRecord={id:string;kind:'contact'|'housing'|'commerce'|'link'|'task'|'event'|'note';data:{title:string;url:string;notes:string;phone:string;email:string;city:string;price:string;date:string;done:boolean;journalType?:'place'|'activity'|'service';address?:string;instagram?:string;latitude?:number;longitude?:number}}
export type Interest={id:string;label:string}
export const recordKinds=['contact','housing','commerce','link','task','event','note'] as const
export function localeOf(value:unknown):AccountLocale{return value==='fr'&&!frenchAccountLocaleEnabled?'en':accountLocales.includes(value as AccountLocale)?value as AccountLocale:'es'}
const object=(v:unknown):Record<string,unknown>=>v&&typeof v==='object'&&!Array.isArray(v)?v as Record<string,unknown>:{}
export function text(value:unknown,max:number,required=false){if(typeof value!=='string'||value.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value))return required?null:'';const result=value.trim();return required&&!result?null:result}
export function validEmail(value:unknown):value is string{return typeof value==='string'&&value.length<=254&&!/[\r\n]/.test(value)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)}
export function validDate(value:unknown):value is string{return typeof value==='string'&&(!value||(/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value))}
export function profileInput(value:unknown):Profile|null{
 const v=object(value),first=text(v.first_name,80,true),last=text(v.last_name,100,true),stay=parseStayContext(v)
 if(!stay)return null
 if(!first||!last||!validDate(v.arrival_date??'')||!Array.isArray(v.interests)||v.interests.length>30||v.interests.some(x=>typeof x!=='string'||!/^[a-z0-9-]{1,60}$/.test(x)))return null
 return {...stay,first_name:first,last_name:last,phone:text(v.phone,40)??'',country:text(v.country,100)??'',city:text(v.city,100)??'',arrival_date:String(v.arrival_date??''),language:localeOf(v.language),interests:[...new Set(v.interests as string[])],newsletter:v.newsletter===true}
}
export function safePrivateURL(value:unknown){if(value==='')return '';if(typeof value!=='string'||value.length>2000||/[\\\u0000-\u0020]/.test(value))return null;try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password?u.href:null}catch{return null}}
export function recordInput(value:unknown):MemberRecord|null{
 const v=object(value),d=object(v.data),title=text(d.title,200,true),url=safePrivateURL(d.url??'')
 if(typeof v.id!=='string'||!/^[a-z0-9:_-]{1,80}$/i.test(v.id)||!recordKinds.includes(v.kind as MemberRecord['kind'])||!title||url===null||!validDate(d.date??'')||(d.email&&!validEmail(d.email)))return null
 if(d.journalType!==undefined&&(!['place','activity','service'].includes(String(d.journalType))||!d.date))return null
 if(d.latitude!==undefined&&(typeof d.latitude!=='number'||!Number.isFinite(d.latitude)||d.latitude < -90||d.latitude>90))return null
 if(d.longitude!==undefined&&(typeof d.longitude!=='number'||!Number.isFinite(d.longitude)||d.longitude < -180||d.longitude>180))return null
 const instagram=d.instagram===undefined?'':safePrivateURL(d.instagram)
 if(instagram===null)return null
 return {id:v.id,kind:v.kind as MemberRecord['kind'],data:{title,url,notes:text(d.notes,4000)??'',phone:text(d.phone,40)??'',email:text(d.email,254)??'',city:text(d.city,100)??'',price:text(d.price,80)??'',date:String(d.date??''),done:d.done===true,...(d.journalType?{journalType:d.journalType as 'place'|'activity'|'service',address:text(d.address,300)??'',instagram,...(typeof d.latitude==='number'?{latitude:d.latitude}:{}),...(typeof d.longitude==='number'?{longitude:d.longitude}:{})}:{})}}
}
export function favoriteInput(value:unknown):SavedItem|null{return safeItem(value)?{href:value.href,title:value.title,kind:value.kind}:null}
export const whatsappGroup='https://chat.whatsapp.com/GMFGWc9L10v0sBRYn9SwAE?mode=gi_t'
export const guidePDF=(locale:string)=>'/guides/guia-'+(['es','en','pt'].includes(locale)?locale:'en')+'.pdf'
