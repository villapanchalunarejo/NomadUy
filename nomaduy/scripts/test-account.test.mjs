import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement,act} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {JSDOM} from 'jsdom'
import {createRoot} from 'react-dom/client'
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)
const Account=require('../components/account/Account.tsx').default
const {profileInput,recordInput,safePrivateURL,guidePDF}=require('../lib/account/model.ts')
const {localizeHref}=require('../lib/locale.ts')
const {accountPath}=require('../lib/account/copy.ts')
const profile={first_name:'Test',last_name:'Member',phone:'',country:'',city:'',arrival_date:'',language:'es',interests:['housing'],newsletter:false}
const interests=[{id:'housing',label:'Vivienda'},{id:'nature',label:'Naturaleza'}]
test('disabled registration is honest, collects nothing and exposes no private records',()=>{
 for(const locale of ['es','en','pt','de','zh','ru','uk','sr']){
  const html=renderToStaticMarkup(createElement(Account,{locale,enabled:false,interests,initialMode:'signup'}))
  const doc=new JSDOM(html).window.document
  assert(doc.querySelector('fieldset[disabled]'))
  assert.equal(doc.querySelectorAll('input[name=interests]').length,2)
  assert(doc.querySelector('input[type=password][minlength="12"]'))
  assert.equal(doc.querySelectorAll('.account-records').length,0)
  assert(doc.querySelector('a[href^="https://chat.whatsapp.com/"]'))
  assert.equal(doc.querySelector('a[download]').getAttribute('href'),guidePDF(locale))
  assert(!doc.querySelector('a[href="javascript:alert(1)"]'))
 }
})
test('account routes preserve all eight languages without adding private data to links',()=>{
 for(const locale of ['es','en','pt','de','zh','ru','uk','sr'])for(const path of ['/cuenta','/registro','/mi-uruguay'])
  assert.equal(localizeHref(path,locale),(locale==='es'?'':'/'+locale)+path)
})
test('registration and sign-in share Mi Uruguay in every language',()=>{
 for(const locale of ['es','en','pt','de','zh','ru','uk','sr']){const prefix=locale==='es'?'':'/'+locale;assert.equal(accountPath(locale),prefix+'/mi-uruguay');assert.equal(accountPath(locale,'/cuenta'),prefix+'/mi-uruguay');assert.equal(accountPath(locale,'/registro'),prefix+'/mi-uruguay?registro=1')}
})
test('private records reject script links, credentials, invalid dates and oversized interests',()=>{
 assert.equal(safePrivateURL('javascript:alert(1)'),null)
 assert.equal(safePrivateURL('https://user:password@example.com'),null)
 assert.equal(profileInput({...profile,arrival_date:'2027-02-30'}),null)
 assert.equal(profileInput({...profile,interests:Array(31).fill('housing')}),null)
 assert.equal(recordInput({id:'x',kind:'housing',data:{title:'Home',url:'data:text/html,hello'}}),null)
 assert.equal(recordInput({id:'x',kind:'housing',data:{title:'Home',url:'https://example.com'}})?.data.url,'https://example.com/')
})
test('member can edit interests and send a request; failed email is not reported as delivered',async()=>{
 const dom=new JSDOM('<div id="root"></div>',{url:'https://www.nomad.com.uy/cuenta'})
 const previous={window:globalThis.window,document:globalThis.document,navigator:globalThis.navigator,fetch:globalThis.fetch,act:globalThis.IS_REACT_ACT_ENVIRONMENT}
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:dom.window.navigator})
 globalThis.window=dom.window;globalThis.document=dom.window.document;globalThis.IS_REACT_ACT_ENVIRONMENT=true
 const posts=[]
 const state={ready:true,user:{id:'member-one',email:'test@example.com'},profile,favorites:[],records:[],requests:[]}
 globalThis.fetch=async(url,options)=>{
  if(!options?.method)return new Response(JSON.stringify(state))
  const data=JSON.parse(options.body);posts.push({url,data})
  if(url.endsWith('/profile'))state.profile=data.profile
  return new Response(JSON.stringify(url.endsWith('/request')?{ok:true,id:'request-one',notificationSent:false}:{ok:true}))
 }
 const root=createRoot(document.getElementById('root'))
 const click=async label=>{const button=[...document.querySelectorAll('button')].find(b=>b.textContent===label);assert(button,label);await act(async()=>button.click())}
 try{
  await act(async()=>root.render(createElement(Account,{locale:'es',enabled:true,interests})))
  await click('Mi perfil')
  const checkbox=document.querySelector('input[value=nature]')
  await act(async()=>checkbox.click())
  const form=checkbox.closest('form')
  await act(async()=>form.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true})))
  assert.deepEqual(posts.at(-1).data.profile.interests,['housing','nature'])
  assert.equal(posts.at(-1).data.expectedUserId,'member-one')
  await click('Servicios y solicitudes')
  const service=document.querySelector('form input'),message=document.querySelector('form textarea')
  const setter=Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value').set
  const textareaSetter=Object.getOwnPropertyDescriptor(dom.window.HTMLTextAreaElement.prototype,'value').set
  // React's input delegation in this DOM has no native browser input pipeline:
  // invoke the controlled onChange through the element's React props.
  const change=(node,value)=>{(node.tagName==='TEXTAREA'?textareaSetter:setter).call(node,value);const key=Object.keys(node).find(k=>k.startsWith('__reactProps$'));node[key].onChange({target:{value}})}
  await act(async()=>{change(service,'Residencia');change(message,'Necesito una consulta')})
  await act(async()=>service.closest('form').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true})))
  assert.equal(posts.at(-1).data.service,'Residencia')
  assert.match(document.querySelector('[role=status]').textContent,/No pudimos confirmar/)
  assert.match(document.querySelector('[role=status]').textContent,/request-one/)
  await click('Cerrar sesión')
  assert.equal(document.querySelector('.account-member-heading'),null)
 }finally{
  await act(async()=>root.unmount());dom.window.close()
  globalThis.window=previous.window;globalThis.document=previous.document;globalThis.fetch=previous.fetch;globalThis.IS_REACT_ACT_ENVIRONMENT=previous.act
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:previous.navigator})
 }
})


test('only retail prices survive projection and changed or withdrawn offers require a new selection',async()=>{
 const {publicOffers,currentOffer,offerLabel}=await import('../lib/account/catalog.ts')
 const row={id:'COO01',name:'Primera entrevista y presupuesto 30 min',area:'Coordinación',unit:'Caso',price:40,currency:'USD',cost:1,offers:[{provider:'private'}],note:'internal'}
 const [item]=publicOffers([row])
 assert.deepEqual(item,{id:row.id,name:row.name,area:row.area,unit:'Caso',price:40})
 assert.equal(offerLabel(item,'A cotizar'),'COORDINACIÓN: '+row.name+' · USD 40 / Caso')
 assert.equal(currentOffer([item],row),item)
 assert.equal(currentOffer([item],{...item,price:1}),undefined)
 assert.equal(currentOffer([],item),undefined)
 assert.throws(()=>publicOffers([{...row,currency:'UYU'}]))
 assert.throws(()=>publicOffers([row,row]))
 assert.equal(offerLabel(publicOffers([{...row,price:undefined}])[0],'A cotizar'),'COORDINACIÓN: '+row.name+' · A cotizar / Caso')
})

test('journal keeps dates, service contact details and coordinates while rejecting unsafe entries',async()=>{
 const {recordInput}=await import('../lib/account/model.ts')
 const entry={id:'journal-test',kind:'note',data:{title:'Peluquería',journalType:'service',date:'2026-12-18',address:'18 de Julio 1000',phone:'+59812345678',instagram:'https://www.instagram.com/example',latitude:-34.9,longitude:-56.2}}
 const saved=recordInput(entry)
 assert.equal(saved.data.address,entry.data.address)
 assert.equal(saved.data.latitude,-34.9)
 assert.equal(recordInput({...entry,data:{...entry.data,date:''}}),null)
 assert.equal(recordInput({...entry,data:{...entry.data,latitude:NaN}}),null)
 assert.equal(recordInput({...entry,data:{...entry.data,instagram:'javascript:alert(1)'}}),null)
})
