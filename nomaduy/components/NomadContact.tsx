import { localizeHref } from '@/lib/locale'
import { nomadSupport } from '@/lib/softlanding'

type Props = { locale: string; topic: string; featured?: boolean }

export default function NomadContact({ locale, topic, featured }: Props) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const intro = [
    'Hola, NomadUY. Me gustaría recibir orientación sobre',
    'Hi NomadUY, I would like help with',
    'Olá, NomadUY. Gostaria de orientação sobre',
  ][i]
  const message =
    intro +
    ' “' +
    topic +
    '”. ' +
    [
      '¿Qué incluye el acompañamiento y cuánto cuesta?',
      'What does the service include and how much does it cost?',
      'O que está incluído no acompanhamento e quanto custa?',
    ][i]
  const actions = (
    <div className="nomad-support-actions">
      <a
        className="nomad-support-whatsapp"
        href={'https://wa.me/59897579380?text=' + encodeURIComponent(message)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {nomadSupport.whatsapp[i]} ↗
      </a>
      <a
        href={
          'mailto:info@nomad.com.uy?subject=' +
          encodeURIComponent('NomadUY · ' + topic) +
          '&body=' +
          encodeURIComponent(message)
        }
      >
        info@nomad.com.uy
      </a>
      <a href={localizeHref('/ayuda-personalizada#consulta',locale)}>{['Completar formulario','Fill in the form','Preencher formulário'][i]} →</a>
    </div>
  )
  if (featured)
    return (
      <section id="apoyo-nomaduy" className="nomad-support-offer" aria-labelledby="nomad-support-title">
        <div className="softlanding-eyebrow">NOMADUY</div>
        <h2 id="nomad-support-title">{nomadSupport.title[i]}</h2>
        <p>{nomadSupport.description[i]}</p>
        {actions}
        <p className="nomad-support-terms">{nomadSupport.terms[i]}</p>
      </section>
    )
  return (
    <div className="nomad-contact" role="group" aria-label={'NomadUY · ' + topic}>
      <strong>{nomadSupport.title[i]}</strong>
      <small>
        {
          [
            'NomadUY te confirma el alcance y el costo antes de contratar.',
            'NomadUY confirms the scope and fee before you book.',
            'O NomadUY confirma o escopo e o valor antes da contratação.',
          ][i]
        }
      </small>
      {actions}
    </div>
  )
}
