'use client'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { options, supportPlans } from '@/lib/personal-help'
import {serviceSelection} from '@/lib/service-inquiry'
import {trackNomadEvent} from '@/lib/analytics'

export default function HelpForm({ i }: { i: number }) {
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const [channel, setChannel] = useState('0')
  const [state, setState] = useState(0)
  const [requestedTopic, setRequestedTopic] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const requested = query.get('servicio')
    const topic = (query.get('tema') ?? '').slice(0,180)
    if (!requested && !topic) return
    const frame = requestAnimationFrame(() => setRequestedTopic(topic))
    const serviceIndex = serviceSelection(requested, topic)
    if(serviceIndex<0)return () => cancelAnimationFrame(frame)
    const box = formRef.current?.querySelector<HTMLInputElement>(
      'input[name="services"][value="' + serviceIndex + '"]',
    )
    if (box) box.checked = true
    const details = formRef.current?.closest('details')
    if (details) details.open = true
    return () => cancelAnimationFrame(frame)
  }, [])
  const choose = t('Elegí una opción', 'Choose an option', 'Selecione uma opção')
  function pick(key: 'duration' | 'timing' | 'household' | 'channel' | 'language', label: string) {
    return (
      <label>
        {label}
        <select
          name={key}
          required
          defaultValue={key === 'language' ? i : key === 'channel' ? '0' : ''}
          onChange={key === 'channel' ? (e) => setChannel(e.target.value) : undefined}
        >
          <option disabled value="">
            {choose}
          </option>
          {options[key].map((row, n) => (
            <option key={n} value={n}>
              {row[i]}
            </option>
          ))}
        </select>
      </label>
    )
  }
  // Keep the original identifiers for requests from already open forms.
  const featured = Object.values(supportPlans).map((row) => options.services.indexOf(row))
  function checks(key: 'services' | 'reasons', label: string) {
    const indices = options[key].map((_, n) => n)
    const order =
      key === 'services' ? [...featured, ...indices.filter((n) => !featured.includes(n))] : indices
    return (
      <fieldset>
        <legend>{label}</legend>
        <p>{t('Marcá una o más opciones.', 'Select one or more options.', 'Marque uma ou mais opções.')}</p>
        <div className="help-grid">
          {order.map((n) => (
            <label className="help-check" key={n}>
              <input
                type="checkbox"
                name={key}
                value={n}
                onChange={(e) => {
                  const first = e.target.form?.querySelector<HTMLInputElement>('input[name=' + key + ']')
                  first?.setCustomValidity('')
                }}
              />
              {options[key][n][i]}
            </label>
          ))}
        </div>
        {key === 'services' && (
          <p>
            {t(
              'Si pedís la llamada gratuita, te contactamos por email o WhatsApp para coordinar el horario. Podés indicar tu disponibilidad y zona horaria en los comentarios.',
              'If you request a free call, we’ll arrange a time by email or WhatsApp. Add your availability and time zone in the comments.',
              'Se pedir a conversa gratuita, combinaremos o horário por e-mail ou WhatsApp. Informe sua disponibilidade e fuso horário nos comentários.',
            )}
          </p>
        )}
      </fieldset>
    )
  }
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 1) return
    const form = event.currentTarget
    const body = new FormData(form)
    for (const key of ['services', 'reasons']) {
      if (!body.has(key)) {
        const first = form.querySelector<HTMLInputElement>('input[name=' + key + ']')!
        first.setCustomValidity(
          t('Marcá al menos una opción.', 'Select at least one option.', 'Selecione pelo menos uma opção.'),
        )
        first.reportValidity()
        return
      }
    }
    if (requestedTopic) body.set('notes', [requestedTopic,body.get('notes')].filter(Boolean).join('\n').slice(0,1500))
    setState(1)
    try {
      const r = await fetch('/api/ayuda-personalizada', {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(20000),
      })
      if (r.status === 201 && (await r.json()).ok) {
        trackNomadEvent('generate_lead', {form_id:'service_enquiry',service_category:'services_'+body.getAll('services').map(String).filter(value=>/^\d{1,2}$/.test(value)).join('_').slice(0,35)})
        setState(2)
        form.scrollIntoView({ block: 'start' })
      } else setState(r.status)
    } catch {
      setState(503)
    }
  }
  if (state === 2)
    return (
      <section role="status" className="arrival-card">
        <h2>
          {t(
            '¡Gracias! Tu consulta fue enviada.',
            'Thank you! Your request was sent.',
            'Obrigado! Sua consulta foi enviada.',
          )}
        </h2>
        <p>
          {t(
            'El equipo de NomadUY va a revisar tu caso y contactarte por el canal que elegiste.',
            'The NomadUY team will review your request and contact you through your preferred channel.',
            'A equipe do NomadUY vai analisar seu pedido e entrar em contato pelo canal escolhido.',
          )}
        </p>
      </section>
    )
  return (
    <form
      ref={formRef}
      className="help-form"
      method="post"
      action="/api/ayuda-personalizada"
      encType="multipart/form-data"
      onSubmit={send}
    >
      {requestedTopic && <p role="status"><strong>{t('Tu consulta:', 'Your enquiry:', 'Sua consulta:')}</strong> {requestedTopic}</p>}
      <input type="text" name="website" hidden autoComplete="off" tabIndex={-1} />
      {checks('services', t('¿En qué podemos ayudarte?', 'How can we help?', 'Como podemos ajudar?'))}
      {checks(
        'reasons',
        t('¿Qué te motiva a mudarte?', 'Why are you considering a move?', 'Por que quer se mudar?'),
      )}
      <fieldset>
        <legend>{t('Tu mudanza', 'Your move', 'Sua mudança')}</legend>
        <div className="help-grid">
          <label>
            {t('País donde vivís', 'Current country', 'País onde mora')}
            <input name="country" autoComplete="country-name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label>
            {t(
              'Ciudad o zona de interés (opcional)',
              'Preferred city or area (optional)',
              'Cidade ou região de interesse (opcional)',
            )}
            <input name="city" maxLength={100} />
          </label>
          {pick(
            'timing',
            t('¿Cuándo pensás llegar?', 'When do you plan to arrive?', 'Quando pretende chegar?'),
          )}
          {pick(
            'duration',
            t('¿Cuánto tiempo te quedarías?', 'How long would you stay?', 'Por quanto tempo pretende ficar?'),
          )}
          {pick('household', t('¿Con quién te mudás?', 'Who is moving with you?', 'Com quem vai se mudar?'))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{t('Cómo contactarte', 'Contact details', 'Dados de contato')}</legend>
        <div className="help-grid">
          <label>
            {t('Nombre', 'Name', 'Nome')}
            <input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" maxLength={254} required />
          </label>
          {pick('language', t('Idioma preferido', 'Preferred language', 'Idioma de preferência'))}
          {pick('channel', t('Prefiero que me contacten por', 'Contact me by', 'Prefiro contato por'))}
          <label>
            WhatsApp {channel === '1' ? '' : t('(opcional)', '(optional)', '(opcional)')}
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={30}
              required={channel === '1'}
              placeholder="+598 99 123 456"
              title={t(
                'Incluí + y el código de país',
                'Include + and country code',
                'Inclua + e o código do país',
              )}
              pattern={String.raw`\+(?:[ .\(\)\-]*[0-9]){7,15}[ .\(\)\-]*`}
            />
          </label>
        </div>
        <label>
          {t(
            '¿Algo más que quieras contarnos? (opcional)',
            'Anything else we should know? (optional)',
            'Quer acrescentar algo? (opcional)',
          )}
          <textarea
            name="notes"
            rows={4}
            maxLength={1500}
            placeholder={t(
              'Evitá datos sensibles, documentos o información de menores.',
              'Leave out sensitive details, documents and information about children.',
              'Evite dados sensíveis, documentos e informações de menores.',
            )}
          />
        </label>
      </fieldset>
      <label className="help-check">
        <input type="checkbox" required name="consent" value="yes" />
        {t(
          'Autorizo a NomadUY a usar estos datos para responder mi consulta.',
          'I agree that NomadUY may use these details to respond to my request.',
          'Autorizo o NomadUY a usar estes dados para responder à minha consulta.',
        )}
      </label>
      <p>
        {t(
          'Tu consulta se guarda en el registro privado de clientes de NomadUY y llega a info@nomad.com.uy. Enviarlo no implica contratar un servicio.',
          'Your request is saved in NomadUY’s private client records and emailed to info@nomad.com.uy. Sending it does not commit you to a purchase.',
          'Sua consulta é registrada no cadastro privado de clientes do NomadUY e enviada para info@nomad.com.uy. O envio não implica contratação.',
        )}
      </p>
      <button data-button-kind="primary" type="submit" disabled={state === 1}>
        {state === 1
          ? t('Enviando…', 'Sending…', 'Enviando…')
          : t('Enviar consulta', 'Send request', 'Enviar consulta')}
      </button>
      {state > 2 && (
        <p role="alert">
          {state === 400
            ? t(
                'Revisá los campos y el código internacional del teléfono.',
                'Check your details and international calling code.',
                'Confira os dados e o código internacional do telefone.',
              )
            : t(
                'No pudimos confirmar el envío. Intentá más tarde o escribinos a',
                'We could not confirm delivery. Try later or email',
                'Não foi possível confirmar o envio. Tente mais tarde ou escreva para',
              )}{' '}
          <a href="mailto:info@nomad.com.uy">info@nomad.com.uy</a>
        </p>
      )}
    </form>
  )
}
