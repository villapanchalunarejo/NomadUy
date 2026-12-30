/** Shared topic identity for homepage entries and their destination pages. */
export type TopicTheme = 'arrival'|'living'|'discover'|'work'|'community'|'services'|'resources'
export function topicTheme(pathname:string):TopicTheme{
 const path=pathname.split(/[?#]/)[0].replace(/^\/(es|en|pt|de|zh|ru|uk|sr|fr)(?=\/|$)/,'') || '/'
 const slug=path.split('/').filter(Boolean).at(-1) ?? ''
 if(['nomadas-digitales','asignacion-internacional'].includes(slug))return 'work'
 if(slug==='expats-en-uruguay')return 'community'
 if(/^\/(trabajo|emprender|corporaciones|partners|estudiar)(\/|$)/.test(path)||['estudiar'].includes(slug))return 'work'
 if(/^\/(comunidad|sobre-nomad|asados)(\/|$)/.test(path))return 'community'
 if(/^\/(conocer-uruguay|explora)(\/|$)/.test(path)||['hugo-soca','bodegas-y-vinos','carne-uruguaya','gastronomia-uruguaya','olivicultura-y-olivares','cultura-uruguay','mate-uruguayo','carnaval-montevideo','futbol-uruguayo','basquet-uruguay','eduardo-batista'].includes(slug))return 'discover'
 if(/^\/(llegada)(\/|$)/.test(path)||['desde-rusia-y-bielorrusia','primeras-48h','legal-visas','residencia-para-extranjeros','desde-brasil','desde-estados-unidos','relocalizacion','numero-estados-unidos-sms','mudarse-con-mascotas','mudarse'].includes(slug))return 'arrival'
 if(/^\/(servicios|ayuda-personalizada|ayuda)(\/|$)/.test(path))return 'services'
 if(path==='/guias')return 'resources'
 if(/^\/(recursos|mi-uruguay|comparar-paises|buscar)(\/|$)/.test(path)||['costo-de-vida-2027','jubilarse'].includes(slug))return 'resources'
 return 'living'
}
