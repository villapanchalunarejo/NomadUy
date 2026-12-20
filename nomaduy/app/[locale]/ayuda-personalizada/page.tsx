import {permanentRedirect} from 'next/navigation'
import {localizeHref} from '@/lib/locale'
export default async function PersonalHelpRedirect({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const {locale}=await params
 const query=new URLSearchParams()
 for(const [key,value]of Object.entries(await searchParams)){
  if(Array.isArray(value))value.forEach(v=>query.append(key,v))
  else if(value!==undefined)query.set(key,value)
 }
 permanentRedirect(localizeHref('/servicios',locale)+(query.size?'?'+query:'')+'#consulta')
}
