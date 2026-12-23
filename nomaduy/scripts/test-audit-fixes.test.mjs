import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)
const {trackNomadEvent,analyticsConsentKey}=require('../lib/analytics.ts')
const {serviceSelection,serviceInquiryHref}=require('../lib/service-inquiry.ts')
const {languageUrls}=require('../lib/seo.ts')
const {internationalPath}=require('../lib/international/paths.ts')
const {internationalGuide}=require('../lib/international/catalog.ts')
test('analytics needs consent and excludes URL query, form values and unknown fields',()=>{
 let consent=null,events=[]
 global.window={localStorage:{getItem:key=>key===analyticsConsentKey?consent:null},gtag:(...args)=>events.push(args),location:{origin:'https://www.nomad.com.uy',pathname:'/servicios',search:'?email=private@example.com'}}
 global.document={documentElement:{lang:'pt'}}
 trackNomadEvent('generate_lead',{form_id:'service_enquiry'});assert.equal(events.length,0)
 consent='denied';trackNomadEvent('generate_lead');assert.equal(events.length,0)
 consent='granted';trackNomadEvent('generate_lead',{form_id:'service_enquiry',email:'private@example.com',query:'sensitive search',service_category:'contains spaces',result_count:Infinity})
 assert.equal(events.length,1)
 assert.equal(events[0][0],'event');assert.equal(events[0][1],'generate_lead')
 assert.equal(events[0][2].page_location,'https://www.nomad.com.uy/servicios')
 assert.equal(events[0][2].language,'pt');assert.equal(events[0][2].form_id,'service_enquiry')
 assert.ok(!JSON.stringify(events).includes('private'));assert.ok(!('query' in events[0][2]));assert.ok(!('service_category' in events[0][2]))
 delete global.window;delete global.document
 assert.doesNotThrow(()=>trackNomadEvent('generate_lead'))
})
test('service enquiries preserve exact topic, category and an available form language',()=>{
 for(let [slug,index] of [['softlanding-residencias',0],['softlanding-relocacion',1],['softlanding-empresas',6],['softlanding-profesionales',8],['residencias',0],['relocation',1],['vivienda',2],['colegios',3],['empleo',4],['salud',5],['emprender',6],['softlanding',7],['contabilidad',8],['juridico',9],['bancos',10],['documentos',11],['comunidad',12],['llamada',14],['exploracion',15],['acompanamiento',16]])assert.equal(serviceSelection(slug),index,slug)
 assert.equal(serviceSelection('__proto__'),13);assert.equal(serviceSelection('constructor'),13)
 for(let locale of ['es','en','pt','de','zh','ru','uk','sr']){
  const u=new URL(serviceInquiryHref(locale,'vivienda','Alquiler & garantías'),'https://www.nomad.com.uy')
  assert.equal(u.searchParams.get('servicio'),'vivienda');assert.equal(u.searchParams.get('tema'),'Alquiler & garantías');assert.equal(u.hash,'#consulta')
  assert.ok(!u.pathname.includes('ayuda-personalizada'))
  if(['de','zh','ru','uk','sr'].includes(locale))assert.equal(u.pathname,'/en/servicios')
 }
})
test('three intent guides have real editorial pages and reciprocal eight-language alternatives',()=>{
 for(let slug of ['mudarse','viajar','estadia-temporal']){
  const path='/uruguay/'+slug
  assert.equal(internationalPath(path),path)
  const page=internationalGuide(path);assert.ok(page)
  for(let locale of ['de','zh','ru','uk','sr']){assert.ok(page.title[locale]);assert.ok(page.intro[locale]);assert.equal(page.sections.length,3)}
  const alternates=languageUrls(path)
  for(let locale of ['es','en','pt','de','zh','ru','uk','sr'])assert.ok(alternates[locale==='zh'?'zh-Hans':locale],locale)
 }
 assert.ok(!('de' in languageUrls('/vivir/lugares/montevideo')))
})

test('a contextual enquiry opens the actual form and checks the requested service without submitting',async()=>{
 const {JSDOM}=require('jsdom'),React=require('react'),{createRoot}=require('react-dom/client')
 const Form=require('../app/[locale]/ayuda-personalizada/HelpForm.tsx').default
 const dom=new JSDOM('<div id="root"></div>',{url:'https://www.nomad.com.uy/servicios?servicio=vivienda&tema=Rental%20search#consulta'})
 global.window=dom.window;global.document=dom.window.document;global.IS_REACT_ACT_ENVIRONMENT=true
 global.requestAnimationFrame=callback=>setTimeout(callback,0);global.cancelAnimationFrame=clearTimeout
 const root=createRoot(document.getElementById('root'))
 await React.act(async()=>{root.render(React.createElement('details',null,React.createElement(Form,{i:1})))})
 await React.act(async()=>{await new Promise(resolve=>setTimeout(resolve,20))})
 assert.equal(document.querySelector('details').open,true)
 assert.equal(document.querySelector('input[name=services][value="2"]').checked,true)
 assert.match(document.querySelector('[role=status]').textContent,/Rental search/)
 assert.equal(document.querySelector('input[name=services][value="0"]').checked,false)
 await React.act(async()=>root.unmount());dom.window.close()
 delete global.window;delete global.document;delete global.requestAnimationFrame;delete global.cancelAnimationFrame;delete global.IS_REACT_ACT_ENVIRONMENT
})
