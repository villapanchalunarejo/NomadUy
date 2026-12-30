/** Curated covers: unknown guides keep their CMS cover instead of a random photograph. */
export const guidePhotos: Record<string,string> = {
 'barrios-montevideo':'montevideo', 'bodegas-y-vinos':'vinedos',
 'carne-uruguaya':'asado', 'cultura-uruguay':'candombe',
 'encontrar-apartamento':'vivienda', 'gastronomia-uruguaya':'chivito',
 'legal-visas':'contratos', 'moverse-uruguay':'bus',
 'olivicultura-y-olivares':'oliva', 'primeras-48h':'llegada',
 'salud-mutualistas':'salud', 'autos-y-electricos':'electricos',
 'colegios-internacionales':'aula', 'costo-de-vida-2027':'presupuesto',
 'desde-brasil':'frontera-brasil', 'desde-estados-unidos':'desde-eeuu',
 'jubilarse':'rambla', 'mudarse-con-mascotas':'mascotas',
 'numero-estados-unidos-sms':'telefono', 'relocalizacion':'mudanza',
 'residencia-para-extranjeros':'documentos', 'vivir-con-hijos':'familia',
 'estudiar':'estudios',
}
export function guidePhotoName(topic:string){
 const slug=topic.replace(/^\/(es|en|pt|de|zh|ru|uk|sr|fr)(\/|$)/,'/').split('/').filter(Boolean).at(-1) ?? ''
 return guidePhotos[slug]
}
