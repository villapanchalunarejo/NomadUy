'use client'
import {useEffect,useState} from 'react'
import type {UsdQuote} from '@/lib/bcu'
export function useUsdQuote(){
 const [quote,setQuote]=useState<UsdQuote|null>(null),[status,setStatus]=useState<'loading'|'ready'|'error'>('loading'),[attempt,setAttempt]=useState(0)
 useEffect(()=>{
  const controller=new AbortController()
  fetch('/api/exchange-rate',{signal:controller.signal}).then(async response=>{
   if(!response.ok)throw new Error('Rate unavailable')
   const value=await response.json()
   if(!Number.isFinite(value.rate)||value.rate<=0||!/^\d{4}-\d{2}-\d{2}$/.test(value.date)||value.currency!=='USD')throw new Error('Invalid rate')
   if(!controller.signal.aborted){setQuote(value);setStatus('ready')}
  }).catch(()=>{if(!controller.signal.aborted)setStatus('error')})
  return()=>controller.abort()
 },[attempt])
 return {quote,status,retry:()=>{setStatus('loading');setAttempt(v=>v+1)}}
}
