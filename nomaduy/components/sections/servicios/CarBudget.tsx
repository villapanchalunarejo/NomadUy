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
]
const example = ['800','7','87.01','24000','30000','18000','0','0']
export default function CarBudget({i}:{i:number}) {
 const [values,set] = useState(example)
 const [km,rate,price,tax,insurance,maintenance,parking,extras] = values.map(v=>Math.max(0,Number(v)))
 const fuel = km*rate*price/100
 const month = fuel+(tax+insurance+maintenance)/12+parking+extras
 const money = (n:number)=>'UYU '+Math.round(n).toLocaleString(['es-UY','en-US','pt-BR'][i])
 return <div className="car-budget">
 <h3>{['¿Cuánto gastarías por mes?','What would you spend per month?','Quanto você gastaria por mês?'][i]}</h3>
 <p>{['Ejemplo en pesos uruguayos. La nafta es Súper 95 del 1/12/2026. Los demás valores son supuestos. Ingresá tus cotizaciones. Los campos vacíos cuentan como cero.','Example in Uruguayan pesos. Petrol uses the 1 Dec 2026 Super 95 price. Other amounts are illustrative. Enter your quotes. Empty fields count as zero.','Exemplo em pesos uruguaios. Gasolina Súper 95 de 01/12/2026. Os outros valores são ilustrativos. Informe seus orçamentos. Campos vazios valem zero.'][i]}</p>
 <div className="budget-fields">{fields.map((labels,j)=><label key={j}>{labels[i]}
 <input type="number" inputMode="decimal" min="0" step="any" value={values[j]} onChange={e=>set(values.map((v,k)=>k===j?e.target.value:v))}/>
 </label>)}</div>
 <output aria-live="polite">{values.some(v=>Number(v)<0||Number(v)>1e9)?['Revisá los importes','Check the amounts','Confira os valores'][i]:<>
 <b>{money(month)} / {['mes','month','mês'][i]}</b>
 <span>{money(month*12)} / {['año','year','ano'][i]}</span>
 <span>{['Nafta al mes','Monthly petrol','Gasolina por mês'][i]} · {money(fuel)}</span></>}</output>
 <button type="button" onClick={()=>set(example)}>{['Restablecer ejemplo','Reset example','Restaurar exemplo'][i]}</button>
 </div>
}
