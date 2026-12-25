export const asadosOrigin='https://asados-random-de-juan.bountifulleopard2.chatgpt.site'
const mount='/asados'
const sessionName='__Host-nomad-asados-admin'
const upstreamSession='__Host-asados-admin'
const nativeAuth=new Set(['/signin-with-chatgpt','/signout-with-chatgpt','/callback'])

function localPath(path:string){return mount+(path==='/'?'':path)}
export function asadosLink(value:string){
 try{
  const url=new URL(value,asadosOrigin)
  if(url.origin!==asadosOrigin)return value
  // Platform-owned identity continues on the original host; never proxy its credentials.
  if(nativeAuth.has(url.pathname))return url.href
  return localPath(url.pathname)+url.search+url.hash
 }catch{return value}
}

export function asadosHtml(html:string,publicOrigin:string){
 const publicBase=publicOrigin+mount
 // Include generated invitations, read-only URL fields and WhatsApp message URLs.
 let result=html.replaceAll(encodeURIComponent(asadosOrigin),encodeURIComponent(publicBase)).replaceAll(asadosOrigin,publicBase)
 return result.replace(/\b(href|src|action|poster)\s*=\s*(["'])([^"']*)\2/gi,(whole,attribute,quote,value:string)=>{
  if(value.startsWith(publicBase)){
   const original=asadosOrigin+value.slice(publicBase.length)
   return attribute+'='+quote+asadosLink(original)+quote
  }
  if(value.startsWith('/')&&!value.startsWith('//')&&!value.startsWith(mount+'/')&&value!==mount)return attribute+'='+quote+asadosLink(value)+quote
  return whole
 })
}

export async function serveAsados(request:Request,upstreamFetch:typeof fetch=fetch){
 const url=new URL(request.url)
 if(url.pathname!==mount&&!url.pathname.startsWith(mount+'/'))return new Response('No encontrado.',{status:404})
 if(!['GET','HEAD','POST'].includes(request.method))return new Response('Método no permitido.',{status:405,headers:{Allow:'GET, HEAD, POST'}})
 if(request.method==='POST'&&request.headers.get('origin')!==url.origin)return new Response('Solicitud no permitida.',{status:403})
 const path=url.pathname.slice(mount.length)||'/'
 if(nativeAuth.has(path))return Response.redirect(asadosOrigin+path+url.search,307)
 const target=asadosOrigin+path+url.search
 const headers=new Headers()
 for(const name of ['accept','content-type','range']){const value=request.headers.get(name);if(value)headers.set(name,value)}
 headers.set('accept-encoding','identity')
 if(request.method==='POST')headers.set('origin',asadosOrigin)
 const token=request.headers.get('cookie')?.match(/(?:^|;\s*)__Host-nomad-asados-admin=([a-f0-9]{64})(?:;|$)/)?.[1]
 if(token)headers.set('cookie',upstreamSession+'='+token)
 const options:RequestInit&{duplex?:'half'}={method:request.method==='HEAD'?'GET':request.method,headers,redirect:'manual',cache:'no-store',signal:AbortSignal.any([request.signal,AbortSignal.timeout(75000)])}
 if(request.method==='POST'){options.body=request.body;options.duplex='half'}
 let upstream:Response
 try{upstream=await upstreamFetch(target,options)}catch{return new Response('No pudimos abrir Asados Random. Probá nuevamente en unos minutos.',{status:502,headers:{'Cache-Control':'no-store'}})}
 const outgoing=new Headers({'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'same-origin'})
 for(const name of ['content-type','content-disposition','content-security-policy','x-frame-options','content-range','accept-ranges']){const value=upstream.headers.get(name);if(value)outgoing.set(name,value)}
 const location=upstream.headers.get('location');if(location)outgoing.set('location',asadosLink(location))
 // Forward only this application's host-only admin session, never Nomad or platform cookies.
 for(const value of upstream.headers.getSetCookie()){
  const match=value.match(/^__Host-asados-admin=([a-f0-9]{64}|)(?:;|$)/)
  if(!match)continue
  const lifetime=value.split(';').map(v=>v.trim()).filter(v=>/^(?:Max-Age|Expires)=/i.test(v))
  outgoing.append('Set-Cookie',[sessionName+'='+match[1],...lifetime,'Path=/','Secure','HttpOnly','SameSite=Lax'].join('; '))
 }
 if(request.method==='HEAD'||[204,205,304].includes(upstream.status))return new Response(null,{status:upstream.status,headers:outgoing})
 if(upstream.headers.get('content-type')?.includes('text/html'))return new Response(asadosHtml(await upstream.text(),url.origin),{status:upstream.status,headers:outgoing})
 return new Response(upstream.body,{status:upstream.status,headers:outgoing})
}
