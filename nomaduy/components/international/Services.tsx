import ServiceDirectory from '@/components/sections/servicios/ServiceDirectory'
import PreviewCard from '@/components/ui/PreviewCard'
import {internationalGuide,type InternationalLocale} from '@/lib/international/catalog'
import {structureText as t} from '@/lib/site-structure'
import {serviceInquiryHref} from '@/lib/service-inquiry'
import {localizeHref} from '@/lib/locale'
import {siteLanguages} from '@/lib/languages'

// Link each service to its existing authoritative guide instead of duplicating the guide's content.
const groups=[
 {id:'mudanza',theme:'arrival',title:['Llegar y radicarse','Moving to Uruguay','Chegada e residência','Ankunft und Aufenthalt','抵达与居留','Переезд и проживание','Переїзд і проживання','Долазак и боравак',"S’installer en Uruguay"],items:[
  {id:'softlanding-residencias',path:'/vivir-en-uruguay/residencia-para-extranjeros',title:['Residencias y visas','Residency and visas','Residência e vistos','Aufenthalt und Visa','居留与签证','ВНЖ и визы','Посвідка й візи','Боравак и визе',"Résidence et visas"]},
  {id:'softlanding-relocacion',path:'/vivir-en-uruguay/relocalizacion',title:['Plan de relocación','Relocation planning','Plano de relocação','Relocation planen','搬迁规划','План переезда','План переїзду','План пресељења',"Planification de la réinstallation"]},
 ]},
 {id:'casa',theme:'living',title:['Vivienda y familia','Housing and family','Moradia e família','Wohnen und Familie','住房与家庭','Жильё и семья','Житло й сім’я','Становање и породица',"Logement et famille"],items:[
  {id:'vivienda',path:'/guias/encontrar-apartamento',title:['Buscar vivienda','Finding a home','Buscar moradia','Wohnungssuche','寻找住房','Поиск жилья','Пошук житла','Тражење стана',"Trouver une maison"]},
  {id:'colegios',path:'/vivir-en-uruguay/colegios-internacionales',title:['Colegios y educación','Schools and education','Escolas e educação','Schulen und Bildung','学校与教育','Школы и образование','Школи й освіта','Школе и образовање',"Écoles et éducation"]},
  {id:'salud',path:'/vivir/salud',title:['Cobertura médica','Healthcare coverage','Cobertura médica','Gesundheitsversorgung','医疗保障','Медицинское обслуживание','Медичне обслуговування','Здравствена заштита',"Couverture santé"]},
  {id:'mascotas',path:'/vivir-en-uruguay/mudarse-con-mascotas',title:['Mudarse con mascotas','Moving with pets','Mudança com pets','Umzug mit Haustieren','携带宠物搬迁','Переезд с питомцами','Переїзд із тваринами','Пресељење са љубимцима',"Déménager avec des animaux"]},
 ]},
 {id:'profesion',theme:'work',title:['Trabajo y empresas','Work and business','Trabalho e empresas','Arbeit und Unternehmen','工作与企业','Работа и бизнес','Робота й бізнес','Посао и предузећа',"Travail et affaires"],items:[
  {id:'empleo',path:'/trabajo',title:['Inserción laboral','Job search support','Inserção profissional','Beruflicher Einstieg','求职支持','Поиск работы','Пошук роботи','Подршка у тражењу посла',"Aide à la recherche d'emploi"]},
  {id:'emprender',path:'/emprender',title:['Emprender y establecer una empresa','Starting and setting up a business','Empreender e abrir uma empresa','Gründung und Unternehmensaufbau','创业与企业设立','Открытие бизнеса','Відкриття бізнесу','Покретање предузећа',"Créer et créer une entreprise"]},
  {id:'corporaciones',path:'/corporaciones',title:['Traslados de equipos','Team relocation','Relocação de equipes','Umzug internationaler Teams','团队搬迁','Переезд сотрудников','Переїзд працівників','Пресељење тимова',"Déménagement d'équipe"]},
 ]},
 {id:'movilidad',theme:'community',title:['Integración y vida cotidiana','Integration and everyday life','Integração e dia a dia','Integration und Alltag','融入与日常生活','Интеграция и повседневная жизнь','Інтеграція й повсякденне життя','Укључивање и свакодневни живот',"Intégration et vie quotidienne"],items:[
  {id:'comunidad',path:'/comunidad',title:['Conocer gente y participar','Meet people and join activities','Conhecer pessoas e participar','Menschen kennenlernen und mitmachen','结识朋友与参与活动','Общение и мероприятия','Спілкування й заходи','Дружење и активности',"Rencontrer des gens et participer à des activités"]},
 ]},
] as const
export default function InternationalServices({locale}:{locale:InternationalLocale}){
 const i=Math.max(0,siteLanguages.indexOf(locale))
 return <ServiceDirectory locale={locale} groups={groups.map(group=>({id:group.id,title:group.title[i],theme:group.theme,items:group.items.map(item=>{
  const guide=internationalGuide(item.path),intro=guide?.intro[locale]??'',label=item.title[i]
  return {id:item.id,search:label+' '+intro,content:<PreviewCard id={item.id} preview={intro}><summary><h2>{label}</h2></summary><p>{intro}</p><p className="service-kind">{t('paid',locale)}</p><p><a data-button-kind="primary" href={serviceInquiryHref(locale,item.id,label)}>{t('consult',locale)} · {t('EN',locale)}</a></p><div className="service-related"><h3>{t('free',locale)}</h3><a href={localizeHref(item.path,locale)}>{guide?.title[locale]??label}</a></div></PreviewCard>}
 })}))}/>
}
