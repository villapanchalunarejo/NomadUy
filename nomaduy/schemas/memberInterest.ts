import {defineField,defineType} from 'sanity'
export const memberInterestSchema=defineType({
 name:'memberInterest',title:'Intereses de los miembros',type:'document',
 fields:[
  defineField({name:'key',title:'Identificador estable',description:'Usar letras minúsculas y guiones. No cambiarlo si ya tiene usuarios.',type:'string',validation:r=>r.required().regex(/^[a-z0-9-]{1,60}$/)}),
  ...[['title','Nombre en español'],['title_en','Nombre en inglés'],['title_pt','Nombre en portugués'],['title_de','Nombre en alemán'],['title_zh','Nombre en chino'],['title_ru','Nombre en ruso'],['title_uk','Nombre en ucraniano'],['title_sr','Nombre en serbio']].map(([name,title])=>defineField({name,title,type:'string',validation:r=>name==='title'?r.required().max(100):r.max(100)})),
  defineField({name:'active',title:'Disponible para seleccionar',type:'boolean',initialValue:true}),
  defineField({name:'order',title:'Orden',type:'number',initialValue:10}),
 ],
 orderings:[{title:'Orden del formulario',name:'order',by:[{field:'order',direction:'asc'}]}],
 preview:{select:{title:'title',active:'active'},prepare:({title,active})=>({title,subtitle:active===false?'Desactivado':'Disponible'})},
})
