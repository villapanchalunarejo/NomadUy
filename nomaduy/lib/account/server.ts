import 'server-only'
import {createServerClient} from '@supabase/ssr'
import {cookies} from 'next/headers'
import {createHash} from 'node:crypto'
import {NextResponse} from 'next/server'
export const accountsEnabled=()=>process.env.NOMAD_ACCOUNTS_ENABLED==='true'&&Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
export async function accountClient(){
 const jar=await cookies()
 return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{
  cookieOptions:{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/'},
  cookies:{getAll:()=>jar.getAll(),setAll:values=>{for(const {name,value,options} of values)jar.set(name,value,{...options,httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/'})}},
 })
}
export const reply=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'private, no-store','Vary':'Cookie','Referrer-Policy':'no-referrer'}})
const attempts=new Map<string,{n:number;until:number}>()
export function allowAccountRequest(request:Request,action:string,email=''){
 const now=Date.now(),ip=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()??'unknown'
 for(const [key,value]of attempts)if(value.until<now)attempts.delete(key)
 if(attempts.size>10000)return false
 const limit=['signup','recover'].includes(action)?5:action==='login'?15:120
 const keys=[ip+'|'+action,ip+'|'+action+'|'+email.toLowerCase()]
 return keys.every(raw=>{
  const key=createHash('sha256').update(raw).digest('hex'),current=attempts.get(key)
  if(!current||current.until<now){attempts.set(key,{n:1,until:now+600000});return true}
  return ++current.n<=limit
 })
}
export function sameOrigin(request:Request){const origin=request.headers.get('origin');try{return Boolean(origin&&new URL(origin).origin===new URL(request.url).origin)}catch{return false}}
export async function bodyOf(request:Request):Promise<Record<string,unknown>|null>{
 if(Number(request.headers.get('content-length')??0)>48000)return null
 try{const raw=await request.text();if(Buffer.byteLength(raw)>48000)return null;const v=JSON.parse(raw);return v&&typeof v==='object'&&!Array.isArray(v)?v:null}catch{return null}
}
