import 'server-only'
import {publicOffers} from './catalog'
export async function loadOffers(){
 const key=process.env.NOMAD_INTAKE_SYNC_KEY
 if(!key)throw Error('Catalogue unavailable')
 const response=await fetch('https://nomaduy-admin.bountifulleopard2.chatgpt.site/api/admin?op=member-catalog',{
  headers:{Authorization:'Bearer '+key},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)
 })
 if(!response.ok)throw Error('Catalogue unavailable')
 return publicOffers(await response.json()).sort((a,b)=>a.area.localeCompare(b.area,'es')||a.name.localeCompare(b.name,'es'))
}
