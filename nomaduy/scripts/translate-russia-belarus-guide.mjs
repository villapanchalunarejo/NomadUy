// One-time translation of the public, source-checked Russian article.
import fs from 'node:fs'
const path='lib/international/russia-belarus.ru.json'
const guide=JSON.parse(fs.readFileSync(path,'utf8')),nodes=[]
function collect(v){if(v&&typeof v==='object'){if(typeof v.ru==='string')nodes.push(v);else Object.values(v).forEach(collect)}}
collect(guide)
for(const locale of ['de','zh','uk','sr']){
 for(let i=0;i<nodes.length;i+=3){
  const batch=nodes.slice(i,i+3),url=new URL('https://translate.googleapis.com/translate_a/single')
  const q=batch.map((n,j)=>'[['+String(j).padStart(4,'0')+']]\n'+n.ru).join('\n')
  for(const[k,v]of Object.entries({client:'gtx',sl:'ru',tl:locale,dt:'t',q}))url.searchParams.set(k,v)
  const r=await fetch(url,{signal:AbortSignal.timeout(60000)});if(!r.ok)throw new Error('Translation HTTP '+r.status)
  const text=(await r.json())[0].map(x=>x[0]??'').join('')
  const rows=[...text.matchAll(/\[{1,2}\s*(\d{4})\s*\]{1,2}([\s\S]*?)(?=\[{1,2}\s*\d{4}\s*\]{1,2}|$)/g)]
  if(rows.length!==batch.length)throw new Error('Guide boundary mismatch')
  rows.forEach(([,,t],j)=>{if(!t.trim()||Number(rows[j][1])!==j)throw new Error('Invalid guide translation');batch[j][locale]=t.trim()})
 }
 console.log('Guide translated: '+locale)
}
const pages=JSON.parse(fs.readFileSync('lib/international/pages.json','utf8'))
fs.writeFileSync('lib/international/pages.json',JSON.stringify([...pages.filter(p=>p.path!==guide.path),guide],null,2)+'\n')
