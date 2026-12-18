import {redirect} from 'next/navigation'
import {accountPath} from './copy'
import type {AccountLocale} from './model'
export type AccountSearch=Record<string,string|string[]|undefined>
export async function redirectAccount(locale:AccountLocale,register:boolean,searchParams?:Promise<AccountSearch>){
 const input=await searchParams??{},query=new URLSearchParams()
 for(const name of ['q','favoritos','password','authError','registro']){const v=input[name];if(typeof v==='string')query.set(name,v.slice(0,250))}
 if(register)query.set('registro','1')
 redirect(accountPath(locale)+(query.size?'?'+query.toString():''))
}
