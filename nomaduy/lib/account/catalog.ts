export type Offer={id:string;name:string;area:string;unit:string;price:number|null}
export function publicOffers(value:unknown):Offer[]{
 if(!Array.isArray(value))throw Error('Invalid catalogue')
 const seen=new Set<string>()
 return value.map(row=>{
  const {id,name,area,unit,price,currency}=row
  if(typeof id!=='string'||!/^[\w-]{1,50}$/.test(id)||seen.has(id)||
     typeof name!=='string'||!name.trim()||name.length>250||
     typeof area!=='string'||!area.trim()||area.length>150||
     typeof unit!=='string'||!unit.trim()||unit.length>100||
     /[\r\n]/.test(name+area+unit)||
     (price!=null&&(currency!=='USD'||!Number.isFinite(price)||price<0||price>1e9)))throw Error('Invalid offer')
  seen.add(id)
  return {id,name,area,unit,price:price??null}
 })
}
export function offerLabel(item:Offer,quote:string){
 return item.area.toUpperCase()+': '+item.name+' · '+(item.price===null?quote:'USD '+item.price)+' / '+item.unit
}
export function currentOffer(offers:Offer[],selection:unknown){
 if(!selection||typeof selection!=='object')return
 const shown=selection as Partial<Offer>
 return offers.find(o=>o.id===shown.id&&o.name===shown.name&&o.price===shown.price&&o.unit===shown.unit)
}
