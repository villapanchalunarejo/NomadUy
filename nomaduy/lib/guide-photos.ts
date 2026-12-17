/** Curated covers: unknown guides keep their CMS cover instead of a random photograph. */
export const guidePhotos: Record<string,string> = {
 'barrios-montevideo':'montevideo', 'bodegas-y-vinos':'vinedos',
 'carne-uruguaya':'asado', 'cultura-uruguay':'candombe',
 'encontrar-apartamento':'vivienda', 'gastronomia-uruguaya':'asado',
 'legal-visas':'documentos', 'moverse-uruguay':'bus',
 'olivicultura-y-olivares':'oliva', 'primeras-48h':'documentos',
 'salud-mutualistas':'salud', 'autos-y-electricos':'electricos',
 'colegios-internacionales':'estudios', 'costo-de-vida-2027':'presupuesto',
 'desde-brasil':'documentos', 'desde-estados-unidos':'documentos',
 'jubilarse':'montevideo', 'mudarse-con-mascotas':'mascotas',
 'numero-estados-unidos-sms':'telefono', 'relocalizacion':'familia',
 'residencia-para-extranjeros':'documentos', 'vivir-con-hijos':'familia',
 'estudiar':'estudios',
}
export function guidePhotoName(topic:string){
 const slug=topic.replace(/^\/(es|en|pt|de|zh)(\/|$)/,'/').split('/').filter(Boolean).at(-1) ?? ''
 return guidePhotos[slug]
}
