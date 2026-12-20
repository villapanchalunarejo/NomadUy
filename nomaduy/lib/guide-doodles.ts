import {topicTheme,type TopicTheme} from './topic-theme'
export const doodleColors:Record<TopicTheme,string>={arrival:'#f9e7ab',living:'#dcefdc',discover:'#f7d9c9',work:'#d9eaf5',community:'#e7def5',services:'#f5dfe7',resources:'#eee9cf'}
export const guideDoodles:Record<string,string>={
 'primeras-48h':'suitcase','legal-visas':'passport','residencia-para-extranjeros':'document',
 'encontrar-apartamento':'house','barrios-montevideo':'neighbourhood','relocalizacion':'boxes',
 'hugo-soca':'plate','bodegas-y-vinos':'wine','gastronomia-uruguaya':'plate','carne-uruguaya':'grill','olivicultura-y-olivares':'olive',
 'cultura-uruguay':'drum','moverse-uruguay':'bus','salud-mutualistas':'health','autos-y-electricos':'car',
 'colegios-internacionales':'school','costo-de-vida-2027':'budget','desde-brasil':'bridge','desde-estados-unidos':'globe',
 'jubilarse':'chair','mudarse-con-mascotas':'paw','numero-estados-unidos-sms':'phone','vivir-con-hijos':'family',
 'estudiar':'book','mate-uruguayo':'mate','carnaval-montevideo':'mask','basquet-uruguay':'basketball',
 'futbol-uruguayo':'football','desde-rusia-y-bielorrusia':'compass',
}
const homeDoodles:Record<string,{motif:string;theme:TopicTheme}>={
 'home-arrival':{motif:'suitcase',theme:'arrival'},'home-living':{motif:'house',theme:'living'},'home-discover':{motif:'compass',theme:'discover'},'home-work':{motif:'laptop',theme:'work'},'home-community':{motif:'people',theme:'community'},
}
export const sectionDoodles:Record<string,{motif:string;theme:TopicTheme}>={
 '/llegada':homeDoodles['home-arrival'],'/vivir':homeDoodles['home-living'],'/conocer-uruguay':homeDoodles['home-discover'],'/explora':homeDoodles['home-discover'],'/trabajo':homeDoodles['home-work'],'/emprender':homeDoodles['home-work'],'/corporaciones':homeDoodles['home-work'],'/partners':homeDoodles['home-work'],'/comunidad':homeDoodles['home-community'],'/sobre-nomad':homeDoodles['home-community'],
 '/ayuda':{motif:'health',theme:'services'},'/estudiar':{motif:'book',theme:'work'},'/servicios':{motif:'document',theme:'services'},'/ayuda-personalizada':{motif:'document',theme:'services'},'/recursos':{motif:'budget',theme:'resources'},'/mi-uruguay':{motif:'budget',theme:'resources'},'/comparar-paises':{motif:'globe',theme:'resources'},'/guias':{motif:'book',theme:'resources'},'/vivir/salud':{motif:'health',theme:'living'},'/vivir/lugares':{motif:'neighbourhood',theme:'living'},
 '/uruguay/viajar':homeDoodles['home-discover'],'/uruguay/estadia-temporal':homeDoodles['home-living'],'/uruguay/mudarse':homeDoodles['home-arrival'],
}
const guideThemes:Record<string,TopicTheme>={
 'estudiar':'work','colegios-internacionales':'living','jubilarse':'resources','mudarse-con-mascotas':'arrival','mate-uruguayo':'discover','carnaval-montevideo':'discover','basquet-uruguay':'discover','futbol-uruguayo':'discover',
}
const categoryThemes:Record<string,TopicTheme>={llegada:'arrival',legal:'arrival',vivienda:'living',salud:'living',familia:'living',moverse:'living',finanzas:'resources',trabajo:'work',educacion:'work',idioma:'community',comunidad:'community',servicios:'services',sabores:'discover',cultura:'discover'}
export function guideDoodle(topic:string,category?:string){
 const path=topic.split(/[?#]/)[0].replace(/^\/(es|en|pt|de|zh|ru|uk|sr)(?=\/|$)/,'')
 const slug=path.split('/').filter(Boolean).at(-1)??''
 const explicit=sectionDoodles[path]?.motif??guideDoodles[slug]??homeDoodles[slug]?.motif
 const theme=categoryThemes[category??'']??sectionDoodles[path]?.theme??homeDoodles[slug]?.theme??guideThemes[slug]??(explicit?topicTheme('/guias/'+slug):topicTheme(path))
 return {motif:explicit??'book',theme,color:doodleColors[theme]}
}
export function isGuideDoodle(topic:string){
 const path=topic.split(/[?#]/)[0].replace(/^\/(es|en|pt|de|zh|ru|uk|sr)(?=\/|$)/,'')
 return /^\/(guias|vivir-en-uruguay)\//.test(path)||Object.hasOwn(guideDoodles,path.split('/').filter(Boolean).at(-1)??'')
}

export function isSectionDoodle(topic:string){return Object.hasOwn(sectionDoodles,topic.split(/[?#]/)[0].replace(/^\/(es|en|pt|de|zh|ru|uk|sr)(?=\/|$)/,''))}
