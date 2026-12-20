'use client'

import PreviewCard from '@/components/ui/PreviewCard'
import { useState } from 'react'
import { institutions } from '@/lib/study'
import { linkTarget } from '@/lib/link-target'

const cities = Array.from(new Set(institutions.flatMap((x) => x.places)))
  .filter((x) => x !== '*' && x !== '@')
  .sort((a, b) => a.localeCompare(b, 'es'))
export default function StudyOptions({ i }: { i: number }) {
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const groups = [
    t('Universidades', 'Universities', 'Universidades'),
    t(
      'Formación técnica, laboral y docente',
      'Technical, vocational and teacher training',
      'Formação técnica, profissional e docente',
    ),
    t('Escuelas especializadas', 'Specialist schools', 'Escolas especializadas'),
  ]
  const [city, setCity] = useState('')
  const [group, setGroup] = useState('')
  const online = t('En línea', 'Online', 'Online')
  const results = institutions.filter(
    (x) => (!city || x.places.includes(city)) && (!group || group === String(x.group)),
  )
  return (
    <div className="study-options">
      <div className="study-controls">
        <label>
          {t('Tipo de formación', 'Type of study', 'Tipo de formação')}
          <select value={group} onChange={(e) => setGroup(e.target.value)}>
            <option value="">{t('Todas las opciones', 'All options', 'Todas as opções')}</option>
            {groups.map((g, n) => (
              <option key={g} value={n}>
                {g}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Dónde estudiar', 'Location', 'Onde estudar')}
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">{t('Todas las ubicaciones', 'All locations', 'Todas as localidades')}</option>
            <option value="*">{t('Oferta nacional', 'National listings', 'Oferta nacional')}</option>
            <option value="@">{online}</option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <button data-button-kind="primary"
          type="button"
          onClick={() => {
            setCity('')
            setGroup('')
          }}
        >
          {t('Limpiar filtros', 'Clear filters', 'Limpar filtros')}
        </button>
      </div>
      <p className="study-note" role="status">
        {t('Resultados', 'Results', 'Resultados')} · {results.length} —{' '}
        {results.length
          ? t(
              'Mostramos una selección de sedes. Confirmá la oferta por ciudad en cada sitio.',
              'Selected locations only. Check local availability on each website.',
              'Mostramos algumas unidades. Confira a oferta por cidade em cada site.',
            )
          : t(
              'Probá con otra ciudad o quitá un filtro.',
              'Try another location or clear a filter.',
              'Escolha outra cidade ou remova um filtro.',
            )}
      </p>
      {groups.map((title, n) => {
        const list = results.filter((x) => x.group === n)
        return list.length ? (
          <section key={title} id={['universidades', 'formacion', 'especializadas'][n]}>
            <PreviewCard className="topic-fold" key={JSON.stringify([city, group])}>
              <summary>
                <h2>{title}</h2>
              </summary>
              <div className="study-grid">
                {list.map((x) => (
                  <article key={x.name} className="arrival-card">
                    <h3>{x.name}</h3>
                    <small>
                      {x.places[0] === '*'
                        ? t(
                            'Oferta nacional por convocatoria',
                            'National listings by intake',
                            'Oferta nacional por edital',
                          )
                        : x.places[0] === '@'
                          ? online
                          : x.places.join(' · ')}
                    </small>
                    <p>{x.info[i]}</p>
                    <div>
                      {x.name.startsWith('Udelar') && (
                        <a
                          href="https://udelar.edu.uy/ingresos"
                          {...linkTarget('https://udelar.edu.uy/ingresos')}
                        >
                          {t('Ingreso a Udelar', 'Admissions', 'Ingresso')}</a>
                      )}
                      <a href={x.url} {...linkTarget(x.url)}>
                        {x.name.startsWith('Udelar')
                          ? t('Carreras en el interior', 'Regional programs', 'Cursos no interior')
                          : t('Ver oferta', 'Explore programs', 'Ver cursos')}{' '}</a>
                    </div>
                  </article>
                ))}
              </div>
            </PreviewCard>
          </section>
        ) : null
      })}
    </div>
  )
}
