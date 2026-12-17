'use client'
import { useState, type FormEvent } from 'react'
import { benefits, creditTitle, activities, needs, sizes, planLabel } from '@/lib/corporate'

export default function CompanyForm({ i }: { i: number }) {
  const [status, set] = useState(0)
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 1) return
    const body = new FormData(e.currentTarget)
    set(1)
    try {
      const r = await fetch('/api/ayuda-personalizada', {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(20000),
      })
      set(r.status === 201 && (await r.json()).ok ? 2 : 3)
    } catch {
      set(3)
    }
  }
  if (status === 2)
    return (
      <p role="status" className="arrival-card">
        {t(
          'Recibimos tu consulta. Te escribiremos al correo indicado para definir el plan con tu equipo.',
          'We received your request. We’ll email you to plan the next steps with your team.',
          'Recebemos seu pedido. Vamos entrar em contato por e-mail para definir o plano com sua equipe.',
        )}
      </p>
    )
  const select = (name: string, title: string, values: string[][]) => (
    <label>
      {title}
      <select name={name} required defaultValue="">
        <option value="" disabled>
          {t('Elegí una opción', 'Choose an option', 'Selecione uma opção')}
        </option>
        {values.map((row, n) => (
          <option key={n} value={n}>
            {row[i]}
          </option>
        ))}
      </select>
    </label>
  )
  return (
    <form className="help-form" onSubmit={send}>
      <input type="hidden" name="kind" value="corporate" />
      <input type="hidden" name="language" value={i} />
      <input type="text" name="website" hidden autoComplete="off" tabIndex={-1} />
      <fieldset>
        <legend>{t('Contacto para Recursos Humanos', 'HR enquiries', 'Contato para RH')}</legend>
        <div className="help-grid">
          <label>
            {t('Empresa', 'Company', 'Empresa')}
            <input name="company" autoComplete="organization" required maxLength={120} pattern=".*\S.*" />
          </label>
          <label>
            {t('País de la empresa', 'Company country', 'País da empresa')}
            <input name="country" autoComplete="country-name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label>
            {t('Nombre y apellido', 'Full name', 'Nome completo')}
            <input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label>
            {t('Correo de trabajo', 'Work email', 'E-mail profissional')}
            <input type="email" name="email" autoComplete="email" required maxLength={254} />
          </label>
          {select('need', t('¿Qué apoyo buscan?', 'What do you need?', 'Que apoio procuram?'), needs)}
          {select(
            'size',
            t('Personas a acompañar', 'Employees needing support', 'Pessoas a acompanhar'),
            sizes,
          )}
        </div>
        <label>
          {t('Ciudad en Uruguay (opcional)', 'City in Uruguay (optional)', 'Cidade no Uruguai (opcional)')}
          <input name="city" maxLength={100} />
        </label>
        <label>
          {t(
            'Fechas, prioridades y apoyo familiar (opcional)',
            'Dates, priorities and family support (optional)',
            'Datas, prioridades e apoio familiar (opcional)',
          )}
          <textarea name="notes" rows={3} maxLength={1500} />
        </label>
        <p>
          {t(
            'No incluyas datos personales de empleados o familiares.',
            'Please leave out personal data about employees or families.',
            'Não inclua dados pessoais de funcionários ou familiares.',
          )}
        </p>
      </fieldset>
      <fieldset>
        <legend>
          {t(
            'Actividades de interés (opcional)',
            'Activities of interest (optional)',
            'Atividades de interesse (opcional)',
          )}
        </legend>
        <p>
          {t(
            'Podés elegir varias opciones.',
            'Choose as many as you like.',
            'Você pode escolher várias opções.',
          )}
        </p>
        <div className="help-grid">
          {activities.map((labels, n) => (
            <label className="help-check" key={n}>
              <input type="checkbox" name="activities" value={n} />
              {labels[i]}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{creditTitle[i]}</legend>
        <label className="help-check">
          <input type="checkbox" name="credits" value="yes" />
          {t(
            'Quiero una propuesta de créditos para el equipo',
            'Please include a team credit plan in the proposal',
            'Quero uma proposta de créditos para a equipe',
          )}
        </label>
        <p>
          {t(
            'También podés indicar qué servicios te interesa incluir.',
            'You can also choose services to include.',
            'Você também pode indicar quais serviços gostaria de incluir.',
          )}
        </p>
        <div className="help-grid">
          {benefits.map((labels, n) => (
            <label key={n} className="help-check">
              <input type="checkbox" name="benefits" value={n} />
              {labels[i]}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="help-check">
        <input type="checkbox" required name="consent" value="yes" />
        {t(
          'Autorizo a NomadUY a guardar esta consulta en su registro privado y contactarme por correo.',
          'I agree that NomadUY may store this request privately and email me about it.',
          'Autorizo o NomadUY a registrar esta consulta de forma privada e entrar em contato por e-mail.',
        )}
      </label>
      <button data-button-kind="primary" type="submit" disabled={status === 1}>
        {status === 1 ? t('Enviando…', 'Sending…', 'Enviando…') : planLabel[i]}
      </button>
      {status === 3 && (
        <p role="alert">
          {t(
            'No pudimos confirmar el envío. Probá de nuevo o escribinos a',
            'We couldn’t confirm receipt. Try again or email',
            'Não pudemos confirmar o envio. Tente novamente ou escreva para',
          )}{' '}
          <a href="mailto:info@nomad.com.uy">info@nomad.com.uy</a>
        </p>
      )}
    </form>
  )
}
