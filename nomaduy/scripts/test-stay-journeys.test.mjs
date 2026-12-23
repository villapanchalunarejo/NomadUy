import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createElement,act} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {createRoot} from 'react-dom/client'
import {JSDOM} from 'jsdom'
const require=createRequire(import.meta.url)
const {NextIntlClientProvider}=require('next-intl')
const {stayGuides,stayResources,stayPath}=require('../lib/stay-guides.ts')
const {localizeHref}=require('../lib/locale.ts')
const {internationalPaths}=require('../lib/international/paths.ts')
const {pageSeo}=require('../lib/seo.ts')
const {parseStayContext,readStayContext,splitStayProfile,suggestedStayGuides}=require('../lib/account/stay-context.ts')
const {profileInput}=require('../lib/account/model.ts')
const Content=require('../components/stays/StayGuideContent.tsx').default
const Account=require('../components/account/Account.tsx').default
const locales=['es','en','pt','de','zh','ru','uk','sr']
test('four distinct paths have native content, working locale routes and reciprocal metadata',()=>{
 assert.equal(stayGuides.length,4)
 for(const l of locales){let titles=new Set();for(const g of stayGuides){
  assert.ok(g.title[l]&&g.intro[l]);assert.ok(g.sections.length>=4)
  assert.ok(internationalPaths.includes(stayPath(g.slug)))
  assert.equal(localizeHref(stayPath(g.slug),l),(l==='es'?'':'/'+l)+stayPath(g.slug))
  for(const s of g.sections){assert.ok(s.title[l]&&s.body[l]);for(const key of s.links)assert.ok(stayResources[key]?.label[l])}
  const seo=pageSeo(stayPath(g.slug),l,'fallback','fallback')
  assert.equal(seo.title,g.title[l]+' — NomadUY');assert.equal(Object.keys(seo.alternates.languages).length,9);titles.add(seo.title)
 }assert.equal(titles.size,4)}
})
test('all 32 guide editions render useful content, registration context and real sources',()=>{
 for(const l of locales)for(const g of stayGuides){
  const html=renderToStaticMarkup(createElement(NextIntlClientProvider,{locale:l,messages:{},timeZone:'UTC'},createElement(Content,{guide:g,locale:l})))
  const dom=new JSDOM(html),d=dom.window.document
  assert.equal(d.querySelectorAll('.stay-section').length,4)
  assert.equal(d.querySelectorAll('.stay-section[open]').length,1)
  assert.ok([...d.querySelectorAll('a[href]')].some(a=>{const u=new URL(a.getAttribute('href'),'https://www.nomad.com.uy');return u.searchParams.get('registro')==='1'&&u.searchParams.get('recorrido')===g.slug}))
  for(const a of d.querySelectorAll('a[href^="#"]'))assert.ok(d.querySelector(a.getAttribute('href')),a.href)
  assert.ok(!d.querySelector('a[href="undefined"]'))
  if(g.slug==='asignacion-internacional')assert.ok(d.querySelector('a[href*="departamento-inmunidades-privilegios"]'))
  dom.window.close()
 }
})
test('stay preferences are optional, validated and excluded from profile table writes',()=>{
 assert.deepEqual(readStayContext({}),{stay_stage:'',stay_duration:'',stay_reason:''})
 assert.equal(parseStayContext({stay_reason:'administrator'}),null)
 assert.equal(parseStayContext({stay_duration:999}),null)
 const p={first_name:'Test',last_name:'Member',language:'es',interests:[],newsletter:false,stay_stage:'already',stay_duration:'1-3-years',stay_reason:'assignment'}
 const parsed=profileInput(p);assert.ok(parsed);assert.equal(parsed.stay_reason,'assignment')
 const {stored,context}=splitStayProfile(parsed)
 assert.ok(!('stay_reason' in stored));assert.ok(!('stay_duration' in stored));assert.ok(!('stay_stage' in stored));assert.equal(stored.first_name,'Test');assert.equal(context.stay_reason,'assignment')
 assert.deepEqual(suggestedStayGuides(context),['asignacion-internacional','expats-en-uruguay'])
 assert.deepEqual(suggestedStayGuides({stay_reason:'remote',stay_duration:'3-6-months'}),['nomadas-digitales','estadia-temporal'])
})
test('member can edit stay preferences, save them and see the relevant guides after reloading',async()=>{
 const dom=new JSDOM('<div id="root"></div>',{url:'https://www.nomad.com.uy/mi-uruguay'})
 const prev={window:global.window,document:global.document,fetch:global.fetch,act:global.IS_REACT_ACT_ENVIRONMENT}
 global.window=dom.window;global.document=dom.window.document;global.IS_REACT_ACT_ENVIRONMENT=true
 const state={ready:true,user:{id:'test-member',email:'test@example.com'},profile:{first_name:'Test',last_name:'Member',phone:'',country:'',city:'',arrival_date:'',language:'es',interests:[],newsletter:false},favorites:[],records:[],requests:[]}
 let saved
 global.fetch=async(url,options)=>{if(options?.method){saved=JSON.parse(options.body).profile;state.profile=profileInput(saved);return new Response(JSON.stringify({ok:true}))}return new Response(JSON.stringify(state))}
 let root=createRoot(document.getElementById('root'))
 const mount=()=>act(async()=>root.render(createElement(Account,{locale:'es',enabled:true,interests:[]})))
 try{
  await mount()
  await act(async()=>[...document.querySelectorAll('button')].find(b=>b.textContent==='Mi perfil').click())
  for(const[name,value]of [['stay_stage','already'],['stay_duration','1-3-years'],['stay_reason','assignment']]){
   const input=document.querySelector('select[name='+name+']');assert.ok(input)
   await act(async()=>{input.value=value;input.dispatchEvent(new dom.window.Event('change',{bubbles:true}))})
  }
  await act(async()=>document.querySelector('select[name=stay_reason]').closest('form').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true})))
  assert.equal(saved.stay_reason,'assignment');assert.equal(saved.stay_stage,'already');assert.equal(saved.stay_duration,'1-3-years')
  await act(async()=>root.unmount());root=createRoot(document.getElementById('root'));await mount()
  const links=[...document.querySelectorAll('.account-stay-recommendations a')].map(a=>a.getAttribute('href'))
  assert.deepEqual(links,['/uruguay/asignacion-internacional','/uruguay/expats-en-uruguay'])
 }finally{await act(async()=>root.unmount());dom.window.close();global.window=prev.window;global.document=prev.document;global.fetch=prev.fetch;global.IS_REACT_ACT_ENVIRONMENT=prev.act}
})
