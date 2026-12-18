import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createElement,act} from 'react'
import {createRoot} from 'react-dom/client'
import {JSDOM} from 'jsdom'
const require=createRequire(import.meta.url)
const {FavoritesProvider,useFavorites}=require('../components/planner/Favorites.tsx')
const item={href:'/guias/legal-visas',title:'Residence',kind:'Guide'}
function Probe(){const f=useFavorites();return createElement('div',null,createElement('output',null,JSON.stringify({items:f.items,ready:f.ready,error:f.error})),createElement('button',{disabled:!f.ready,onClick:()=>f.toggle(item)},'Save'))}
test('member saves go to their own account; guest favourites are never silently merged or replaced',async()=>{
 const dom=new JSDOM('<div id="root"></div>',{url:'https://www.nomad.com.uy/guias'})
 const previous={window:globalThis.window,document:globalThis.document,localStorage:globalThis.localStorage,fetch:globalThis.fetch,act:globalThis.IS_REACT_ACT_ENVIRONMENT}
 globalThis.window=dom.window;globalThis.document=dom.window.document;globalThis.localStorage=dom.window.localStorage;globalThis.IS_REACT_ACT_ENVIRONMENT=true
 const guest=[{href:'/comunidad',title:'Guest bookmark',kind:'Guide'}];localStorage.setItem('nomaduy-favorites-v1',JSON.stringify(guest))
 let owner='member-a';const calls=[]
 globalThis.fetch=async(url,options)=>{if(!options?.method)return new Response(JSON.stringify({userId:owner,favorites:[]}));calls.push({url,data:JSON.parse(options.body)});return new Response(JSON.stringify({ok:true}))}
 const root=createRoot(document.getElementById('root')),snapshot=()=>JSON.parse(document.querySelector('output').textContent)
 try{
  await act(async()=>root.render(createElement(FavoritesProvider,null,createElement(Probe))))
  assert.deepEqual(snapshot().items,[])
  await act(async()=>document.querySelector('button').click())
  assert.equal(calls[0].url,'/api/account/favorite');assert.equal(calls[0].data.expectedUserId,'member-a');assert.equal(calls[0].data.save,true)
  assert.deepEqual(snapshot().items,[item]);assert.deepEqual(JSON.parse(localStorage.getItem('nomaduy-favorites-v1')),guest)
  owner='member-b';await act(async()=>window.dispatchEvent(new window.Event('nomad:account')))
  assert.deepEqual(snapshot().items,[])
  owner=null;await act(async()=>window.dispatchEvent(new window.Event('nomad:account')))
  assert.deepEqual(snapshot().items,guest)
 }finally{await act(async()=>root.unmount());globalThis.window=previous.window;globalThis.document=previous.document;Object.defineProperty(globalThis,'localStorage',{configurable:true,value:previous.localStorage});globalThis.fetch=previous.fetch;globalThis.IS_REACT_ACT_ENVIRONMENT=previous.act;dom.window.close()}
})
