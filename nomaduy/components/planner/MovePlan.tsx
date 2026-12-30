'use client'


import PreviewCard from '@/components/ui/PreviewCard'
import { useState, useRef } from 'react'
import { localizeHref } from '@/lib/locale'
import type { ChatLocale } from '@/lib/camila'
import './move-plan.css'

type Props = { locale: ChatLocale; chat?: boolean; compact?: boolean }

export default function MovePlan({ locale, chat, compact }: Props) {
  const language = { es: 0, en: 1, pt: 2, de:1, zh:1, ru:1, uk:1, sr:1 ,fr:1}[locale]
  const t = (es: string, en: string, pt: string) => [es, en, pt][language]
  const [origin, setOrigin] = useState('')
  const [budget, setBudget] = useState('')
  const [timing, setTiming] = useState(0)
  const [family, setFamily] = useState(0)
  const [work, setWork] = useState(0)
  const [setting, setSetting] = useState(0)
  const [ready, setReady] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const title = t('Mi plan de mudanza a Uruguay', 'My Uruguay plan', 'Meu plano de mudança para o Uruguai')
  const times = [
    t('Estoy explorando', 'Still exploring', 'Estou pesquisando'),
    t('En los próximos 3 meses', 'Within 3 months', 'Nos próximos 3 meses'),
    t('En más de 3 meses', 'In more than 3 months', 'Daqui a mais de 3 meses'),
    t('Ya llegué', 'Already here', 'Já cheguei'),
  ]
  const households = [
    t('Solo/a', 'On my own', 'Sozinho/a'),
    t('En pareja', 'With my partner', 'Em casal'),
    t('Con hijos', 'With children', 'Com filhos'),
  ]
  const jobs = [
    t('Trabajo remoto', 'Remote work', 'Trabalho remoto'),
    t('Busco trabajo', 'Job hunting', 'Procuro emprego'),
    t('Quiero emprender', 'Starting a business', 'Quero empreender'),
    t('Jubilación u otros ingresos', 'Retirement or other income', 'Aposentadoria ou outra renda'),
  ]
  const settings = [
    t('Ciudad', 'City', 'Cidade'),
    t('Playa', 'Beach', 'Praia'),
    t('Naturaleza', 'Countryside', 'Natureza'),
  ]
  const actions = [
    [
      t(
        'Probá una videollamada desde el alojamiento. Ubicá un cowork de respaldo.',
        'Test a video call from your accommodation and find a backup coworking space.',
        'Teste uma videochamada na hospedagem e procure um coworking de apoio.',
      ),
      '/recursos#coworks',
    ],
    [
      t(
        'Buscá vacantes por departamento antes de elegir barrio.',
        'Search vacancies by department before picking a neighbourhood.',
        'Procure vagas por departamento antes de escolher o bairro.',
      ),
      '/trabajo',
    ],
    [
      t(
        'Consultá a un Centro Pyme antes de decidir cómo abrir la empresa.',
        'Talk to a local business support centre about setting up your company.',
        'Consulte um Centro Pyme antes de abrir a empresa.',
      ),
      '/recursos#emprender',
    ],
    [
      t(
        'Compará centros de salud y transporte desde cada vivienda.',
        'Compare healthcare and transport near each home.',
        'Compare atendimento médico e transporte perto de cada imóvel.',
      ),
      '/guias/salud-mutualistas',
    ],
  ]
  const stages = [
    [
      t(
        'Compará las dos opciones en una visita entre semana.',
        'Try both places on a weekday.',
        'Visite as duas opções em dias úteis.',
      ),
      '/vivir/lugares',
    ],
    [
      t(
        'Organizá alojamiento temporal y prepará la llegada.',
        'Arrange a temporary stay and plan your arrival.',
        'Organize uma hospedagem temporária e planeje a chegada.',
      ),
      '/llegada',
    ],
    [
      t(
        'Revisá qué documentación conviene conseguir antes de viajar.',
        'Check which documents to collect before travelling.',
        'Confira quais documentos providenciar antes da viagem.',
      ),
      '/guias/legal-visas',
    ],
    [
      t(
        'Repasá los trámites y servicios del primer mes.',
        'Review your first month checklist.',
        'Confira as tarefas do primeiro mês.',
      ),
      '/llegada',
    ],
  ]
  const familySteps = [
    [
      t(
        'Encontrá actividades para conocer gente.',
        'Find activities to meet people.',
        'Encontre atividades para conhecer pessoas.',
      ),
      '/comunidad',
    ],
    [
      t(
        'Comparen los traslados diarios de ambos antes de alquilar.',
        'Check both daily commutes before renting.',
        'Comparem os dois trajetos diários antes de alugar.',
      ),
      '/servicios#vivienda',
    ],
    [
      t(
        'Consultá cupos escolares y recorridos antes de firmar el alquiler.',
        'Check school availability and travel times before signing a lease.',
        'Confira vagas nas escolas e trajetos antes de assinar o aluguel.',
      ),
      '/servicios#softlanding-relocacion',
    ],
  ]
  const destinations = [
    [
      [
        'Montevideo',
        '/guias/barrios-montevideo',
        t(
          'Compará barrios por transporte y cercanía al trabajo.',
          'Compare neighbourhoods by transit and commute.',
          'Compare bairros por transporte e distância do trabalho.',
        ),
      ],
      [
        'Salto',
        '/vivir/lugares/salto',
        t(
          'Una alternativa urbana en el litoral. Revisá las conexiones con la capital.',
          'A regional city on the Uruguay River. Check transport to the capital.',
          'Uma cidade no litoral do rio Uruguai. Confira as conexões com a capital.',
        ),
      ],
    ],
    [
      [
        'Atlántida',
        '/vivir/lugares/atlantida',
        t(
          'Costa de Oro con acceso a Montevideo. Probá el viaje en hora pico.',
          'Coastal living within reach of Montevideo. Test the rush-hour trip.',
          'Costa de Oro com acesso a Montevidéu. Teste o trajeto no horário de pico.',
        ),
      ],
      [
        'La Paloma',
        '/vivir/lugares/la-paloma',
        t(
          'Costa atlántica. Confirmá alquiler anual y servicios en invierno.',
          'Atlantic beaches. Check year-round rentals and winter services.',
          'Praias atlânticas. Confira aluguéis anuais e serviços no inverno.',
        ),
      ],
    ],
    [
      [
        'Minas',
        '/vivir/lugares/minas',
        t(
          'Servicios de ciudad cerca de las sierras.',
          'City services close to the hills.',
          'Serviços urbanos perto das serras.',
        ),
      ],
      [
        'San Javier',
        '/vivir/lugares/san-javier',
        t(
          'Vida de pueblo junto a los humedales. Revisá los horarios de ómnibus.',
          'Village life beside wetlands. Check bus schedules.',
          'Vida de povoado perto das áreas úmidas. Confira os ônibus.',
        ),
      ],
    ],
  ]
  const amount = Number(budget)
  const rent = Math.round(amount * 0.35)
  const reserve = Math.round(amount * 0.1)
  const money = (value: number) => 'USD ' + value.toLocaleString(locale)
  const profile = [
    origin.trim(),
    times[timing],
    households[family],
    jobs[work],
    settings[setting],
    money(amount),
  ].join(' · ')
  const draft =
    t(
      '¿Qué debo priorizar en mi mudanza?',
      'What should I prioritise for my move?',
      'O que devo priorizar na mudança?',
    ) +
    ' ' +
    profile
  function showResult(value: boolean) {
    setReady(value)
    requestAnimationFrame(() => heading.current?.focus())
  }
  function select(label: string, options: string[], value: number, update: (n: number) => void) {
    return (
      <label>
        {label}
        <select value={value} onChange={(e) => update(Number(e.target.value))}>
          {options.map((option, i) => (
            <option key={option} value={i}>
              {option}
            </option>
          ))}
        </select>
      </label>
    )
  }
  const steps = [stages[timing], actions[work], familySteps[family]]
  if (timing !== 2) {
    steps.splice(1, 0, [
      t(
        'Revisá los requisitos según tu nacionalidad y los documentos que traés de',
        'Check the requirements for your citizenship and documents from',
        'Confira os requisitos para sua nacionalidade e os documentos de',
      ) +
        ' ' +
        origin.trim() +
        '.',
      '/guias/legal-visas',
    ])
  }
  if (compact)
    return (
      <a className="move-entry" href={localizeHref('/llegada#plan', locale)}>
        {title}</a>
    )
  return (
    <PreviewCard className="topic-fold plan-fold" id="plan">
      <summary>
        <h2 ref={heading} tabIndex={-1}>
          {title}
        </h2>
      </summary>
      <div className="move-plan">
        {!ready ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              showResult(true)
            }}
          >
            <p>
              {t(
                'Respondé seis preguntas para comparar dos lugares y organizar tus primeros pasos.',
                'Answer six questions to compare two places and plan your first steps.',
                'Responda a seis perguntas para comparar dois lugares e planejar os primeiros passos.',
              )}
            </p>
            <div className="move-fields">
              <label>
                {t('País de origen', 'Country of origin', 'País de origem')}
                <input
                  required
                  pattern=".*\S.*"
                  maxLength={70}
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                />
              </label>
              {select(
                t('¿Cuándo te mudás?', 'When are you moving?', 'Quando vai se mudar?'),
                times,
                timing,
                setTiming,
              )}
              {select(
                t('¿Con quién venís?', 'Who is moving?', 'Com quem vem?'),
                households,
                family,
                setFamily,
              )}
              {select(t('Actividad', 'Work plans', 'Atividade'), jobs, work, setWork)}
              <label>
                {t(
                  'Presupuesto mensual del hogar (USD)',
                  'Monthly household budget (USD)',
                  'Orçamento mensal familiar (USD)',
                )}
                <input
                  type="number"
                  min="1"
                  max="99999999"
                  required
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </label>
              {select(
                t('¿Dónde preferís vivir?', 'Where would you like to live?', 'Onde prefere morar?'),
                settings,
                setting,
                setSetting,
              )}
            </div>
            <button data-button-kind="primary">{t('Ver mi plan', 'See my plan', 'Ver meu plano')}</button>
          </form>
        ) : (
          <>
            <p>{profile}</p>
            <h3>{t('Dos lugares para comparar', 'Two places to compare', 'Dois lugares para comparar')}</h3>
            <div className="move-fields">
              {destinations[setting].map(([name, path, why]) => (
                <article key={name}>
                  <a target="_blank" rel="noopener noreferrer" href={localizeHref(path, locale)}>
                    {name}</a>
                  <p>{why}</p>
                </article>
              ))}
            </div>
            <h3>
              {t(
                'Una posible distribución mensual',
                'One possible monthly budget',
                'Uma possível divisão mensal',
              )}
            </h3>
            <p>
              {t('Alquiler', 'Rent', 'Aluguel')} (35%) · {money(rent)} <br />
              {t('Reserva', 'Reserve', 'Reserva')} (10%) · {money(reserve)} <br />
              {t('Otros gastos', 'Other expenses', 'Outras despesas')} · {money(amount - rent - reserve)}
            </p>
            <p>
              {t(
                'Son topes sugeridos según tu presupuesto. Verificá los precios locales en la',
                'These are suggested allocations. Check local prices with the',
                'Os valores são sugestões. Confira os preços locais na',
              )}{' '}
              <a target="_blank" rel="noopener noreferrer" href={localizeHref('/recursos', locale)}>
                {t(
                  'calculadora de costo de vida',
                  'cost of living calculator',
                  'calculadora de custo de vida',
                )}
              </a>
              .
            </p>
            <h3>{t('Próximos pasos', 'Next steps', 'Próximos passos')}</h3>
            <ol>
              {steps.map(([label, path]) => (
                <li key={label}>
                  <a target="_blank" rel="noopener noreferrer" href={localizeHref(path, locale)}>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
            <div className="move-actions">
              {chat && (
                <button data-button-kind="primary"
                  onClick={() => window.dispatchEvent(new CustomEvent('nomad:plan', { detail: draft }))}
                >
                  {t(
                    'Preparar consulta para Camila',
                    'Draft a question for Camila',
                    'Preparar pergunta para Camila',
                  )}
                </button>
              )}
              <a href={localizeHref('/ayuda-personalizada', locale)}>
                {t('Pedir ayuda personalizada', 'Get personal assistance', 'Pedir ajuda personalizada')}
              </a>
              <a href={localizeHref('/comparar-paises', locale)}>
                {t('Comparar países', 'Compare countries', 'Comparar países')}
              </a>
              <button data-button-kind="secondary" className="edit-plan" onClick={() => window.print()}>
                {t('Imprimir o guardar PDF', 'Print or save PDF', 'Imprimir ou salvar PDF')}
              </button>
              <button data-button-kind="secondary" className="edit-plan" onClick={() => showResult(false)}>
                {t('Editar', 'Edit', 'Editar')}
              </button>
            </div>
          </>
        )}
      </div>
    </PreviewCard>
  )
}
