import photos from './editorial-photos.json'
import {guidePhotoName} from './guide-photos'
export const storyPhotos=photos
export const photoLanguage=(locale:string)=>Math.max(0,['es','en','pt','de','zh','ru','uk','sr','fr'].indexOf(locale))
/** Editorial choices are explicit and language-independent. No random or keyword fallback. */
export const topicPhotos:Record<string,string>={
 '/vivir-en-uruguay/desde-rusia-y-bielorrusia':'llegada',
 '/llegada':'llegada','/vivir':'vivienda','/trabajo':'cowork',
 '/estudiar':'udelar-tacuarembo','/emprender':'cowork-planta','/corporaciones':'contratos',
 '/comunidad':'mercado-ferrando','/conocer-uruguay':'quebrada','/explora':'cabo-polonio',
 '/recursos':'presupuesto','/servicios':'mudanza','/ayuda-personalizada':'documentos',
 '/vivir/salud':'salud','/uruguay/viajar':'puerto','/uruguay/estadia-temporal':'vivienda','/uruguay/mudarse':'mudanza',
 'cafes':'cafe','sin-auto':'terminal-colonia','un-sabado':'mercado-ferrando',
 'agenda-interior':'mercedes','cursos-y-talleres':'taller',
 'conocer-gente':'encuentro','mate-uruguayo':'mate','futbol-uruguayo':'centenario','curiosidades':'frontera-brasil',
 'carnaval-montevideo':'carnaval','basquet-uruguay':'basquet',
 'delivery':'mercado-interior','coworks':'cowork-planta','directorio':'contratos',
 'espectaculos':'carnaval','nomaduy':'documentos','mudanza':'llegada','casa':'familia',
 'profesion':'cowork','finanzas':'banco','vida-diaria':'feria','movilidad':'taxi',
 'plan-vivienda':'presupuesto','softlanding':'contratos',
 'arrival-before':'documentos','arrival-48h':'telefono','arrival-month':'contratos',
 'home-arrival':'desde-eeuu','home-living':'vivienda','home-discover':'puerto',
 'home-work':'cowork','home-community':'encuentro','home-plan':'presupuesto','home-support':'contratos',
 'piriapolis':'piriapolis','colonia':'colonia','lunarejo':'lunarejo','montevideo':'montevideo',
 'punta-diablo':'punta-diablo','la-paloma':'la-paloma',
}
export function photoForTopic(topic:string){
 const key=topic.split(/[?#]/)[0].replace(/^\/(es|en|pt|de|zh|ru|uk|sr|fr)(?=\/|$)/,'')||'/'
 const name=topicPhotos[key]??guidePhotoName(key)
 return name?photos.find(photo=>photo.name===name):undefined
}
