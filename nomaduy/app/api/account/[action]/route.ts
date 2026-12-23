import {readStayContext,splitStayProfile} from '@/lib/account/stay-context'
import {loadOffers} from '@/lib/account/catalog-server'
import {currentOffer,offerLabel} from '@/lib/account/catalog'
import {createHash} from 'node:crypto'
import {accountClient,accountsEnabled,allowAccountRequest,bodyOf,reply,sameOrigin} from '@/lib/account/server'
import {favoriteInput,localeOf,profileInput,recordInput,text,validEmail,type Profile} from '@/lib/account/model'
import {memberInterests} from '@/lib/account/interests'
import {accountNotice} from '@/lib/account/notice'
export const dynamic='force-dynamic'
type Context={params:Promise<{action:string}>}
const table='nomad_member_records'
const profileFields='first_name,last_name,phone,country,city,arrival_date,language,interests,newsletter'
const favoriteId=(href:string)=>'favorite:'+createHash('sha256').update(href).digest('hex').slice(0,48)
const failure=(code:string,status:number)=>reply({error:code},status)
export async function GET(request:Request,{params}:Context){
 const {action}=await params
 const lang=localeOf(new URL(request.url).searchParams.get('locale'))
 if(action==='catalog'){
  try{
   if(!accountsEnabled())return failure('not_ready',503)
   const client=await accountClient(),{data:{user}}=await client.auth.getUser()
   if(!user)return failure('auth',401)
   return reply({offers:await loadOffers()})
  }catch{return failure('catalog',503)}
 }
 if(action==='config')return reply({ready:accountsEnabled(),interests:await memberInterests(lang)})
 if(action==='favorites'){
  if(!accountsEnabled())return reply({userId:null,favorites:[]})
  try{
   const client=await accountClient(),{data:{user}}=await client.auth.getUser()
   if(!user)return reply({userId:null,favorites:[]})
   const {data,error}=await client.from(table).select('data').eq('user_id',user.id).eq('kind','favorite').order('updated_at',{ascending:false}).limit(100)
   return error?failure('storage',503):reply({userId:user.id,favorites:(data??[]).map(row=>favoriteInput(row.data)).filter(Boolean)})
  }catch{return failure('unavailable',503)}
 }
 if(action!=='me')return failure('invalid',404)
 if(!accountsEnabled())return reply({ready:false,user:null,records:[],favorites:[],requests:[]})
 try{
  const client=await accountClient(),{data:{user}}=await client.auth.getUser()
  if(!user)return reply({ready:true,user:null,records:[],favorites:[],requests:[]})
  await client.from('nomad_profiles').upsert({id:user.id,first_name:String(user.user_metadata.first_name??'').slice(0,80),last_name:String(user.user_metadata.last_name??'').slice(0,100)},{onConflict:'id',ignoreDuplicates:true})
  const [profile,records,requests]=await Promise.all([
   client.from('nomad_profiles').select(profileFields).eq('id',user.id).single(),
   client.from(table).select('id,kind,data,updated_at').eq('user_id',user.id).order('updated_at',{ascending:false}).limit(500),
   client.from('nomad_service_requests').select('id,service,message,status,created_at').eq('user_id',user.id).order('created_at',{ascending:false}).limit(100),
  ])
  if(profile.error||records.error||requests.error)return failure('storage',503)
  const favorites=(records.data??[]).filter(r=>r.kind==='favorite').map(r=>favoriteInput(r.data)).filter(Boolean)
  return reply({ready:true,user:{id:user.id,email:user.email},profile:{...profile.data,...readStayContext(user.user_metadata),arrival_date:profile.data.arrival_date??''},favorites,records:(records.data??[]).filter(r=>r.kind!=='favorite').map(r=>recordInput(r)).filter(Boolean),requests:requests.data??[]})
 }catch{return failure('unavailable',503)}
}
export async function POST(request:Request,{params}:Context){
 const {action}=await params
 if(!sameOrigin(request))return failure('origin',403)
 const body=await bodyOf(request)
 if(!body)return failure('invalid',400)
 if(!allowAccountRequest(request,action,typeof body.email==='string'?body.email:''))return failure('rate',429)
 if(!accountsEnabled())return failure('not_ready',503)
 try{
  const client=await accountClient(),locale=localeOf(body.locale)
  const accountPath=(locale==='es'?'':'/'+locale)+'/mi-uruguay'
  const redirectTo='https://www.nomad.com.uy/api/account/callback?locale='+locale
  if(action==='signup'){
   const profile=profileInput(body.profile)
   if(!profile||!validEmail(body.email)||typeof body.password!=='string'||body.password.length<12||body.password.length>128||body.consent!==true)return failure('invalid',400)
   const options=await memberInterests(profile.language)
   if(profile.interests.some(id=>!options.some(i=>i.id===id)))return failure('invalid',400)
   const {data,error}=await client.auth.signUp({email:body.email.trim().toLowerCase(),password:body.password,options:{emailRedirectTo:redirectTo,data:profile}})
   if(error)return failure(error.status===429?'rate':'signup',error.status===429?429:400)
   const notificationSent=data.user?.identities?.length?await accountNotice(data.user.id,body.email,profile):undefined
   return reply({ok:true,confirmation:!data.session,next:accountPath,...(notificationSent===undefined?{}:{notificationSent})})
  }
  if(action==='login'){
   if(!validEmail(body.email)||typeof body.password!=='string'||body.password.length>128)return failure('invalid',400)
   const {error}=await client.auth.signInWithPassword({email:body.email.trim().toLowerCase(),password:body.password})
   return error?failure('login',401):reply({ok:true})
  }
  if(action==='recover'){
   if(!validEmail(body.email))return failure('invalid',400)
   const {error}=await client.auth.resetPasswordForEmail(body.email.trim(),{redirectTo:redirectTo+'&recovery=1'})
   if(error&&error.status===429)return failure('rate',429)
   if(error)return failure('unavailable',503)
   return reply({ok:true})
  }
  const {data:{user}}=await client.auth.getUser()
  if(!user)return failure('auth',401)
  if(typeof body.expectedUserId==='string'&&body.expectedUserId!==user.id)return failure('auth_changed',409)
  if(action==='logout'){await client.auth.signOut();return reply({ok:true})}
  if(action==='password'){
   if(typeof body.password!=='string'||body.password.length<12||body.password.length>128)return failure('invalid',400)
   const {error}=await client.auth.updateUser({password:body.password,...(typeof body.current_password==='string'&&body.current_password?{current_password:body.current_password}:{})})
   if(error)return failure('password',400)
   await client.auth.signOut({scope:'others'})
   return reply({ok:true})
  }
  if(action==='profile'){
   const profile=profileInput(body.profile)
   if(!profile)return failure('invalid',400)
   const {data:previous}=await client.from('nomad_profiles').select('interests').eq('id',user.id).single()
   const options=await memberInterests(profile.language),allowed=new Set([...options.map(i=>i.id),...(previous?.interests??[])])
   if(profile.interests.some(id=>!allowed.has(id)))return failure('invalid',400)
   const {stored,context}=splitStayProfile(profile)
   const {error}=await client.from('nomad_profiles').update({...stored,arrival_date:profile.arrival_date||null,updated_at:new Date().toISOString()}).eq('id',user.id)
   if(error)return failure('storage',503)
   // Older clients omit these optional fields: preserve any preferences saved on another device.
   if(!Object.keys(context).some(key=>Object.hasOwn(body.profile as object,key)))return reply({ok:true})
   // These are optional self-edited preferences, never access-control data.
   const {error:contextError}=await client.auth.updateUser({data:context})
   return contextError?failure('storage',503):reply({ok:true})
  }
  if(action==='favorite'){
   const items=body.items instanceof Array?body.items:[body.item]
   if(items.length>100||items.some(item=>!favoriteInput(item))||typeof body.save!=='boolean'||body.expectedUserId!==user.id)return failure('invalid',400)
   const rows=items.map(item=>({user_id:user.id,id:favoriteId(item.href),kind:'favorite',data:favoriteInput(item)}))
   const result=body.save?await client.from(table).upsert(rows,{onConflict:'user_id,id'}):await client.from(table).delete().eq('user_id',user.id).in('id',rows.map(row=>row.id))
   return result.error?failure('storage',503):reply({ok:true})
  }
  if(action==='record'){
   if(body.remove===true){
    if(typeof body.id!=='string'||!/^[a-z0-9:_-]{1,80}$/i.test(body.id)||body.id.startsWith('favorite:'))return failure('invalid',400)
    const {error}=await client.from(table).delete().eq('user_id',user.id).eq('id',body.id)
    return error?failure('storage',503):reply({ok:true})
   }
   const record=recordInput(body.record)
   if(!record)return failure('invalid',400)
   const {error}=await client.from(table).upsert({user_id:user.id,...record},{onConflict:'user_id,id'})
   return error?failure('storage',503):reply({ok:true})
  }
  if(action==='request'){
   const message=text(body.message,4000,true)
   let service=''
   if(body.offer!=null){
    const item=currentOffer(await loadOffers(),body.offer)
    if(!item)return failure('catalog_changed',409)
    service=offerLabel(item,'A cotizar')
   }else{
    const subject=text(body.service,165,true)
    if(subject)service='A cotizar · '+subject.replace(/[\r\n]+/g,' ')
   }
   if(!service||!message)return failure('invalid',400)
   const {data:profile,error:profileError}=await client.from('nomad_profiles').select(profileFields).eq('id',user.id).single()
   if(profileError||!profile||!user.email)return failure('storage',503)
   const {data,error}=await client.from('nomad_service_requests').insert({user_id:user.id,service,message}).select('id').single()
   if(error)return failure('storage',503)
   const notificationSent=await accountNotice(data.id,user.email,{...profile,...readStayContext(user.user_metadata),arrival_date:profile.arrival_date??''} as Profile,'Solicitud de servicio: '+service,'Request ID: '+data.id+'\n'+message)
   return reply({ok:true,id:data.id,notificationSent})
  }
  return failure('invalid',404)
 }catch{return failure('unavailable',503)}
}
