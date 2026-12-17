import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import postcss from 'postcss'

// Directory cards have optional metadata, h3/h4 headings, descriptions and links.
// A child placed in column 2 creates an implicit track when mobile uses one column.
// Validate all stylesheets, including older theme layers, not just the last override.
test('directory children never create implicit grid tracks at any breakpoint',()=>{
 const offenders=[]
 for(const name of readdirSync(new URL('../app/styles/',import.meta.url)).filter(n=>n.endsWith('.css'))){
  const sheet=postcss.parse(readFileSync(new URL('../app/styles/'+name,import.meta.url),'utf8'))
  sheet.walkRules(rule=>{
   if(!rule.selector.includes('.discovery-card'))return
   rule.walkDecls(/^(grid-column|grid-row|grid-area)/,decl=>{
    if(decl.value!=='auto')offenders.push(name+': '+rule.selector+' '+decl.prop+':'+decl.value)
   })
  })
 }
 assert.deepEqual(offenders,[], 'Optional card content must not be assigned numbered grid tracks')
})
test('directory content uses normal document flow without a mobile-only fallback',()=>{
 const css=postcss.parse(readFileSync(new URL('../app/styles/roam.css',import.meta.url),'utf8'))
 let safeBase=false
 css.walkRules(rule=>{
  if(rule.parent.type==='root'&&rule.selectors.includes('.discovery-card')){
   safeBase ||= rule.nodes.some(d=>d.prop==='display'&&d.value==='block')
  }
 })
 assert(safeBase,'Card flow must be safe before any viewport-specific overrides')
})
