import {NextResponse} from 'next/server'
import type {EmailOtpType} from '@supabase/supabase-js'
import {accountClient,accountsEnabled} from '@/lib/account/server'
import {localeOf} from '@/lib/account/model'
export const dynamic='force-dynamic'
export async function GET(request:Request){
 const url=new URL(request.url),locale=localeOf(url.searchParams.get('locale'))
 const destination=new URL((locale==='es'?'':'/'+locale)+'/mi-uruguay','https://www.nomad.com.uy')
 const headers={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'}
 if(!accountsEnabled()){destination.searchParams.set('authError','1');return NextResponse.redirect(destination,{headers})}
 try{
  const client=await accountClient(),code=url.searchParams.get('code'),token=url.searchParams.get('token_hash'),type=url.searchParams.get('type')
  const result=code?await client.auth.exchangeCodeForSession(code):token&&type&&['signup','email','recovery','invite'].includes(type)?await client.auth.verifyOtp({token_hash:token,type:type as EmailOtpType}):{error:true}
  if(result.error)destination.searchParams.set('authError','1')
  else if(type==='recovery'||url.searchParams.get('recovery')==='1')destination.searchParams.set('password','1')
 }catch{destination.searchParams.set('authError','1')}
 return NextResponse.redirect(destination,{headers})
}
