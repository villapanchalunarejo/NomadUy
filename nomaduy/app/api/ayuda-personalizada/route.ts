import { benefits, activities, needs, sizes } from '@/lib/corporate'
import { enqueue, intakeId } from '@/lib/intake'
import { createHash } from 'node:crypto'
import { options } from '@/lib/personal-help'
import { resend } from '@/lib/resend'

const attempts = new Map<string, { until: number; count: number }>()
function allow(request: Request) {
  const now = Date.now()
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key)
  const key = createHash('sha256')
    .update(
      request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'local',
    )
    .digest('hex')
  const slot = attempts.get(key) ?? { count: 0, until: now + 600000 }
  attempts.set(key, slot)
  return ++slot.count <= 5
}
export async function POST(req: Request) {
  const reply = (status: number) =>
    Response.json({ ok: status === 201 }, { status, headers: { 'Cache-Control': 'no-store' } })
  if (req.headers.get('origin') && new URL(req.url).origin !== req.headers.get('origin')) return reply(403)
  if (!req.headers.get('content-type')?.startsWith('multipart/form-data')) return reply(415)
  if (Number(req.headers.get('content-length')) > 24000) return reply(413)
  const form = await req.formData().catch(() => null)
  if (!form || form.get('website') || form.get('consent') !== 'yes') return reply(400)
  const field = (key: string) => String(form.get(key) ?? '').trim()
  const [name, email, country, city, phone, notes] = [
    'name',
    'email',
    'country',
    'city',
    'phone',
    'notes',
  ].map(field)
  if (
    !name ||
    !country ||
    name.length > 100 ||
    country.length > 100 ||
    city.length > 100 ||
    notes.length > 1500 ||
    email.length > 254 ||
    [name, email, country, city, phone].some((s) => /[\r\n]/.test(s)) ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
    ((phone || field('channel') === '1') && !/^\+[\d ().-]{7,29}$/.test(phone)) ||
    (phone && !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))
  )
    return reply(400)
  function choices(key: keyof typeof options) {
    const values = form!.getAll(key)
    if (
      !values.length ||
      values.length > options[key].length ||
      (key !== 'reasons' && key !== 'services' && values.length !== 1)
    )
      return ''
    const labels = values.map((v) =>
      typeof v === 'string' && /^\d{1,2}$/.test(v) ? options[key][Number(v)]?.[0] : null,
    )
    return labels.every(Boolean) ? [...new Set(labels)].join(' · ') : ''
  }
  const corporate = field('kind') === 'corporate'
  const requested = new Set(form.getAll('activities'))
  const selected = activities.filter((_, n) => requested.has(String(n))).map((row) => row[0])
  if (corporate && requested.size !== selected.length) return reply(400)
  const requestedBenefits = new Set(form.getAll('benefits'))
  const chosen = benefits.filter((_, n) => requestedBenefits.has(String(n))).map((row) => row[0])
  if (corporate && requestedBenefits.size !== chosen.length) return reply(400)
  const credits = field('credits') === 'yes' || chosen.length > 0
  const company = field('company')
  const need = needs.find((_, index) => String(index) === field('need'))?.[0]
  const size = sizes.find((_, index) => String(index) === field('size'))?.[0]
  if (
    corporate &&
    (!choices('language') || !need || !size || !company || company.length > 120 || /[\r\n]/.test(company))
  )
    return reply(400)
  const [personalServices, reasons, duration, household, timing, language, channel] = (
    ['services', 'reasons', 'duration', 'household', 'timing', 'language', 'channel'] as const
  ).map(choices)
  const services = corporate
    ? 'Corporaciones · ' + need + (credits ? ' · Bolsa de créditos' : '')
    : personalServices
  if (!corporate && ![services, reasons, duration, household, timing, language, channel].every(Boolean))
    return reply(400)
  if (!process.env.RESEND_API_KEY || !process.env.NOMAD_INTAKE_SYNC_KEY || !process.env.SANITY_API_TOKEN)
    return reply(503)
  if (!allow(req)) return reply(429)
  const text = corporate
    ? [
        'NomadUY · Solicitud de plan corporativo',
        'Empresa: ' + company,
        'Contacto de RR. HH.: ' + name,
        'Email: ' + email,
        'País de la empresa: ' + country,
        'Idioma: ' + language,
        'Necesidad: ' + need,
        ...(selected.length ? ['Actividades de interés: ' + selected.join(' · ')] : []),
        ...(credits
          ? [
              'Bolsa de créditos: solicitar propuesta',
              'Servicios a incluir: ' + (chosen.join(' · ') || 'A definir'),
            ]
          : []),
        'Personas: ' + size,
        'Destino: ' + (city || 'A definir'),
        'Comentarios:',
        notes || '—',
        'Autorizó el registro privado y el contacto de NomadUY.',
      ].join('\n')
    : [
        'Nueva consulta de ayuda personalizada',
        '',
        'Servicios: ' + services,
        'Motivos: ' + reasons,
        '',
        'Nombre: ' + name,
        'Email: ' + email,
        'WhatsApp: ' + (phone || '—'),
        'Canal preferido: ' + channel,
        'Idioma: ' + language,
        'País de residencia actual: ' + country,
        'Destino de interés: ' + (city || 'A definir'),
        'Llegada: ' + timing,
        'Duración: ' + duration,
        'Grupo familiar: ' + household,
        '',
        'Comentarios:',
        notes || '—',
        '',
        'Autorizó a NomadUY a contactarle para responder esta consulta.',
      ].join('\n')
  try {
    const id = intakeId(text)
    const [stored, mail] = await Promise.allSettled([
      enqueue(id, { name, email, phone, country, services, text }),
      resend.emails.send(
        {
          from: 'NomadUY <bienvenida@nomad.com.uy>',
          to: 'info@nomad.com.uy',
          replyTo: email,
          subject: corporate
            ? 'NomadUY · Plan corporativo · ' + company
            : 'NomadUY · Ayuda personalizada · ' + services.split(' · ')[0],
          text,
        },
        { idempotencyKey: 'nomad-inquiry-' + id },
      ),
    ])
    if (
      stored.status === 'rejected' ||
      mail.status === 'rejected' ||
      mail.value.error ||
      !mail.value.data?.id
    ) {
      console.error('NomadUY intake', {
        stored: stored.status,
        mail: mail.status === 'fulfilled' && !!mail.value.data?.id,
      })
      return reply(503)
    }
    return reply(201)
  } catch {
    return reply(503)
  }
}
