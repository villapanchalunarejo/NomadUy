export type Offer={id:string;name:string;unit:string;price:number|null}
export function publicOffers(value:unknown):Offer[]{
 if(!Array.isArray(value))throw Error('Invalid catalogue')
 const seen=new Set<string>()
 return value.map(row=>{
  const {id,name,unit,price,currency}=row
  if(typeof id!=='string'||!/^[\w-]{1,50}$/.test(id)||seen.has(id)||
     typeof name!=='string'||!name.trim()||name.length>100||
     typeof unit!=='string'||!unit.trim()||unit.length>35||
     /[\r\n]/.test(name+unit)||
     (price!=null&&(currency!=='USD'||!Number.isFinite(price)||price<0||price>1e9)))throw Error('Invalid offer')
  seen.add(id)
  return {id,name,unit,price:price??null}
 })
}
export async function loadOffers(){
 const response=await fetch('https://nomaduy-admin.bountifulleopard2.chatgpt.site/api/admin?op=catalog',{
  cache:'no-store',redirect:'error',signal:AbortSignal.timeout(5000)
 })
 if(!response.ok)throw Error('Catalogue unavailable')
 return publicOffers(await response.json())
}
export function offerLabel(item:Offer,quote:string){
 return item.name+' · '+(item.price===null?quote:'USD '+item.price)+' / '+item.unit
}
export function currentOffer(offers:Offer[],selection:unknown){
 if(!selection||typeof selection!=='object')return
 const shown=selection as Partial<Offer>
 return offers.find(o=>o.id===shown.id&&o.name===shown.name&&o.price===shown.price&&o.unit===shown.unit)
}
