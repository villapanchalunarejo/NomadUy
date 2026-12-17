'use client'
import { useState } from 'react'
const labels = [
  ['Alquiler', 'Rent', 'Aluguel'],
  ['Gastos comunes', 'Building fees', 'Condomínio'],
  ['Luz, agua e internet', 'Power, water and internet', 'Luz, água e internet'],
  ['Comida', 'Food', 'Alimentação'],
  ['Transporte', 'Transport', 'Transporte'],
  ['Salud', 'Healthcare', 'Saúde'],
  ['Educación y cuidados', 'Education and childcare', 'Educação e cuidados'],
  ['Otros gastos', 'Other expenses', 'Outras despesas'],
  ['Gastos únicos de llegada', 'One-time moving costs', 'Gastos iniciais'],
]
const initial = ['22510', '3500', '4500', '14000', '2288', '3000', '0', '3000', '0']
export default function MonthlyCosts({ i }: { i: number }) {
  const [values, set] = useState(initial)
  const money = (n: number) =>
    'UYU ' + n.toLocaleString(['es-UY', 'en-US', 'pt-BR'][i], { maximumFractionDigits: 2 })
  const monthly = values.slice(0, -1).reduce((a, v) => a + Number(v), 0)
  return (
    <section className="car-budget">
      <h2>{['Tu presupuesto mensual', 'Your monthly budget', 'Seu orçamento mensal'][i]}</h2>
      <p>
        {
          [
            'Ejemplo para una persona en pesos uruguayos. Solo el alquiler y el boleto tienen las referencias indicadas. Los demás importes son supuestos editables. No se proyectó inflación para 2027. Ingresá el gasto total de tu hogar. Los campos vacíos cuentan como cero.',
            'Example for one person in Uruguayan pesos. Only rent and the bus fare use the cited figures. Other amounts are illustrative. No 2027 inflation adjustment is assumed. Enter totals for your household. Blanks count as zero.',
            'Exemplo para uma pessoa em pesos uruguaios. Só o aluguel e a passagem usam as referências citadas. Os demais valores são ilustrativos. Sem projeção de inflação para 2027. Informe o total da família. Campos vazios valem zero.',
          ][i]
        }
      </p>
      <div className="budget-fields">
        {labels.map((label, n) => (
          <label key={n}>
            {label[i]}
            <input
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={values[n]}
              onChange={(e) => set(values.map((v, j) => (j === n ? e.target.value : v)))}
            />
          </label>
        ))}
      </div>
      <output aria-live="polite">
        {values.some((v) => Number(v) < 0 || Number(v) > 1e10) ? (
          ['Revisá los importes', 'Check amounts', 'Revise os valores'][i]
        ) : (
          <>
            <b>
              {money(monthly)} / {['mes', 'month', 'mês'][i]}
            </b>
            <span>
              {['Primer mes', 'First month', 'Primeiro mês'][i]} · {money(monthly + Number(values[8]))}
            </span>
          </>
        )}
      </output>
      <button data-button-kind="primary" type="button" onClick={() => set(initial)}>
        {['Restablecer ejemplo', 'Reset example', 'Restaurar exemplo'][i]}
      </button>
    </section>
  )
}
