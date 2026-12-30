import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {JSDOM} from 'jsdom'
import fs from 'node:fs'
const require=createRequire(import.meta.url)
const {NextIntlClientProvider}=require('next-intl')
const {NextRequest}=require('next/server')
const {proxy}=require('../proxy.ts')
const {preferredLanguage}=require('../lib/language-preference.ts')
const {languageOptions,siteLanguages}=require('../lib/languages.ts')
const {localizeHref}=require('../lib/locale.ts')
const {internationalGuide,internationalPaths,internationalPages}=require('../lib/international/catalog.ts')
const {languageUrls,pageSeo}=require('../lib/seo.ts')
const {parseChatInput,camilaCopy,camilaSupportClosing,whatsappHref}=require('../lib/camila.ts')
const Home=require('../components/sections/home/EditorialHome.tsx').default
const Partners=require('../components/partners/PartnersContent.tsx').default
test('French selector, regional preference, routing, persistence and canonical alternate',()=>{
 assert.equal(siteLanguages.length,9)
 assert(languageOptions.some(([l,label])=>l==='fr'&&label==='Français'))
 for(const tag of ['fr-FR','fr-CA','fr-CH','fr-BE']){
  assert.equal(preferredLanguage(tag+',en;q=0.5'),'fr')
  const r=proxy(new NextRequest('https://www.nomad.com.uy/llegada?utm_source=fr',{headers:{'accept-language':tag}}))
  assert.equal(r.headers.get('location'),'https://www.nomad.com.uy/fr/llegada?utm_source=fr')
  assert.match(r.headers.get('set-cookie'),/NEXT_LOCALE=fr/)
 }
 assert.equal(localizeHref('/pt/partners?ref=123#benefits','fr'),'/fr/partners?ref=123#benefits')
 assert.equal(localizeHref('https://www.gub.uy/','fr'),'https://www.gub.uy/')
 assert.equal(localizeHref('/fr/partners','es'),'/partners')
 assert.equal(languageUrls('/partners').fr,'https://www.nomad.com.uy/fr/partners')
 assert.equal(pageSeo('/partners','fr','Partenaires','Une alliance').openGraph.locale,'fr_FR')
 assert(!languageUrls('/guias/unknown').fr)
})
test('French covers every public editorial guide and the standalone search route',()=>{
 assert(fs.existsSync(new URL('../app/fr/buscar/page.tsx',import.meta.url)))
 for(const path of internationalPaths.filter(p=>p!=='/buscar')){
  const p=internationalGuide(path)
  assert(p?.title.fr&&p?.intro.fr,path)
  assert(languageUrls(path).fr,path)
  assert(p.sections.every(s=>s.heading.fr&&s.body.fr),path)
  assert(p.links.every(l=>l.label.fr),path)
 }
 assert(internationalPages.every(p=>p.title.fr))
})
test('Home and partners render French and preserve original source links',()=>{
 const d=new JSDOM(renderToStaticMarkup(createElement(Home,{locale:'fr'}))).window.document
 assert(d.querySelector('h1')?.textContent.includes('Uruguay'))
 assert(d.querySelector('a[href="/fr/llegada"]'))
 assert(!d.body.textContent.includes('undefined'))
 const p=new JSDOM(renderToStaticMarkup(createElement(NextIntlClientProvider,{locale:'fr',messages:{},timeZone:'America/Montevideo'},createElement(Partners,{locale:'fr'})))).window.document
 assert.match(p.querySelector('#benefits')?.textContent,/Pourquoi l[’']Uruguay/)
 assert.match(p.querySelector('#catalogo')?.textContent,/services/i)
 assert(p.querySelector('a[href="mailto:info@nomad.com.uy?subject=Usuario%20de%20Tickets%20para%20partners"]'))
 assert(!p.body.textContent.includes('The detailed service catalogue'))
 assert(!p.body.textContent.includes('undefined'))
})
test('Camila can accept French without changing contact or safety boundaries',()=>{
 assert(parseChatInput({locale:'fr',message:'Comment obtenir un titre de séjour ?'}))
 assert(!parseChatInput({locale:'ja',message:'Bonjour'}))
 assert.match(camilaCopy.fr.welcome,/Camila/)
 assert.match(camilaSupportClosing.fr,/info@nomad.com.uy/)
 assert(whatsappHref('fr').startsWith('https://wa.me/59897579380?text='))
})
test('The member locale stays supported while the database French whitelist is pending',()=>{
 const {frenchAccountLocaleEnabled}=require('../lib/languages.ts')
 const {localeOf}=require('../lib/account/model.ts')
 assert.equal(localeOf('fr'),frenchAccountLocaleEnabled?'fr':'en')
 assert.equal(localizeHref('/mi-uruguay','fr'),frenchAccountLocaleEnabled?'/fr/mi-uruguay':'/en/mi-uruguay')
 const response=proxy(new NextRequest('https://www.nomad.com.uy/fr/mi-uruguay?registro=1'))
 assert.equal(new URL(response.headers.get('x-middleware-rewrite')).searchParams.get('portalLocale'),frenchAccountLocaleEnabled?'fr':'en')
})
