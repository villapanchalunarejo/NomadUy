const upstream = 'https://neway-nomaduy-operations.bountifulleopard2.chatgpt.site'
const prefix = '__Host-nomad-tickets-'
export const dynamic = 'force-dynamic'

async function handle(request: Request) {
  const {pathname, origin} = new URL(request.url)
  const path = pathname.slice('/tickets'.length) || '/'
  const api = /^\/api\/(session|cases(?:\/[a-zA-Z0-9_-]+)?)$/.test(path)
  if (!api && !['/', '/style.css', '/app.js'].includes(path)) return new Response(null, {status:404})
  const write = !['GET','HEAD'].includes(request.method)
  if (write && (!api || request.headers.get('origin') !== origin)) return new Response(null,{status:403})
  const headers = new Headers()
  if (api) {
    const cookies = (request.headers.get('cookie') || '').split(/;\s*/)
      .filter(c => c.startsWith(prefix)).map(c => c.slice(prefix.length))
      .filter(c => /^[\w-]+=[^;]*$/.test(c))
    if (cookies.length) headers.set('cookie', cookies.join('; '))
    headers.set('content-type','application/json')
    if (write) headers.set('origin',upstream)
  }
  const res = await fetch(upstream + path, {
    headers, method: request.method === 'HEAD' ? 'GET' : request.method,
    body: write ? await request.arrayBuffer() : undefined, redirect:'manual', cache:'no-store'
  })
  const out = new Headers({'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'})
  for (const name of ['content-type','content-security-policy','referrer-policy','x-frame-options']) {
    const value = res.headers.get(name)
    if (value) out.set(name,value)
  }
  if (api) for (const cookie of res.headers.getSetCookie()) {
    const [pair,...attrs] = cookie.split(/;\s*/)
    if (!/^[\w-]+=/.test(pair) || /^(__cf|cf_)/i.test(pair)) continue
    const expiry = attrs.filter(a => /^(expires|max-age)=/i.test(a))
    out.append('Set-Cookie',[prefix+pair,...expiry,'Secure','HttpOnly','Path=/','SameSite=Lax'].join('; '))
  }
  let body: BodyInit | null = res.body
  if (path === '/') body = (await res.text())
    .replace(/<span>×<\/span>\s*<a href="https:\/\/www\.neway\.global\/"><img [^>]*alt="Neway"[^>]*><\/a>/i, '')
    .replace('href="/style.css"', 'href="/tickets/style.css"').replace('src="/app.js"', 'src="/tickets/app.js"')
  if (path === '/app.js') body = (await res.text()).replace("fetch('/api/'", "fetch('/tickets/api/'")
  return new Response(request.method === 'HEAD' ? null : body, {headers:out,status:res.status})
}

export {handle as GET, handle as HEAD, handle as POST, handle as PUT, handle as DELETE}
