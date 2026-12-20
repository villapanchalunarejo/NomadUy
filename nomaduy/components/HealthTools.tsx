'use client'


import PreviewCard from '@/components/ui/PreviewCard'
import DataTable from '@/components/ui/DataTable'
import { useState } from 'react'
import { network, regions } from '@/lib/health-network'
import { compareURL, priceURL, guidePath } from '@/lib/settling'
import { localizeHref } from '@/lib/locale'
import './health-tools.css'

type Props = { locale: string }
const tr = (locale: string) => (es: string, en: string, pt: string) =>
  locale === 'en' ? en : locale === 'pt' ? pt : es
function money(value: number, locale: string) {
  return new Intl.NumberFormat(locale === 'es' ? 'es-UY' : locale === 'pt' ? 'pt-BR' : 'en-US', {
    maximumFractionDigits: 2,
  }).format(value)
}
export function HealthBudget({ locale }: Props) {
  const t = tr(locale)
  const [fields, set] = useState(['', '', '', '', '', ''])
  const labels = [
    t('Cuotas y adicionales del hogar', 'Household fees and top-ups', 'Mensalidades e adicionais da família'),
    t('Emergencia móvil', 'Mobile emergency service', 'Emergência móvel'),
    t('Consultas y estudios', 'Visits and tests', 'Consultas e exames'),
    t('Medicamentos', 'Medicines', 'Medicamentos'),
    t('Otros gastos de salud', 'Other healthcare costs', 'Outras despesas de saúde'),
    t('Personas cubiertas', 'People covered', 'Pessoas cobertas'),
  ]
  const values = fields.map((v) => Number(v.replace(',', '.')))
  const valid = fields.every((v, i) => !v || (i === 5 ? /^[1-9]\d?$/ : /^\d{1,8}([.,]\d{1,2})?$/).test(v))
  const total = values.slice(0, 5).reduce((a, b) => a + b, 0)
  return (
    <PreviewCard className="topic-fold care" id="gasto-salud">
      <summary>
        <h2>
          {t(
            'Calculá tu gasto mensual en salud',
            'Estimate monthly healthcare costs',
            'Calcule o gasto mensal com saúde',
          )}
        </h2>
      </summary>
      <p>
        {t(
          'Ingresá los totales mensuales del hogar en pesos uruguayos (UYU). Usá el costo final de tus planes. Si ya descontaste Fonasa de tu ingreso, no lo vuelvas a sumar. Los campos vacíos valen cero.',
          'Enter monthly household totals in Uruguayan pesos (UYU). Use final plan prices. Exclude Fonasa if already deducted from your income. Blank costs count as zero.',
          'Informe os totais mensais da família em pesos uruguaios (UYU). Use valores finais. Se o Fonasa já foi descontado do salário, não o some novamente. Custos em branco valem zero.',
        )}
      </p>
      <div className="care-fields">
        {labels.map((label, i) => (
          <label key={label}>
            {label}
            <input
              inputMode={i === 5 ? 'numeric' : 'decimal'}
              maxLength={i === 5 ? 2 : 11}
              value={fields[i]}
              placeholder={i === 5 ? '—' : '0'}
              onChange={(e) => set(fields.map((v, n) => (i === n ? e.target.value : v)))}
            />
          </label>
        ))}
      </div>
      <output aria-live="polite">
        {!valid ? (
          t(
            'Usá valores positivos sin separador de miles y una cantidad entera de personas.',
            'Use nonnegative numbers without thousands separators and a positive whole number of people.',
            'Use valores sem separador de milhar e um número inteiro positivo de pessoas.',
          )
        ) : fields.slice(0, 5).some(Boolean) ? (
          <>
            {t('Total mensual', 'Monthly total', 'Total mensal')} · UYU {money(total, locale)}{' '}
            {values[5] > 0 && (
              <small>
                {t('Por persona', 'Per person', 'Por pessoa')} · UYU {money(total / values[5], locale)}
              </small>
            )}
          </>
        ) : (
          t('Completá al menos un gasto.', 'Enter at least one cost.', 'Preencha pelo menos um gasto.')
        )}
      </output>
      <button data-button-kind="primary" type="button" onClick={() => set(fields.map(() => ''))}>
        {t('Limpiar', 'Clear', 'Limpar')}
      </button>
    </PreviewCard>
  )
}
export function HealthCompare({ locale }: Props) {
  const t = tr(locale)
  const [region, setRegion] = useState('')
  const [age, setAge] = useState('')
  const [family, setFamily] = useState('')
  const [work, setWork] = useState('')
  const [budget, setBudget] = useState('')
  const [language, setLanguage] = useState('')
  const [city, setCity] = useState('')
  const [done, show] = useState(false)
  const [sort, order] = useState<'name' | 'gp' | 'spec' | 'drug'>('name')
  const select = (name: string, current: string, set: (v: string) => void, choices: string[]) => (
    <label>
      {name}
      <select
        required
        value={current}
        onChange={(e) => {
          set(e.target.value)
          show(false)
        }}
      >
        <option value="">{t('Elegí', 'Choose', 'Selecione')}</option>
        {choices.map((x, i) => (
          <option key={x} value={i}>
            {x}
          </option>
        ))}
      </select>
    </label>
  )
  const results = network
    .filter((x) => !region || x.departments.includes(region))
    .sort((a, b) =>
      sort === 'name' ? a.name.localeCompare(b.name) : (a[sort] ?? Infinity) - (b[sort] ?? Infinity),
    )
  const labels = {
    name: t('Mutualista', 'Provider', 'Mutualista'),
    gp: t('Medicina general', 'GP visit', 'Clínico geral'),
    spec: t('Especialista', 'Specialist', 'Especialista'),
    drug: t('Ticket de medicamento', 'Medicine ticket', 'Medicamento'),
  }
  const languages = ['Español', 'English', 'Português']
  const route = [
    t(
      'Antes de viajar, confirmá asistencia, topes y reintegros de tu seguro de viaje. Si tu estadía se extiende, consultá Cuota ASSE y afiliaciones particulares.',
      'Check travel assistance, limits and reimbursement. For an extended stay ask about Cuota ASSE and direct enrollment.',
      'Confira assistência, limites e reembolsos do seguro viagem. Para estadias longas consulte Cuota ASSE e planos particulares.',
    ),
    t(
      'Pedí a RR. HH. y al BPS la fecha de alta y el prestador asignado antes de pagar otra cuota.',
      'Verify your start date and assigned provider with HR and BPS before paying another fee.',
      'Confirme com o RH e o BPS a data de início e o prestador antes de pagar outro plano.',
    ),
    t(
      'Consultá en BPS si tu actividad genera cobertura y desde cuándo. Pedí también una cotización particular.',
      'Ask BPS whether your activity qualifies and when coverage starts. Request a direct quote too.',
      'Verifique com o BPS se a atividade dá cobertura e a partir de quando. Peça também uma cotação particular.',
    ),
    t(
      'Confirmá si tu jubilación habilita Fonasa. Compará ASSE y cuotas particulares por edad.',
      'Check pension eligibility for Fonasa. Compare ASSE with age-specific private fees.',
      'Verifique se a aposentadoria dá acesso ao Fonasa. Compare ASSE com planos por idade.',
    ),
    t(
      'Consultá en ASSE la modalidad según residencia e ingresos y pedí presupuestos particulares para comparar.',
      'Ask ASSE about residency and income requirements and compare direct quotes.',
      'Consulte a ASSE sobre residência e renda e compare orçamentos particulares.',
    ),
  ]
  const known = results.filter((x) => x.gp !== null && x.drug !== null)
  const example = known.filter((x) => x.gp! + x.drug! <= Number(budget))
  const price = (n: number | null) => (n === null ? '—' : money(n, locale))
  return (
    <PreviewCard id="comparador" className="topic-fold care">
      <summary>
        <h2>
          {t(
            '¿Qué cobertura médica me conviene?',
            'Which health coverage fits my needs?',
            'Qual cobertura combina comigo?',
          )}
        </h2>
      </summary>
      <p>
        {t(
          'Filtrá las mutualistas por departamento. Para recibir una orientación completá el resto. Las respuestas quedan en esta página y se borran al recargar.',
          'Filter providers by department or complete the questions for guidance. Answers stay on this page and clear on reload.',
          'Filtre por departamento ou responda a todas as perguntas para receber orientação. Os dados ficam nesta página até recarregar.',
        )}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          show(true)
        }}
      >
        <div className="care-fields">
          <label>
            {t('Departamento', 'Department', 'Departamento')}
            <select
              required
              value={region}
              onChange={(e) => {
                setRegion(e.target.value)
                show(false)
              }}
            >
              <option value="">{t('Todo Uruguay', 'All Uruguay', 'Todo o Uruguai')}</option>
              {regions.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <label>
            {t('Ciudad o localidad', 'City or town', 'Cidade ou localidade')}
            <input
              required
              maxLength={70}
              pattern=".*\S.*"
              value={city}
              onChange={(e) => {
                setCity(e.target.value)
                show(false)
              }}
            />
          </label>
          {select(t('Edad', 'Age', 'Idade'), age, setAge, ['0–17', '18–64', '65+'])}
          {select(t('Hogar', 'Household', 'Família'), family, setFamily, [
            t('Una persona', 'One person', 'Uma pessoa'),
            t('Pareja', 'Couple', 'Casal'),
            t('Familia con hijos', 'Family with children', 'Família com filhos'),
          ])}
          {select(t('Situación', 'Status', 'Situação'), work, setWork, [
            t('Turista', 'Visitor', 'Turista'),
            t('Empleado', 'Employee', 'Empregado'),
            t('Independiente', 'Self-employed', 'Autônomo'),
            t('Jubilado', 'Retired', 'Aposentado'),
            t('Otra o sin empleo local', 'Other or no local job', 'Outra ou sem emprego local'),
          ])}
          <label>
            {t(
              'Presupuesto mensual del hogar (UYU)',
              'Monthly household budget (UYU)',
              'Orçamento mensal da família (UYU)',
            )}
            <input
              type="number"
              min="0"
              max="99999999"
              required
              value={budget}
              onChange={(e) => {
                setBudget(e.target.value)
                show(false)
              }}
            />
          </label>
          {select(
            t('Idioma de atención', 'Language of care', 'Idioma de atendimento'),
            language,
            setLanguage,
            languages,
          )}
        </div>
        <button data-button-kind="primary">{t('Ver mis opciones', 'See my options', 'Ver opções')}</button>
      </form>
      {done && (
        <div className="care-result" role="status">
          <h3>
            {city} · {region}
          </h3>
          <p>{route[+work]}</p>
          <p>
            {age === '0' || family === '2'
              ? t(
                  'Confirmá pediatría, vacunas y urgencias infantiles.',
                  'Check pediatrics, vaccinations and children’s emergency care.',
                  'Confira pediatria, vacinação e urgência infantil.',
                )
              : age === '2'
                ? t(
                    'Revisá atención domiciliaria y rehabilitación.',
                    'Check home care and rehabilitation.',
                    'Confira atendimento domiciliar e reabilitação.',
                  )
                : t(
                    'Verificá consultas fuera de horario y acceso a especialistas.',
                    'Check after-hours care and specialist access.',
                    'Confira atendimento fora de horário e especialistas.',
                  )}
            {family !== '0' &&
              t(
                ' Verificá la afiliación de cada integrante.',
                ' Check each family member’s enrollment.',
                ' Verifique a inscrição de cada pessoa.',
              )}
          </p>
          <p>
            {t('Pedí una cotización en', 'Request a quote in', 'Peça um orçamento em')} {languages[+language]}{' '}
            {t(
              'y confirmá que haya atención en ese idioma en',
              'and confirm care in that language in',
              'e confirme atendimento nesse idioma em',
            )}{' '}
            {city}. {t('Tu límite mensual', 'Your monthly limit', 'Seu limite mensal')} · UYU{' '}
            {money(+budget, locale)}.{' '}
            {t(
              'Restale la cuota y los adicionales antes de comparar tickets.',
              'Subtract fees and add-ons before comparing copays.',
              'Desconte mensalidade e adicionais antes de comparar coparticipações.',
            )}
          </p>
          {known.length > 0 && (
            <p>
              {t(
                'En un mes con una consulta general y un ticket de medicamento, los máximos de',
                'For a month with one GP visit and one medicine ticket, the maximum charges at',
                'Em um mês com uma consulta de clínico geral e um medicamento, os máximos de',
              )}{' '}
              {example.length} {t('de', 'out of', 'de')} {known.length}{' '}
              {t(
                'mutualistas con ambos datos entran en ese límite antes de sumar la cuota. Confirmá los precios finales.',
                'providers with both figures fit this limit before monthly fees. Check final prices.',
                'mutualistas com ambos os dados cabem no orçamento antes da mensalidade. Confirme os preços finais.',
              )}
            </p>
          )}
          <a href={localizeHref(guidePath + '#afiliacion', locale)}>
            {t('Consultar requisitos', 'Check requirements', 'Ver requisitos')}</a>
        </div>
      )}
      <h3>
        {region || 'Uruguay'} · {results.length} {t('mutualistas', 'providers', 'mutualistas')}
      </h3>
      <p>
        {t(
          'Máximos publicados por consulta no urgente y ticket general, en UYU. El guion indica un dato sin confirmar. Una sede en el departamento no garantiza atención en tu ciudad. Consultá también la red pública de ASSE y los seguros integrales.',
          'Published maximum nonurgent visit and medicine charges in UYU. A dash means unconfirmed. A department listing does not guarantee care in your town. Also check ASSE and private plans.',
          'Máximos publicados para consultas sem urgência e medicamentos em UYU. Traço indica valor não confirmado. Confirme atendimento na sua cidade e consulte também ASSE e planos privados.',
        )}
      </p>
      <label>
        {t('Ordenar por', 'Sort by', 'Ordenar por')}
        <select value={sort} onChange={(e) => order(e.target.value as typeof sort)}>
          {Object.entries(labels).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <DataTable className="care-table" label={Object.values(labels).join(" / ")}>
          <thead>
            <tr>
              {Object.values(labels).map((l) => (
                <th scope="col" key={l}>
                  {l}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.map((x) => (
              <tr key={x.name}>
                <th scope="row">{x.name}</th>
                <td>{price(x.gp)}</td>
                <td>{price(x.spec)}</td>
                <td>{price(x.drug)}</td>
              </tr>
            ))}
          </tbody>
        </DataTable>
      <p>
        <a href={compareURL} target="_blank" rel="noopener noreferrer">
          A Tu Servicio · MSP / DATA Uruguay</a>{' '}
        · 15/12/2026 ·{' '}
        <a href={priceURL} target="_blank" rel="noopener noreferrer">
          MSP</a>
      </p>
    </PreviewCard>
  )
}
