import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {JSDOM} from 'jsdom'
const require=createRequire(import.meta.url)
const {NextRequest}=require('next/server')
const {proxy}=require('../proxy.ts')
const {preferredLanguage}=require('../lib/language-preference.ts')
const {localizeHref}=require('../lib/locale.ts')
const {internationalGuide,internationalPaths}=require('../lib/international/catalog.ts')
const {languageUrls}=require('../lib/seo.ts')
const {parseChatInput,camilaCopy,camilaSupportClosing}=require('../lib/camila.ts')
const {rankKnowledge}=require('../lib/camila-index.ts')
const Home=require('../components/sections/home/EditorialHome.tsx').default
const guide='/vivir-en-uruguay/desde-rusia-y-bielorrusia'
const locales=['ru','uk','sr']
test('new languages detect regional tags, persist a selected language, and retain query and hash links',()=>{
 for(const locale of locales){
  assert.equal(preferredLanguage(locale+'-XX,en;q=0.8'),locale)
  const response=proxy(new NextRequest('https://www.nomad.com.uy/llegada?utm_source=test',{headers:{'accept-language':locale}}))
  assert.equal(response.headers.get('location'),'https://www.nomad.com.uy/'+locale+'/llegada?utm_source=test')
  assert.match(response.headers.get('set-cookie'),new RegExp('NEXT_LOCALE='+locale))
  assert.equal(preferredLanguage('en-US',locale),locale)
  assert.equal(localizeHref('/zh/llegada?q=test#prepare',locale),'/'+locale+'/llegada?q=test#prepare')
  assert.equal(localizeHref('https://www.gub.uy/solicitud-de-residencia',locale),'https://www.gub.uy/solicitud-de-residencia')
 }
})
test('all advertised editorial pages have native titles, sections, links and real alternate URLs',()=>{
 for(const path of internationalPaths.filter(path=>path!=='/buscar')){const p=internationalGuide(path);assert(p,path)
  for(const locale of locales){assert.match(p.title[locale],/\p{Script=Cyrillic}/u);assert(p.intro[locale]);assert(p.sections.every(s=>s.heading[locale]&&s.body[locale]));assert(p.links.every(l=>l.label[locale]));assert(languageUrls(path)[locale])}
 }
 assert(!languageUrls('/guias/unknown').ru)
 assert(!languageUrls(guide).es)
})
test('new homepages have native controls and a discoverable country guide with no missing image labels',()=>{
 for(const locale of locales){const doc=new JSDOM(renderToStaticMarkup(createElement(Home,{locale}))).window.document
  assert.match(doc.querySelector('h1').textContent,/\p{Script=Cyrillic}/u)
  assert(doc.querySelector('.ne-intro-copy a[href="/'+locale+guide+'"]'))
  for(const img of doc.querySelectorAll('img'))assert.notEqual(img.getAttribute('alt'),null)
  for(const button of doc.querySelectorAll('button'))assert(button.textContent.trim()||button.getAttribute('aria-label'))
  assert(!doc.body.textContent.includes('undefined'))
 }
})
test('Russian guide distinguishes passports, free protection and paid support with official sources',()=>{
 const p=internationalGuide(guide),section=id=>p.sections.find(s=>s.id===id)
 assert.match(section('russia').body.ru,/90/)
 assert.match(section('belarus').body.ru,/необходимость визы/)
 assert.match(section('protection').body.ru,/бесплатна/)
 assert.match(section('nomad-support').body.ru,/платное/)
 for(const id of ['russia','belarus','residency','protection','support'])assert.match(section(id).sourceHref,/^https:\/\/(www\.gub\.uy|help\.unhcr\.org)\//)
 assert(p.sections.every(s=>s.id))
})
test('Camila accepts new locales, retains real email addresses and retrieves the Russian relocation guide',()=>{
 for(const locale of locales){assert(parseChatInput({locale,message:'Уругвай'}));assert(camilaCopy[locale].welcome);assert(camilaSupportClosing[locale].includes('info@nomad.com.uy'))}
 const p=internationalGuide(guide)
 assert.equal(rankKnowledge([{href:guide,title:p.title.ru,summary:p.intro.ru,kind:'NomadUY'}],'переезд Россия Беларусь')[0]?.href,guide)
})
