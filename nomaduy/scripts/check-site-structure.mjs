import assert from 'node:assert/strict'
const base=process.argv[2]||'http://localhost:3014'
const locales=['es','en','pt','de','zh','ru','uk','sr']
const primary=['/llegada','/vivir','/conocer-uruguay','/comunidad','/servicios','/guias']
const cases=locales.flatMap(locale=>['/','/vivir','/servicios','/mi-uruguay','/buscar?q=Uruguay','/llegada','/guias'].map(path=>({locale,path})))
let checked=0
for(let offset=0;offset<cases.length;offset+=4){
 await Promise.all(cases.slice(offset,offset+4).map(async({locale,path})=>{
  const r=await fetch(base+'/'+locale+(path==='/'?'':path),{headers:{'Accept-Language':locale},signal:AbortSignal.timeout(90000)})
  assert.equal(r.status,200,`${locale}${path}: HTTP ${r.status}`)
  const html=await r.text(),prefix=locale==='es'?'':'/'+locale
  assert.ok(html.includes(`action="${prefix}/buscar"`),`${locale}${path}: public search action`)
  const footer=html.match(/<nav class="nf-topics"[^>]*>([\s\S]*?)<\/nav>/)?.[1]
  assert.ok(footer,`${locale}${path}: shared footer navigation`)
  const hrefs=[...footer.matchAll(/href="([^"]+)"/g)].map(m=>m[1])
  assert.deepEqual(hrefs,primary.map(p=>prefix+p),`${locale}${path}: six topics, Guides last`)
  if(path==='/'){
   assert.equal((html.match(/class="ne-topic-row"/g)||[]).length,6,`${locale}: six homepage categories`)
   assert.ok(html.includes('id="stage-title"')&&html.includes('id="tools-title"'),`${locale}: stages and tools`)
   assert.ok(!html.includes('class="relocation-questions"'),`${locale}: no duplicate homepage index`)
  }
  if(path==='/vivir')assert.ok(html.includes('id="vivienda"')&&html.includes('id="comparar-lugares"'),`${locale}: housing path and comparison`)
  if(path==='/mi-uruguay')assert.ok(!html.includes('class="planner-tabs"')&&!html.includes('id="plan"'),`${locale}: personal portal separated from public tools`)
  if(path==='/servicios')assert.ok(html.includes('id="service-process-title"')&&html.includes('id="service-results"'),`${locale}: service journey and directory`)
  checked++
 }))
 console.log(`${checked}/${cases.length} pages verified`)
}
console.log(`PASS: ${checked} pages, eight languages, shared navigation and public search`)
