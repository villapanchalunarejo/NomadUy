import photos from './editorial-photos.json'
import {guidePhotoName} from './guide-photos'
export const storyPhotos=photos
export const photoLanguage=(locale:string)=>Math.max(0,['es','en','pt','de','zh'].indexOf(locale))
export function photoForTopic(topic:string){
 const curated=guidePhotoName(topic)
 if(curated)return photos.find(p=>p.name===curated)!
 const key=topic.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 for(const name of ['piriapolis','colonia','lunarejo','montevideo','punta-diablo','la-paloma']){if(key.includes(name))return photos.find(p=>p.name===name)!}
 let names=['colonia','piriapolis','la-paloma','montevideo','lunarejo','punta-diablo']
 if(/aloj|viviend|casa|apart|rental|housing|coliving|quedarte/.test(key))names=['vivienda','montevideo','colonia']
 else if(/cowork|trabaj|empleo|work|empren|business|corpor|softlanding/.test(key))names=['cowork','cowork-planta','telefono']
 else if(/idioma|estudi|educa|learn|taller|ceramic|colegio/.test(key))names=['taller','centro']
 else if(/transpor|auto|llegada|viajar|bus|car|arriv/.test(key))names=['bus','montevideo','telefono']
 else if(/chip|esim|telefon|conect/.test(key))names=['telefono']
 else if(/cafe|comida|food|delivery|asado|sabores|gastronom/.test(key))names=['cafe','asado']
 else if(/comunidad|social|gente|evento|cultura|agenda|espectac|mate/.test(key))names=['candombe','cafe','asado','taller']
 else if(/norte|rural|natur|sender|trek|lunarejo/.test(key))names=['lunarejo']
 else if(/rocha|playa|turis|explora|conocer/.test(key))names=['punta-diablo','la-paloma','piriapolis']
 else if(/salud|ayuda|recurso|legal|residen|tramite|banco|finanza|servicio/.test(key))names=['centro','montevideo']
 const sum=Array.from(key).reduce((s,c)=>s+c.charCodeAt(0),0)
 return photos.find(p=>p.name===names[sum%names.length])??photos[0]
}
