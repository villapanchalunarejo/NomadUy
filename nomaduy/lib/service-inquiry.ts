import {options, supportPlans} from './personal-help'
import {localizeHref} from './locale'
const categories: Record<string, number> = {
 residencia:0,residencias:0,visas:0,'softlanding-residencia':0,'softlanding-residencias':0,
 relocation:1,'softlanding-relocation':1,'softlanding-relocacion':1,
 vivienda:2,'softlanding-housing':2,
 colegios:3,'softlanding-colegios':3,educacion:3,
 empleo:4,trabajo:4,'softlanding-empleo':4,
 salud:5,
 emprender:6,'softlanding-empresa':6,'softlanding-empresas':6,
 softlanding:7,'softlanding-empresarial':7,'softlanding-domicilio':7,
 contabilidad:8,'softlanding-contabilidad':8,'softlanding-profesionales':8,
 juridico:9,'softlanding-juridico':9,
 dinero:10,bancos:10,'softlanding-bancos':10,
 documentos:11,'softlanding-documentos':11,
 comunidad:12,'softlanding-integracion':12,
}
export function serviceSelection(service: string | null, topic = ''): number {
  const plan = service && Object.hasOwn(supportPlans, service) ? supportPlans[service as keyof typeof supportPlans] : undefined
  if (plan) return options.services.indexOf(plan)
  if (service && Object.hasOwn(categories, service)) return categories[service]
  const normalize = (s:string) => s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
  const exact = options.services.findIndex(row => row.some(label => normalize(label) === normalize(topic)))
  return exact >= 0 ? exact : 13
}
export function serviceInquiryHref(locale: string, service = '', topic = '') {
  // The full enquiry form currently supports ES/EN/PT; other editions clearly label the English form.
  const formLocale = ['es','en','pt'].includes(locale) ? locale : 'en'
  const params = new URLSearchParams({servicio: service || 'otro'})
  if (topic) params.set('tema', topic.slice(0,180))
  return localizeHref('/servicios', formLocale) + '?' + params.toString() + '#consulta'
}
