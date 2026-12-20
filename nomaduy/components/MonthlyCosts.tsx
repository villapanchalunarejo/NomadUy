'use client'
import {useState} from 'react'
import {currencyCopy} from '@/lib/currency-copy'
import CurrencySwitch from '@/components/sections/recursos/CurrencySwitch'
import {useUsdQuote} from '@/components/sections/recursos/useUsdQuote'
const initial=['22510','3500','4500','14000','2288','3000','0','3000','0']
export default function MonthlyCosts({i=0,locale}:{i?:number;locale?:string}){
 const lang=locale??['es','en','pt'][i],c=currencyCopy[lang as keyof typeof currencyCopy]??currencyCopy.en
 const [base,setBase]=useState(initial.map(Number)),[inputs,setInputs]=useState(initial),[currency,setCurrency]=useState<'UYU'|'USD'>('UYU')
 const fx=useUsdQuote()
 const monthly=base.slice(0,-1).reduce((a,v)=>a+v,0)
 const money=(uyu:number)=>currency+' '+(currency==='USD'&&fx.quote?uyu/fx.quote.rate:uyu).toLocaleString(lang,{minimumFractionDigits:currency==='USD'?2:0,maximumFractionDigits:2})
 function changeCurrency(next:'UYU'|'USD'){
  if(next==='USD'&&!fx.quote)return
  setCurrency(next)
  setInputs(base.map(value=>String(Number((next==='USD'?value/fx.quote!.rate:value).toFixed(2)))))
 }
 return <section className="car-budget"><h2>{c[6]}</h2><p>{c[7]}</p><CurrencySwitch locale={lang} currency={currency} onChange={changeCurrency} {...fx}/><div className="budget-fields">{c[12].map((label,n)=><label key={n}>{label} ({currency})<input type="number" min="0" step="any" inputMode="decimal" value={inputs[n]} onChange={event=>{const raw=event.target.value;setInputs(values=>values.map((v,j)=>j===n?raw:v));setBase(values=>values.map((v,j)=>j===n?Number(raw)*(currency==='USD'?fx.quote!.rate:1):v))}}/></label>)}</div><output aria-live="polite">{base.some(value=>!Number.isFinite(value)||value<0||value>1e10)?c[11]:<><b>{money(monthly)} / {c[8]}</b><span>{c[9]} · {money(monthly+base[base.length-1])}</span></>}</output><button data-button-kind="primary" type="button" onClick={()=>{setBase(initial.map(Number));setInputs(initial);setCurrency('UYU')}}>{c[10]}</button></section>
}
