export const bcuSource='https://www.bcu.gub.uy/Estadisticas-e-Indicadores/Paginas/Cotizaciones.aspx'
export type UsdQuote={rate:number;date:string;source:string;currency:'USD';basis:'BCU DLS. USA BILLETE TCV'}
/** The BCU SOAP service publishes decimal TCV values in UYU per USD. */
export function parseBcuQuote(xml:string,end:string):UsdQuote {
 if(/<!DOCTYPE|<!ENTITY/i.test(xml)||xml.length>500000)throw new Error('Invalid BCU response')
 const rows=[...xml.matchAll(/<datoscotizaciones\.dato\b[^>]*>([\s\S]*?)<\/datoscotizaciones\.dato>/g)].flatMap(match=>{
  const field=(tag:string)=>match[1].match(new RegExp('<'+tag+'>([^<]+)</'+tag+'>'))?.[1]?.trim()
  const date=field('Fecha')??'',rate=Number(field('TCV'))
  return field('Moneda')==='2225'&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&date<=end&&Number.isFinite(rate)&&rate>0?[{date,rate}]:[]
 }).sort((a,b)=>b.date.localeCompare(a.date))
 if(!rows.length)throw new Error('No BCU quote')
 return {...rows[0],currency:'USD',basis:'BCU DLS. USA BILLETE TCV',source:bcuSource}
}
export async function fetchBcuQuote(now=new Date()):Promise<UsdQuote>{
 const end=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Montevideo',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)
 const start=new Date(now.getTime()-14*86400000).toISOString().slice(0,10)
 const body=`<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:cot="Cotiza"><soapenv:Body><cot:wsbcucotizaciones.Execute><cot:Entrada><cot:Moneda><cot:item>2225</cot:item></cot:Moneda><cot:FechaDesde>${start}</cot:FechaDesde><cot:FechaHasta>${end}</cot:FechaHasta><cot:Grupo>2</cot:Grupo></cot:Entrada></cot:wsbcucotizaciones.Execute></soapenv:Body></soapenv:Envelope>`
 const response=await fetch('https://cotizaciones.bcu.gub.uy/wscotizaciones/servlet/awsbcucotizaciones',{method:'POST',headers:{'Content-Type':'text/xml; charset=utf-8',SOAPAction:'Cotizaaction/AWSBCUCOTIZACIONES.Execute'},body,signal:AbortSignal.timeout(12000),next:{revalidate:1800}})
 if(!response.ok)throw new Error('BCU unavailable')
 return parseBcuQuote(await response.text(),end)
}
