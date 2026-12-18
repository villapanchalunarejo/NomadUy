// One-time static translation. No credentials or visitor data are written to disk.
// Public copy only; uses public Google Translate responses to prepare static assets.
// Review all generated content. Never use this script for private visitor data.
import fs from 'node:fs'
import ts from 'typescript'

const targets=['ru','uk','sr']
const files=[
 'components/sections/home/EditorialHome.tsx','lib/account/copy.ts','lib/account/interests.ts',
 'components/photos/TopicPhoto.tsx','components/layout/EditorialFooter.tsx','components/NomadContact.tsx',
 'lib/camila.ts','lib/camila-links.ts','components/support/Camila.tsx','app/api/camila/route.ts',
]
const edits=[],sources=new Map()
function add(text,source='en'){const key=source+'|'+text;sources.set(key,{text,source});return key}
function values(node){
 if(ts.isStringLiteral(node)||ts.isNoSubstitutionTemplateLiteral(node))return node.text
 if(ts.isArrayLiteralExpression(node))return node.elements.map(values)
 if(ts.isObjectLiteralExpression(node))return Object.fromEntries(node.properties.filter(ts.isPropertyAssignment).map(p=>[p.name.text,values(p.initializer)]))
 throw new Error('Non-static translation value: '+node.getText().slice(0,50))
}
function strings(v){return typeof v==='string'?[v]:Array.isArray(v)?v.flatMap(strings):Object.values(v).flatMap(strings)}
for(const file of files){
 const text=fs.readFileSync(file,'utf8'),ast=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
 function visit(n){
  if(ts.isArrayLiteralExpression(n)&&n.elements.length===5&&n.elements.every(ts.isStringLiteral)&&/[\u3400-\u9fff]/.test(n.elements[4].text)){
   edits.push({file,start:n.end-1,end:n.end-1,keys:targets.map(()=>add(n.elements[1].text)),kind:'array'});return
  }
  if(ts.isObjectLiteralExpression(n)){
   const en=n.properties.find(p=>ts.isPropertyAssignment(p)&&p.name.text==='en')
   const de=n.properties.some(p=>ts.isPropertyAssignment(p)&&p.name.text==='de')
   const zh=n.properties.some(p=>ts.isPropertyAssignment(p)&&p.name.text==='zh')
   if(en&&de&&zh){const v=values(en.initializer);strings(v).forEach(s=>add(s));edits.push({file,start:n.end-1,end:n.end-1,kind:'object',value:v,comma:/,\s*$/.test(text.slice(n.pos,n.end-1))?'':','});return}
  }
  ts.forEachChild(n,visit)
 }
 visit(ast)
}
const pages=JSON.parse(fs.readFileSync('lib/international/pages.json','utf8'))
function collect(v){if(v&&typeof v==='object'){if(typeof v.de==='string'&&typeof v.zh==='string')add(v.de,'de');else Object.values(v).forEach(collect)}}
collect(pages)
const photos=JSON.parse(fs.readFileSync('lib/editorial-photos.json','utf8'))
photos.forEach(p=>add(p.labels[1]))
const extras=JSON.parse(fs.readFileSync('lib/international/eastern-ui-source.json','utf8'))
strings(extras).forEach(s=>add(s))
const cacheFile='../.tools/eastern-translations.json'
const cache=fs.existsSync(cacheFile)?JSON.parse(fs.readFileSync(cacheFile,'utf8')):{}
const pending=[...sources].filter(([key])=>!cache[key])
async function translateBatch(batch,locale){
 const q=batch.map(([,v],i)=>'[['+String(i).padStart(4,'0')+']]\n'+v.text).join('\n')
 const url=new URL('https://translate.googleapis.com/translate_a/single')
 for(const[k,v]of Object.entries({client:'gtx',sl:batch[0][1].source,tl:locale,dt:'t',q}))url.searchParams.set(k,v)
 const response=await fetch(url,{signal:AbortSignal.timeout(60000)})
 if(!response.ok)throw new Error('Translation HTTP '+response.status)
 const result=await response.json(),text=result[0].map(x=>x[0]??'').join('')
 const rows=[...text.matchAll(/\[{1,2}\s*(\d{4})\s*\]{1,2}([\s\S]*?)(?=\[{1,2}\s*\d{4}\s*\]{1,2}|$)/g)]
 if(rows.length!==batch.length){console.log({locale,count:rows.length,expected:batch.length,translated:text.slice(0,1000)});throw new Error('Translation boundary mismatch')}
 return rows.map(([,,t],i)=>{if(Number(rows[i][1])!==i||!t.trim())throw new Error('Invalid row');return t.trim()})
}
for(const source of ['en','de']){
 const group=pending.filter(([,v])=>v.source===source)
 for(let i=0;i<group.length;i+=10){
  const batch=group.slice(i,i+10)
  const translated=await Promise.all(targets.map(l=>translateBatch(batch,l)))
  for(let n=0;n<batch.length;n++)cache[batch[n][0]]=Object.fromEntries(targets.map((l,j)=>[l,translated[j][n]]))
  fs.writeFileSync(cacheFile,JSON.stringify(cache,null,2)+'\n')
  console.log('Translated '+source+' '+Math.min(i+10,group.length)+' / '+group.length+' strings')
 }
}
const tr=(s,l,source='en')=>{const v=cache[source+'|'+s]?.[l];if(!v)throw new Error('Missing static translation');return v}
const translate=(v,l)=>typeof v==='string'?tr(v,l):Array.isArray(v)?v.map(x=>translate(x,l)):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,translate(x,l)]))
for(const file of files){let text=fs.readFileSync(file,'utf8');for(const e of edits.filter(e=>e.file===file).sort((a,b)=>b.start-a.start)){
 const insert=e.kind==='array'?','+targets.map(l=>JSON.stringify(cache[e.keys[0]][l])).join(','):e.comma+targets.map(l=>l+':'+JSON.stringify(translate(e.value,l))).join(',')
 text=text.slice(0,e.start)+insert+text.slice(e.end)
 }fs.writeFileSync(file,text)}
function extend(v){if(v&&typeof v==='object'){if(typeof v.de==='string'&&typeof v.zh==='string')targets.forEach(l=>v[l]=tr(v.de,l,'de'));else Object.values(v).forEach(extend)}}
extend(pages);fs.writeFileSync('lib/international/pages.json',JSON.stringify(pages,null,2)+'\n')
photos.forEach(p=>{if(p.labels.length===5)targets.forEach(l=>p.labels.push(tr(p.labels[1],l)))});fs.writeFileSync('lib/editorial-photos.json',JSON.stringify(photos,null,2)+'\n')
fs.writeFileSync('lib/international/eastern-ui.json',JSON.stringify(Object.fromEntries(targets.map(l=>[l,translate(extras,l)])),null,2)+'\n')
console.log('Saved static page and interface translations; review before publishing.')
