// Run with: node --import ./node_modules/tsx/dist/loader.mjs scripts/export-guide-doodles.mjs
import fs from 'node:fs'
import {createRequire} from 'node:module'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import sharp from 'sharp'
const require=createRequire(import.meta.url)
const Doodle=require('../components/illustrations/GuideDoodle.tsx').default
const {guideDoodles,guideDoodle}=require('../lib/guide-doodles.ts')
fs.mkdirSync('public/illustrations/guides',{recursive:true})
const cells=[]
for(const [i,slug] of [...Object.keys(guideDoodles),'home-work','home-community'].entries()){
 const {color}=guideDoodle(slug)
 const html=renderToStaticMarkup(createElement(Doodle,{topic:slug}))
 let svg=html.match(/<svg[\s\S]*<\/svg>/)[0]
  .replace('viewBox=','xmlns="http://www.w3.org/2000/svg" color="#202945" viewBox=')
  .replaceAll('var(--doodle-accent)',color).replace(/style="[^"]*"/,'')
 svg=svg.replace(/(<svg[^>]*>)/,'$1<rect x="2" y="2" width="236" height="186" rx="28" fill="'+color+'" stroke="none"/>')
 fs.writeFileSync('public/illustrations/guides/'+slug+'.svg',svg+'\n')
 cells.push('<g transform="translate('+(i%6)*240+' '+Math.floor(i/6)*225+')">'+svg.replace('<svg ','<svg x="0" y="0" width="230" height="185" ')+'<text x="8" y="208" font-family="Arial" font-size="11" fill="#202945">'+slug+'</text></g>')
}
const sheet='<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="'+Math.ceil(cells.length/6)*225+'"><rect width="100%" height="100%" fill="#fff9ee"/>'+cells.join('')+'</svg>'
await sharp(Buffer.from(sheet)).png().toFile('public/illustrations/guide-doodles-preview.png')
console.log('Exported '+cells.length+' original SVG illustrations and preview.')
