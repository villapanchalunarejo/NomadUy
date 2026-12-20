'use client'


import PreviewCard from '@/components/ui/PreviewCard'
import DataTable from '@/components/ui/DataTable'
import { useState } from 'react'
import { rows } from './data'

type Key = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
type Country = (typeof rows)[number]
const flags = (code: string) => String.fromCodePoint(...Array.from(code, (c) => 127397 + c.charCodeAt(0)))
const sources = [
  [
    'PNUD · UNDP 2025',
    'https://hdr.undp.org/sites/default/files/2026_HDR/HDR26_Statistical_Annex_HDI_Table.pdf',
  ],
  ['World Bank · 2024', 'https://data.worldbank.org/indicator/PA.NUS.PRVT.PLI'],
  ['World Bank · 2024', 'https://data.worldbank.org/indicator/IT.NET.USER.ZS'],
  ['World Bank · 2024', 'https://data.worldbank.org/indicator/AG.LND.ARBL.HA.PC'],
  ['World Bank · 2024', 'https://data.worldbank.org/indicator/SP.POP.TOTL'],
  ['Our World in Data · 2024', 'https://ourworldindata.org/grapher/share-electricity-renewables'],
  ['PwC · PIT 2026', 'https://taxsummaries.pwc.com/quick-charts/personal-income-tax-pit-rates'],
  ['PwC · CIT 2026', 'https://taxsummaries.pwc.com/quick-charts/corporate-income-tax-cit-rates'],
  ['PwC · UAE 2026', 'https://taxsummaries.pwc.com/United-Arab-Emirates/Individual/Taxes-on-personal-income'],
]
export default function Compare({ i }: { i: number }) {
  const t = (...a: string[]) => a[i]
  const labels = [
    '',
    t('Precios · UY = 100', 'Prices · UY = 100', 'Preços · UY = 100'),
    t('Esperanza de vida · años', 'Life expectancy · years', 'Expectativa de vida · anos'),
    t('Escolaridad esperada · años', 'Expected schooling · years', 'Escolaridade esperada · anos'),
    t('Desarrollo humano · IDH', 'Human development · HDI', 'Desenvolvimento humano · IDH'),
    t('Uso de internet', 'Internet use', 'Uso da internet'),
    t('Tierra cultivable · ha/persona', 'Arable land · ha/person', 'Terra arável · ha/pessoa'),
    t('Electricidad renovable', 'Renewable electricity', 'Eletricidade renovável'),
    t('Habitantes · millones', 'Population · millions', 'População · milhões'),
    t('Renta personal¹', 'Personal income tax¹', 'Renda pessoal¹'),
    t('Renta empresarial¹', 'Corporate tax¹', 'Imposto empresarial¹'),
  ]
  const profiles: [string, Key[], string][] = [
    [
      t('Mudanza', 'Relocation', 'Mudança'),
      [1, 4, 5],
      t(
        'Empezá por el nivel de precios y el desarrollo humano. Confirmá los requisitos de residencia para tu pasaporte.',
        'Start with prices and human development. Check residence requirements for your passport.',
        'Comece por preços e desenvolvimento humano. Confira os requisitos de residência para seu passaporte.',
      ),
    ],
    [
      t('Retiro', 'Retirement', 'Aposentadoria'),
      [2, 1, 4],
      t(
        'Antes de elegir ciudad, cotizá cobertura médica para tu edad y revisá cómo se trata tu jubilación.',
        'Check healthcare costs for your age and how your pension would be taxed.',
        'Confira o custo do plano de saúde para sua idade e a tributação da aposentadoria.',
      ),
    ],
    [
      t('Nómades digitales', 'Digital nomads', 'Nômades digitais'),
      [5, 1, 9],
      t(
        'El uso de internet mide qué porcentaje de la población se conecta. Verificá la velocidad en tu dirección y el permiso para trabajar en remoto.',
        'Internet use measures the share of people online. Check broadband speed at the address and remote work permissions.',
        'O uso de internet mede a parcela da população conectada. Confira a velocidade no endereço e a permissão para trabalhar remotamente.',
      ),
    ],
    [
      t('Por si se pudre todo', 'Just in case it all goes south', 'Vai que dá ruim'),
      [7, 6, 8],
      t(
        '¿Huerta y paneles solares? Mirá la tierra cultivable por habitante y la proporción renovable de la generación eléctrica. Estos datos no predicen la seguridad ni el abastecimiento local.',
        'Thinking of a vegetable garden and solar panels? Compare arable land per person and the renewable share of electricity generation. Neither predicts safety or local supply.',
        'Horta e painéis solares? Compare terra arável por pessoa e a parcela renovável da geração elétrica. Esses dados não preveem segurança nem abastecimento local.',
      ),
    ],
    [
      t('Pagar menos impuestos', 'Lower taxes', 'Pagar menos impostos'),
      [9, 10, 1],
      t(
        'Compará tasas de referencia. Revisá residencia fiscal, origen de tus ingresos y convenios con un asesor antes de decidir.',
        'Compare headline rates. Check tax residency, income sources and treaties with an adviser.',
        'Compare alíquotas de referência. Revise residência fiscal, origem da renda e tratados com um especialista.',
      ),
    ],
    [
      t('Familia e hijos', 'Family and children', 'Família e filhos'),
      [3, 2, 1],
      t(
        'Los años esperados de estudio no miden la calidad de un colegio. Compará también idioma, cupos y trayecto desde casa.',
        'Expected years of schooling do not measure school quality. Compare languages, places and the commute.',
        'Anos esperados de estudo não medem a qualidade da escola. Confira idiomas, vagas e deslocamento.',
      ),
    ],
    [
      t('Abrir una empresa', 'Starting a business', 'Abrir uma empresa'),
      [10, 8, 5],
      t(
        'Para estimar el mercado y los costos, investigá también clientes de tu sector, contratación y costos de apertura.',
        'Also check local demand, hiring rules and setup costs for your industry.',
        'Pesquise também demanda local, regras de contratação e custos de abertura no seu setor.',
      ),
    ],
  ]
  const [profile, setProfile] = useState(0)
  const [chosen, setChosen] = useState('ES')
  const [sort, setSort] = useState<Key>(1)
  const [asc, setAsc] = useState(true)
  const [, keys, tip] = profiles[profile]
  const language = ['es-UY', 'en-US', 'pt-BR'][i]
  const names = new Intl.DisplayNames([language], { type: 'region' })
  const name = (r: Country) => names.of(r[0]) || r[0]
  const other = rows.find((r) => r[0] === chosen)!
  const uy = rows[0]
  const show = (r: Country, k: Key) =>
    r[k] === null
      ? '—'
      : r[k].toLocaleString(language, { maximumFractionDigits: 3 }) + ([5, 7, 9, 10].includes(k) ? '%' : '')
  const sorted = rows.slice(1).sort((a, b) => {
    const x = a[sort],
      y = b[sort]
    return x === null ? 1 : y === null ? -1 : (x - y) * (asc ? 1 : -1)
  })
  const fiscal = keys.some((k) => k >= 9)
  return (
    <>
      <section>
        <h2>{t('¿Qué te importa más?', 'What matters most?', 'O que é mais importante?')}</h2>
        <div className="country-profiles">
          {profiles.map(([title, cols], n) => (
            <button data-button-kind="secondary"
              type="button"
              key={title}
              aria-pressed={profile === n}
              onClick={() => {
                setProfile(n)
                setSort(cols[0])
                setAsc([1, 9, 10].includes(cols[0]))
              }}
            >
              {title}
            </button>
          ))}
        </div>
        <p className="country-tip" aria-live="polite">
          {tip}
        </p>
      </section>
      <section className="country-pair">
        <h2>
          <span>🇺🇾 Uruguay</span> <small>vs.</small>{' '}
          <label>
            <span className="camila-sr-only">{t('Comparar con', 'Compare with', 'Comparar com')}</span>
            <select value={chosen} onChange={(e) => setChosen(e.target.value)}>
              {rows.slice(1).map((r) => (
                <option key={r[0]} value={r[0]}>
                  {flags(r[0])} {name(r)}
                </option>
              ))}
            </select>
          </label>
        </h2>
        <div className="country-stats" aria-live="polite">
          {keys.map((k) => (
            <div key={k}>
              <h3>{labels[k]}</h3>
              {[uy, other].map((r) => (
                <div key={r[0]}>
                  <span>{name(r)}</span>
                  <b>{show(r, k)}</b>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      <div className="country-notes">
        {keys.includes(1) && (
          <p>
            {t(
              'Precios de consumo de los hogares en 2024. Un índice de 80 significa un nivel de precios 20 % menor que en Uruguay. Los alquileres y tu presupuesto pueden variar por ciudad.',
              'Household prices in 2024. An index of 80 means prices were 20% lower than in Uruguay. Rent and personal budgets vary by city.',
              'Preços de consumo das famílias em 2024. Um índice de 80 significa preços 20% abaixo do Uruguai. Aluguel e orçamento variam por cidade.',
            )}
          </p>
        )}
        {fiscal && (
          <p>
            {t(
              '¹ Tasas generales de referencia de 2026. En personas se muestra el tramo superior para residentes. España usa la retención máxima de referencia y varía por comunidad. Portugal puede sumar recargos. En Chile se muestra el régimen empresarial general. En Emiratos, 0 % refiere a salarios. No estima tu carga efectiva ni incluye todos los aportes o regímenes especiales.',
              '¹ 2026 headline rates. Personal figures refer to the top resident bracket. Spain shows the top withholding benchmark and varies by region. Portugal may apply surtaxes. Chile shows its general corporate regime. UAE 0% refers to wages. These figures do not estimate your effective liability or capture all contributions and special regimes.',
              '¹ Alíquotas de referência de 2026. Para pessoas físicas, faixa superior de residentes. Na Espanha usamos a retenção máxima de referência, com variação regional. Portugal pode aplicar adicionais. Para o Chile usamos o regime empresarial geral. Nos Emirados, 0% refere-se a salários. Não estima sua carga efetiva nem inclui todas as contribuições e regimes especiais.',
            )}
          </p>
        )}
      </div>
      <section>
        <h2>{t('Los 16 destinos', 'All 16 destinations', 'Os 16 destinos')}</h2>
        <p>
          {t(
            'Tocá una columna para ordenar y un país para compararlo arriba. Uruguay queda fijo.',
            'Select a column to sort and a country to compare above. Uruguay stays pinned.',
            'Toque na coluna para ordenar e no país para comparar acima. O Uruguai fica fixo.',
          )}
        </p>
        <DataTable className="country-scroll" label={t("Comparar países", "Compare countries", "Comparar países")}>
            <thead>
              <tr>
                <th scope="col">{t('País', 'Country', 'País')}</th>
                {keys.map((k) => (
                  <th
                    scope="col"
                    key={k}
                    aria-sort={sort === k ? (asc ? 'ascending' : 'descending') : 'none'}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSort(k)
                        setAsc(sort === k ? !asc : [1, 9, 10].includes(k))
                      }}
                    >
                      {labels[k]} {sort === k ? (asc ? '↑' : '↓') : '↕'}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[uy, ...sorted].map((r) => (
                <tr key={r[0]} className={r === uy ? 'base' : r === other ? 'chosen' : ''}>
                  <th scope="row">
                    {r === uy ? (
                      '🇺🇾 Uruguay'
                    ) : (
                      <button
                        type="button"
                        aria-pressed={r === other}
                        onClick={(e) => {
                          setChosen(r[0])
                          e.currentTarget.closest('main')?.querySelector('select')?.focus()
                        }}
                      >
                        {flags(r[0])} {name(r)}
                      </button>
                    )}
                  </th>
                  {keys.map((k) => (
                    <td key={k}>{show(r, k)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </DataTable>
        <small>
          {t(
            '— Sin dato comparable. Selección editorial de NomadUY, sin puntaje global.',
            '— No comparable data. Destinations selected by NomadUY, with no overall score.',
            '— Sem dado comparável. Seleção editorial do NomadUY, sem nota geral.',
          )}
        </small>
      </section>
      <PreviewCard>
        <summary>{t('Fuentes y metodología', 'Sources and methodology', 'Fontes e metodologia')}</summary>
        <p>
          {t(
            'Cada perfil muestra tres indicadores nacionales. Podés cambiar el orden. El IDH va de 0 a 1. La esperanza de vida es al nacer. El índice de precios se dividió por el de Uruguay y se multiplicó por 100.',
            'Each profile shows three national indicators. You can change the order. HDI ranges from 0 to 1. Life expectancy is measured at birth. Prices are divided by the Uruguay index and multiplied by 100.',
            'Cada perfil mostra três indicadores nacionais. Você pode mudar a ordem. O IDH vai de 0 a 1. A expectativa de vida é ao nascer. O índice de preços foi dividido pelo do Uruguai e multiplicado por 100.',
          )}
        </p>
        {sources.map(([label, url], n) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
            {label} ·{' '}
            {[[2, 3, 4], [1], [5], [6], [8], [7], [9], [10], [9]][n].map((k) => labels[k]).join(' / ')}</a>
        ))}
      </PreviewCard>
    </>
  )
}
