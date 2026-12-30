import test from 'node:test'
import assert from 'node:assert/strict'
import {NextRequest} from 'next/server'
import {preferredLanguage} from '../lib/language-preference'
import {proxy} from '../proxy'
import {localizeHref} from '../lib/locale'
import {languageUrls} from '../lib/seo'
import {internationalPaths} from '../lib/international/paths'
import {internationalGuide} from '../lib/international/catalog'
test('browser regions, q weights, excluded languages and saved choices',()=>{
 assert.equal(preferredLanguage('de-DE,de;q=0.9,en;q=0.8'),'de')
 assert.equal(preferredLanguage('zh-CN,zh;q=0.9,en;q=0.8'),'zh')
 assert.equal(preferredLanguage('fr;q=1,pt-BR;q=0.8,de;q=0.4'),'fr')
 assert.equal(preferredLanguage('de;q=0,en;q=0.5'),'en')
 assert.equal(preferredLanguage('de-DE','es'),'es')
 assert.equal(preferredLanguage('zh-CN','pt'),'pt')
 assert.equal(preferredLanguage('xx','bad'),'es')
})
test('entry redirect remembers browser, keeps query, explicit URL wins, bots can crawl Spanish',()=>{
 const req=(path:string,headers:Record<string,string>)=>new NextRequest('https://www.nomad.com.uy'+path,{headers})
 const response=proxy(req('/?utm_source=test',{'accept-language':'de-DE'}))
 assert.equal(response.headers.get('location'),'https://www.nomad.com.uy/de?utm_source=test')
 assert.match(response.headers.get('set-cookie')??'',/NEXT_LOCALE=de/)
 assert.match(response.headers.get('cache-control')??'',/no-store/)
 assert.equal(proxy(req('/',{'accept-language':'zh-CN'})).headers.get('location'),'https://www.nomad.com.uy/zh')
 assert.equal(proxy(req('/pt/llegada',{'accept-language':'de'})).headers.get('location'),null)
 assert.equal(proxy(req('/',{'accept-language':'de',cookie:'NEXT_LOCALE=es'})).headers.get('location'),null)
 assert.equal(proxy(req('/',{'accept-language':'de','user-agent':'Googlebot'})).headers.get('location'),null)
 const es=proxy(req('/es/llegada',{'accept-language':'de',cookie:'NEXT_LOCALE=zh'}))
 assert.equal(es.headers.get('location'),'https://www.nomad.com.uy/llegada')
 assert.match(es.headers.get('set-cookie')??'',/NEXT_LOCALE=es/)
})
test('new locale links do not stack prefixes and advertise only real translations',()=>{
 assert.equal(localizeHref('/de/llegada','zh'),'/zh/llegada')
 assert.equal(localizeHref('/zh/vivir','es'),'/vivir')
 assert.equal(localizeHref('https://example.com/path','de'),'https://example.com/path')
 assert.equal(localizeHref('/guias/unknown-guide','de'),'/en/guias/unknown-guide')
 assert.ok('de' in languageUrls('/llegada'))
 assert.ok(!('de' in languageUrls('/guias/unknown-guide')))
 for(const path of internationalPaths.filter(path=>path!=='/buscar')){const page=internationalGuide(path);assert.ok(page,path);assert.ok(page.title.de&&page.title.zh);assert.ok(page.sections.length || path==='/partners')}
})


test('German and Chinese queries retrieve translated residency and budget content',async()=>{
 const{rankKnowledge}=await import('../lib/camila-index')
 const{internationalPages}=await import('../lib/international/catalog')
 for(const[locale,query,expected]of [['de','Lebenshaltungskosten Uruguay','costo-de-vida-2027'],['zh','乌拉圭生活成本','costo-de-vida-2027'],['zh','乌拉圭居留申请','residencia-para-extranjeros']]as const){
  const items=internationalPages.filter(p=>internationalPaths.includes(p.path)).map(p=>({href:p.path,title:p.title[locale],summary:p.intro[locale],kind:'Guide'}))
  assert.ok(rankKnowledge(items,query).slice(0,3).some(item=>item.href.includes(expected)),query)
 }
})

test('Mi Uruguay keeps the selected native language and registration query in the unified portal',()=>{
 for(const locale of ['de','zh','ru','uk','sr']){
  const response=proxy(new NextRequest('https://www.nomad.com.uy/'+locale+'/mi-uruguay?registro=1&password=1'))
  const target=new URL(response.headers.get('x-middleware-rewrite')!)
  assert.equal(target.pathname,'/es/mi-uruguay');assert.equal(target.searchParams.get('portalLocale'),locale)
  assert.equal(target.searchParams.get('registro'),'1');assert.equal(target.searchParams.get('password'),'1')
  assert.match(response.headers.get('cache-control')??'',/no-store/)
 }
})
