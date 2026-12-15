import { createHmac, createCipheriv, createDecipheriv, randomBytes, timingSafeEqual } from 'node:crypto'
import { sanityClient } from '@/lib/sanity'

const db = sanityClient.withConfig({ perspective: 'raw', useCdn: false })
const prefix = 'drafts.nomad-inquiry-'
const type = 'nomadPrivateInquiry'
function key() {
  const secret = process.env.NOMAD_INTAKE_SYNC_KEY
  if (!secret) throw Error('Missing sync configuration')
  return createHmac('sha256', secret).update('nomad-inbox-v1').digest()
}
export function authorized(header: string | null) {
  const secret = process.env.NOMAD_INTAKE_SYNC_KEY
  if (!header || !secret) return false
  const value = Buffer.from(header)
  const expected = Buffer.from('Bearer ' + secret)
  return value.length === expected.length && timingSafeEqual(value, expected)
}
export function intakeId(text: string) {
  return createHmac('sha256', key())
    .update(new Date().toISOString().slice(0, 10) + '\n' + text)
    .digest('hex')
}
type Inquiry = { name: string; email: string; phone: string; country: string; services: string; text: string }
export async function enqueue(id: string, info: Inquiry) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key(), iv)
  cipher.setAAD(Buffer.from(id))
  const payload = Buffer.concat([
    iv,
    cipher.update(JSON.stringify(info), 'utf8'),
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString('base64')
  await db.createIfNotExists({ _id: prefix + id, _type: type, payload })
}
export async function pending() {
  const docs = await db.fetch<{ _id: string; _createdAt: string; payload: string }[]>(
    '*[_type==$type && _id in path("drafts.**") && defined(payload)] | order(_createdAt asc)[0...20]{_id,_createdAt,payload}',
    { type },
    { cache: 'no-store' },
  )
  return docs.map((doc) => {
    if (!doc._id.startsWith(prefix)) throw Error('Invalid record')
    const id = doc._id.slice(prefix.length)
    const bytes = Buffer.from(doc.payload, 'base64')
    const cipher = createDecipheriv('aes-256-gcm', key(), bytes.subarray(0, 12))
    cipher.setAAD(Buffer.from(id))
    cipher.setAuthTag(bytes.subarray(-16))
    const info = JSON.parse(
      Buffer.concat([cipher.update(bytes.subarray(12, -16)), cipher.final()]).toString('utf8'),
    )
    return { ...info, id, at: doc._createdAt }
  })
}
export async function acknowledge(ids: string[]) {
  const tx = db.transaction()
  for (const id of ids) tx.delete(prefix + id)
  await tx.commit()
}
