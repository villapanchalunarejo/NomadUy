import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import ts from 'typescript'
const source=ts.transpileModule(readFileSync(new URL('../lib/asados-proxy.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText
const {serveAsados,asadosHtml,asadosOrigin,asadosLink}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
const origin='https://www.nomad.com.uy'
test('HTML keeps pages, forms, images and scripts under /asados while preserving outside links',()=>{
 const original='<a href="/">Home</a><a href="/inscripcion">Join</a><img src="/parrilla.png"><script src="/ui.js"></script><form action="/ingresar"></form><a href="https://www.nomad.com.uy/comunidad">Nomad</a><a href="https://example.com/">Other</a><a href="/signin-with-chatgpt?return_to=%2F">Owner</a>'
 const html=asadosHtml(original,origin)
 for(const value of ['href="/asados"','href="/asados/inscripcion"','src="/asados/parrilla.png"','src="/asados/ui.js"','action="/asados/ingresar"','href="https://www.nomad.com.uy/comunidad"','href="https://example.com/"','href="'+asadosOrigin+'/signin-with-chatgpt?return_to=%2F"'])assert.ok(html.includes(value),value)
 const invitation=asadosHtml('<input value="'+asadosOrigin+'/inscripcion"><p>'+asadosOrigin+'/invitacion/token</p><a href="https://wa.me/123?text='+encodeURIComponent(asadosOrigin+'/fotos/token')+'">Share</a>',origin)
 assert.ok(!invitation.includes(asadosOrigin));assert.ok(invitation.includes(origin+'/asados/invitacion/token'));assert.ok(invitation.includes(encodeURIComponent(origin+'/asados/fotos/token')))
})
test('anonymous proxy does not forward Nomad credentials or authenticated platform identity',async()=>{
 let target,options
 const request=new Request(origin+'/asados/inscripcion?ref=test',{headers:{Cookie:'nomad_panel=private; sb-token=private; __cf_bm=private',Authorization:'Bearer private','oai-authenticated-user-email':'private@example.test'}})
 const response=await serveAsados(request,async(u,o)=>{target=u;options=o;return new Response('<form action="/inscripcion"></form>',{headers:{'Content-Type':'text/html','Content-Security-Policy':"frame-ancestors 'none'; form-action 'self'"}})})
 assert.equal(target,asadosOrigin+'/inscripcion?ref=test');assert.equal(options.redirect,'manual');assert.equal(options.cache,'no-store')
 for(const name of ['cookie','authorization','oai-authenticated-user-email'])assert.equal(options.headers.has(name),false)
 assert.equal(response.headers.get('Location'),null);assert.equal(response.status,200);assert.equal(response.headers.get('Content-Security-Policy'),"frame-ancestors 'none'; form-action 'self'")
 assert.ok((await response.text()).includes('action="/asados/inscripcion"'))
})
test('admin sessions stay isolated and app redirects remain inside the mount',async()=>{
 const token='a'.repeat(64)
 const response=await serveAsados(new Request(origin+'/asados/ingresar',{method:'POST',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded',Cookie:'nomad_panel=secret; __Host-nomad-asados-admin='+token},body:'username=example&password=disposable'}),async(_u,o)=>{
  assert.equal(o.headers.get('origin'),asadosOrigin);assert.equal(o.headers.get('cookie'),'__Host-asados-admin='+token)
  assert.equal(await new Response(o.body).text(),'username=example&password=disposable')
  const headers=new Headers({Location:'/','Set-Cookie':'__Host-asados-admin='+token+'; Max-Age=28800; Path=/; Secure; HttpOnly; SameSite=Lax'});headers.append('Set-Cookie','__cf_bm=do-not-forward; Path=/')
  return new Response(null,{status:303,headers})
 })
 assert.equal(response.status,303);assert.equal(response.headers.get('Location'),'/asados')
 const cookies=response.headers.getSetCookie();assert.equal(cookies.length,1);assert.ok(cookies[0].startsWith('__Host-nomad-asados-admin='+token));assert.ok(cookies[0].includes('Path=/; Secure; HttpOnly; SameSite=Lax'));assert.ok(!cookies[0].includes('Domain='))
})
test('cross-origin writes are rejected before reaching the application',async()=>{
 let called=false
 const response=await serveAsados(new Request(origin+'/asados/inscripcion',{method:'POST',headers:{Origin:'https://other.example'},body:'x'}),async()=>{called=true;return new Response('bad')})
 assert.equal(response.status,403);assert.equal(called,false)
})
test('binary resources are streamed intact and upstream failures are contained',async()=>{
 const bytes=new Uint8Array([137,80,78,71,1,2])
 const response=await serveAsados(new Request(origin+'/asados/parrilla.png'),async()=>new Response(bytes,{headers:{'Content-Type':'image/png'}}))
 assert.deepEqual(new Uint8Array(await response.arrayBuffer()),bytes)
 assert.equal((await serveAsados(new Request(origin+'/asados'),async()=>{throw Error('offline')})).status,502)
 assert.equal(asadosLink('/album/id?descargar=1'),'/asados/album/id?descargar=1')
})
