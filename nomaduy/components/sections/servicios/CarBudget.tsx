'use client'
import { useState } from 'react'

const fields = [
 ['Km por mes','Km per month','Km por mês'],
 ['Consumo (L/100 km)','Consumption (L/100 km)','Consumo (L/100 km)'],
 ['Nafta (UYU/L)','Petrol (UYU/L)','Gasolina (UYU/L)'],
 ['Patente anual','Annual vehicle tax','Imposto anual'],
 ['Seguro anual con SOA','Annual insurance incl. SOA','Seguro anual com SOA'],
 ['Mantenimiento anual','Annual maintenance','Manutenção anual'],
 ['Garaje por mes','Monthly parking','Garagem por mês'],
 ['Peajes y extras por mes','Monthly tolls and extras','Pedágios e extras por mês'],
 ['Consumo de red (kWh/100 km)','Grid use (kWh/100 km)','Consumo da rede (kWh/100 km)'],
 ['Casa (UYU/kWh)','Home (UYU/kWh)','Casa (UYU/kWh)'],
 ['Sesiones públicas al mes','Public sessions per month','Recargas públicas por mês'],
]
const example = ['800','7','87.01','24000','30000','18000','0','0','16','2.98','4']
export default function CarBudget({i}:{i:number}) {
 const [values,set] = useState(example)
 const [mode,select] = useState(0)
 const [km,rate,price,tax,insurance,maintenance,parking,extras,kwh,home,sessions] = values.map(v=>Math.max(0,Number(v)))
 const energy = km*kwh/100
 const fuel = [km*rate*price/100,energy*home,energy*10.4+sessions*54.8,energy*11.8+sessions*132.9][mode]
 const visible = (j:number)=>j===0 || (j>=3 && j<=7) || (mode===0 ? j<3 : j===8 || (mode===1?j===9:j===10))
 const month = fuel+(tax+insurance+maintenance)/12+parking+extras
 const money = (n:number)=>'UYU '+Math.round(n).toLocaleString(['es-UY','en-US','pt-BR'][i])
 return <div className="car-budget">
 <h3>{['¿Cuánto gastarías por mes?','What would you spend per month?','Quanto você gastaria por mês?'][i]}</h3>
 <p>{['Ejemplo en pesos uruguayos. La nafta es Súper 95 del 1/12/2026. Para los eléctricos usamos tarifas UTE de 2026. El consumo y los gastos fijos son ejemplos. Ingresá tus cotizaciones. Los campos vacíos cuentan como cero.','Example in Uruguayan pesos. Petrol uses the 1 Dec 2026 Super 95 price. EV rates are from UTE for 2026. Consumption and fixed costs are examples. Enter your quotes. Empty fields count as zero.','Exemplo em pesos uruguaios. Gasolina Súper 95 de 01/12/2026. Tarifas elétricas da UTE de 2026. Consumo e custos fixos são exemplos. Informe seus orçamentos. Campos vazios valem zero.'][i]}</p>
 <div className="ev-options">{[['Nafta','Petrol','Gasolina'],['Eléctrico · casa','EV · home','Elétrico · casa'],['UTE · AC','UTE · AC','UTE · AC'],['UTE · DC','UTE · DC','UTE · DC']].map((label,n)=><button data-button-kind="secondary" key={n} type="button" aria-pressed={mode===n} onClick={()=>select(n)}>{label[i]}</button>)}</div>
 {mode!==0 && <p>{[
 'Cada opción supone que cargás todo en ese lugar. La tarifa de casa es el ejemplo nocturno de UTE. Para carga pública sumamos energía y cargo por sesión. Ajustá patente, seguro y mantenimiento para tu eléctrico.',
 'Each scenario assumes all charging at that location. Home uses the UTE overnight example. Public charging includes energy and session fees. Adjust tax, insurance and maintenance for your EV.',
 'Cada opção considera toda a recarga nesse local. A tarifa residencial usa o exemplo noturno da UTE. Na rede pública somamos energia e taxa por sessão. Ajuste imposto, seguro e manutenção.'
 ][i]}</p>}
 <div className="budget-fields">{fields.map((labels,j)=>visible(j)&&<label key={j}>{labels[i]}
 <input type="number" inputMode="decimal" min="0" step={j===10?1:"any"} value={values[j]} onChange={e=>set(values.map((v,k)=>k===j?e.target.value:v))}/>
 </label>)}</div>
 <output aria-live="polite">{values.some((v,j)=>visible(j)&&(Number(v)<0||Number(v)>1e9)) || (mode>1 && (!Number.isInteger(sessions)|| (energy>0 && !sessions)))?['Revisá los importes','Check the amounts','Confira os valores'][i]:<>
 <b>{money(month)} / {['mes','month','mês'][i]}</b>
 <span>{money(month*12)} / {['año','year','ano'][i]}</span>
 <span>{mode?['Carga al mes','Monthly charging','Recarga por mês'][i]:['Nafta al mes','Monthly petrol','Gasolina por mês'][i]} · {money(fuel)}</span></>}</output>
 <button data-button-kind="primary" type="button" onClick={()=>{select(0);set(example)}}>{['Restablecer ejemplo','Reset example','Restaurar exemplo'][i]}</button>
 </div>
}
