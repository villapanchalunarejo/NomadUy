/** Shared topic identity for homepage entries and their destination pages. */
export type TopicTheme = 'arrival'|'living'|'discover'|'work'|'community'|'services'|'resources'
export function topicTheme(pathname:string):TopicTheme{
 const path=pathname.split(/[?#]/)[0].replace(/^\/(es|en|pt|de|zh|ru|uk|sr)(?=\/|$)/,'') || '/'
 const slug=path.split('/').filter(Boolean).at(-1) ?? ''
 if(['nomadas-digitales','asignacion-internacional'].includes(slug))return 'work'
 if(slug==='expats-en-uruguay')return 'community'
 if(/^\/(trabajo|emprender|corporaciones|partners|estudiar)(\/|$)/.test(path)||['colegios-internacionales'].includes(slug))return 'work'
 if(/^\/(comunidad)(\/|$)/.test(path))return 'community'
 if(/^\/(conocer-uruguay|explora)(\/|$)/.test(path)||['hugo-soca','bodegas-y-vinos','carne-uruguaya','gastronomia-uruguaya','olivicultura-y-olivares','cultura-uruguay'].includes(slug))return 'discover'
 if(/^\/(llegada)(\/|$)/.test(path)||['desde-rusia-y-bielorrusia','primeras-48h','legal-visas','residencia-para-extranjeros','desde-brasil','desde-estados-unidos','relocalizacion','numero-estados-unidos-sms'].includes(slug))return 'arrival'
 if(/^\/(servicios|ayuda-personalizada|ayuda)(\/|$)/.test(path))return 'services'
 if(/^\/(recursos|mi-uruguay|comparar-paises)(\/|$)/.test(path)||slug==='costo-de-vida-2027')return 'resources'
 return 'living'
}
