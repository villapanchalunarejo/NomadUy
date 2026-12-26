'use client'
import {useEffect} from 'react'
import {localizeHref} from '@/lib/locale'
/** Preserve bookmarked public tools and shared lists after separating the personal portal. */
export default function LegacyLinks({locale}:{locale:string}){
 useEffect(()=>{
  const hash=window.location.hash
  if(hash==='#plan')window.location.replace(localizeHref('/llegada',locale)+'#plan')
  else if(hash==='#buscador'||hash.startsWith('#lista='))window.location.replace(localizeHref('/buscar',locale)+hash)
 },[locale])
 return null
}
