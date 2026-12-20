'use client'
import {currencyCopy} from '@/lib/currency-copy'
import type {UsdQuote} from '@/lib/bcu'
export default function CurrencySwitch({locale,currency,onChange,quote,status,retry}:{locale:string;currency:'UYU'|'USD';onChange:(value:'UYU'|'USD')=>void;quote:UsdQuote|null;status:'loading'|'ready'|'error';retry:()=>void}){
 const c=currencyCopy[locale as keyof typeof currencyCopy]??currencyCopy.en
 return <div className="budget-currency"><div className="budget-currency-controls" role="group" aria-label={c[0]}><strong>{c[0]}</strong>{(['UYU','USD'] as const).map(value=><button data-button-kind="secondary" key={value} type="button" aria-pressed={currency===value} disabled={value!==currency&&!quote} onClick={()=>onChange(value)}>{value}</button>)}</div>
 <p role="status">{quote?<>1 USD = {quote.rate.toLocaleString(locale,{maximumFractionDigits:6})} UYU · <a href={quote.source} target="_blank" rel="noopener noreferrer">{c[4]}</a> · <time dateTime={quote.date}>{new Date(quote.date+'T12:00:00Z').toLocaleDateString(locale,{timeZone:'UTC'})}</time></>:status==='loading'?c[1]:c[2]}</p>{quote?<small>{c[5]}</small>:status==='error'&&<button data-button-kind="secondary" type="button" onClick={retry}>{c[3]}</button>}</div>
}
