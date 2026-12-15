import { authorized, acknowledge, pending } from '@/lib/intake'
export const dynamic = 'force-dynamic'
export async function POST(req: Request) {
  const send = (status: number, body: unknown = {}) =>
    Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } })
  if (!authorized(req.headers.get('authorization'))) return send(401)
  try {
    const body = await req.json()
    if (body.action === 'pull') return send(200, { records: await pending() })
    const ids = body.ids
    if (
      body.action !== 'ack' ||
      !Array.isArray(ids) ||
      ids.length < 1 ||
      ids.length > 20 ||
      !ids.every((v) => typeof v === 'string' && /^[a-f0-9]{64}$/.test(v))
    )
      return send(400)
    await acknowledge(ids)
    return send(200, { ok: true })
  } catch {
    return send(503)
  }
}
