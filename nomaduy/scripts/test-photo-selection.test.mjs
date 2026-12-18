import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
const require=createRequire(import.meta.url)
const {photoForTopic,topicPhotos,storyPhotos}=require('../lib/photo-story.ts')
const {guidePhotos}=require('../lib/guide-photos.ts')
test('photos are selected by exact topic, never guessed from partial words or a hash',()=>{
 assert.equal(photoForTopic('unknown topic'),undefined)
 assert.equal(photoForTopic('/mi-uruguay'),undefined)
 assert.equal(photoForTopic('alojamiento'),undefined,'Do not duplicate the housing hero in the accommodation directory')
 assert.equal(photoForTopic('culture business food random'),undefined)
 assert.equal(photoForTopic('mate-uruguayo')?.name,'mate')
 assert.equal(photoForTopic('finanzas')?.name,'banco')
 assert.equal(photoForTopic('futbol-uruguayo')?.name,'centenario')
 assert.equal(photoForTopic('sin-auto')?.name,'terminal-colonia')
 for(const locale of ['es','en','pt','de','zh'])
  assert.equal(photoForTopic('/'+locale+'/estudiar?x=1')?.name,'udelar-tacuarembo')
})
test('every selected asset has a real local photograph, source and licence',()=>{
 const names=[...Object.values(topicPhotos),...Object.values(guidePhotos)]
 for(const name of names){
  const photo=storyPhotos.find(p=>p.name===name);assert(photo,name)
  assert(existsSync(new URL('../public/images/editorial/'+name+'.jpg',import.meta.url)),name)
  assert(photo.author&&photo.license&&photo.licenseUrl&&photo.source,name)
  assert.equal(photo.labels.length,8)
  assert(photo.labels.every(Boolean))
 }
 const hashes=storyPhotos.map(p=>createHash('sha256').update(readFileSync(new URL('../public/images/editorial/'+p.name+'.jpg',import.meta.url))).digest('hex'))
 assert.equal(new Set(hashes).size,hashes.length,'Renamed copies are still repeated photographs')
})
test('main page photo roles do not reuse the same image within a page',()=>{
 const sets=[
  ['home-arrival','home-living','home-discover','home-work','home-community','home-plan','home-support','piriapolis','colonia','lunarejo','punta-diablo','montevideo','la-paloma'],
  ['/llegada','arrival-before','arrival-48h','arrival-month'],
  ['/comunidad','conocer-gente','espectaculos'],
  ['/servicios','nomaduy','mudanza','casa','profesion','finanzas','vida-diaria','movilidad'],
 ]
 for(const set of sets){const names=set.map(topic=>{const photo=photoForTopic(topic);assert(photo,topic);return photo.name});assert.equal(new Set(names).size,names.length,set.join(', '))}
 assert.equal(new Set(Object.values(guidePhotos)).size,Object.values(guidePhotos).length,'Guide covers remain distinct')
})

