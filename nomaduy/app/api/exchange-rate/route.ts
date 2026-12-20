import {unstable_cache} from 'next/cache'
import {fetchBcuQuote} from '@/lib/bcu'
export const dynamic='force-dynamic'
const getQuote=unstable_cache(()=>fetchBcuQuote(),['bcu-usd-billete-tcv'],{revalidate:1800})
export async function GET(){
 try{return Response.json(await getQuote(),{headers:{'Cache-Control':'public, max-age=300, s-maxage=1800, stale-while-revalidate=1800'}})}
 catch{return Response.json({error:'BCU quote unavailable'},{status:503,headers:{'Cache-Control':'no-store'}})}
}
