// Optional preferences belong to the member's own Auth metadata, never to authorization claims.
export const stayStages=['','planning','already','departing'] as const
export const stayDurations=['','under-month','1-3-months','3-6-months','6-12-months','1-3-years','long-term','undecided'] as const
export const stayReasons=['','remote','assignment','study','personal','retirement','other'] as const
export type StayContext={stay_stage:typeof stayStages[number];stay_duration:typeof stayDurations[number];stay_reason:typeof stayReasons[number]}
export function parseStayContext(value:unknown):StayContext|null{
 const v=value&&typeof value==='object'&&!Array.isArray(value)?value as Record<string,unknown>:{}
 const stage=v.stay_stage??'',duration=v.stay_duration??'',reason=v.stay_reason??''
 if(!stayStages.includes(stage as StayContext['stay_stage'])||!stayDurations.includes(duration as StayContext['stay_duration'])||!stayReasons.includes(reason as StayContext['stay_reason']))return null
 return {stay_stage:stage as StayContext['stay_stage'],stay_duration:duration as StayContext['stay_duration'],stay_reason:reason as StayContext['stay_reason']}
}
export const readStayContext=(value:unknown):StayContext=>parseStayContext(value)??{stay_stage:'',stay_duration:'',stay_reason:''}
export function splitStayProfile<T extends Partial<StayContext>>(profile:T){const {stay_stage,stay_duration,stay_reason,...stored}=profile;return {stored,context:readStayContext({stay_stage,stay_duration,stay_reason})}}
export function suggestedStayGuides(p:Partial<StayContext>):string[]{
 const result:string[]=[]
 if(p.stay_reason==='assignment')result.push('asignacion-internacional')
 if(p.stay_reason==='remote')result.push('nomadas-digitales')
 if(p.stay_stage==='already')result.push('expats-en-uruguay')
 if(['under-month','1-3-months','3-6-months','6-12-months'].includes(p.stay_duration??'')||p.stay_stage==='departing')result.push('estadia-temporal')
 return result.length?[...new Set(result)].slice(0,2):['estadia-temporal','expats-en-uruguay']
}
const langs=['es','en','pt','de','zh','ru','uk','sr']
const labels={
 stage:['Tu momento en Uruguay (opcional)','Your stage in Uruguay (optional)','Sua etapa no Uruguai (opcional)','Deine Phase in Uruguay (optional)','你在乌拉圭的阶段（可选）','Ваш этап в Уругвае (необязательно)','Ваш етап в Уругваї (необов’язково)','Ваша фаза у Уругвају (опционо)'],
 duration:['Duración prevista (opcional)','Planned stay (optional)','Duração prevista (opcional)','Geplante Dauer (optional)','计划停留时长（可选）','Планируемый срок (необязательно)','Запланований термін (необов’язково)','Планирано трајање (опционо)'],
 reason:['Motivo de la estadía (opcional)','Reason for your stay (optional)','Motivo da estadia (opcional)','Anlass des Aufenthalts (optional)','停留目的（可选）','Цель пребывания (необязательно)','Мета перебування (необов’язково)','Разлог боравка (опционо)'],
 empty:['Sin indicar','Not specified','Não informado','Keine Angabe','暂不填写','Не указано','Не вказано','Није наведено'],
 planning:['Estoy preparando mi llegada','Planning my arrival','Estou preparando minha chegada','Ich plane meine Ankunft','正在准备抵达','Планирую приезд','Планую приїзд','Планирам долазак'],
 already:['Ya vivo en Uruguay','Already living in Uruguay','Já moro no Uruguai','Ich lebe bereits in Uruguay','已经在乌拉圭生活','Уже живу в Уругвае','Вже живу в Уругваї','Већ живим у Уругвају'],
 departing:['Estoy organizando mi salida','Planning my departure','Estou organizando minha saída','Ich plane meine Abreise','正在安排离开','Планирую отъезд','Планую від’їзд','Планирам одлазак'],
 'under-month':['Menos de un mes','Less than a month','Menos de um mês','Unter einem Monat','不到一个月','Менее месяца','Менше місяця','Мање од месец дана'],
 '1-3-months':['1–3 meses','1–3 months','1–3 meses','1–3 Monate','1–3 个月','1–3 месяца','1–3 місяці','1–3 месеца'],
 '3-6-months':['3–6 meses','3–6 months','3–6 meses','3–6 Monate','3–6 个月','3–6 месяцев','3–6 місяців','3–6 месеци'],
 '6-12-months':['6–12 meses','6–12 months','6–12 meses','6–12 Monate','6–12 个月','6–12 месяцев','6–12 місяців','6–12 месеци'],
 '1-3-years':['1–3 años','1–3 years','1–3 anos','1–3 Jahre','1–3 年','1–3 года','1–3 роки','1–3 године'],
 'long-term':['Más de 3 años o permanente','Over 3 years or permanently','Mais de 3 anos ou permanente','Über 3 Jahre oder dauerhaft','超过 3 年或长期定居','Более 3 лет или постоянно','Понад 3 роки або постійно','Више од 3 године или трајно'],
 undecided:['Todavía no sé','Undecided','Ainda não sei','Noch offen','尚未确定','Пока не знаю','Поки не знаю','Још не знам'],
 remote:['Trabajo remoto / nómade digital','Remote work / digital nomad','Trabalho remoto / nômade digital','Remote-Arbeit / digitaler Nomade','远程工作／数字游民','Удалённая работа / цифровой кочевник','Віддалена робота / цифровий кочівник','Рад на даљину / дигитални номад'],
 assignment:['Traslado por empresa u organismo','Company or organisation assignment','Transferência por empresa ou organização','Entsendung durch Unternehmen oder Organisation','企业或机构派驻','Направление компанией или организацией','Направлення компанією чи організацією','Упућивање компаније или организације'],
 study:['Estudios','Studies','Estudos','Studium','学习','Учёба','Навчання','Студије'],
 personal:['Vida personal o familia','Personal life or family','Vida pessoal ou família','Privat oder Familie','个人生活或家庭','Личная жизнь или семья','Особисте життя чи родина','Лични живот или породица'],
 retirement:['Jubilación','Retirement','Aposentadoria','Ruhestand','退休','Пенсия','Пенсія','Пензија'],
 other:['Otro motivo','Other reason','Outro motivo','Anderer Anlass','其他目的','Другая цель','Інша мета','Други разлог'],
 recommendations:['Guías para tu momento','Guides for your situation','Guias para sua etapa','Ratgeber für deine Situation','适合当前阶段的指南','Руководства для вашей ситуации','Посібники для вашої ситуації','Водичи за вашу ситуацију'],
 'nomadas-digitales':['Nómades digitales','Digital nomads','Nômades digitais','Digitale Nomaden','数字游民','Цифровые кочевники','Цифрові кочівники','Дигитални номади'],
 'estadia-temporal':['Estadías temporales','Temporary stays','Estadias temporárias','Aufenthalte auf Zeit','短期生活','Временное проживание','Тимчасове проживання','Привремени боравак'],
 'expats-en-uruguay':['Ya vivo en Uruguay','Already living in Uruguay','Já moro no Uruguai','Schon in Uruguay leben','已在乌拉圭生活','Уже живу в Уругвае','Вже живу в Уругваї','Већ живим у Уругвају'],
 'asignacion-internacional':['Asignaciones de empresas y organismos','Corporate and international assignments','Missões de empresas e organizações','Unternehmens- und Organisationseinsätze','企业与机构派驻','Командировки компаний и организаций','Відрядження компаній та організацій','Мисије компанија и организација'],
} as const
export const stayContextLabel=(key:keyof typeof labels,locale:string)=>labels[key][Math.max(0,langs.indexOf(locale))]
