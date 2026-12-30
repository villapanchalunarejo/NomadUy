import data from './stay-guides.json'
export const stayGuides=data.guides
export const stayResources=data.resources
export type StayGuide=typeof stayGuides[number]
export type StayLanguage=keyof StayGuide['title']
export const stayLanguage=(locale:string):StayLanguage=>['es','en','pt','de','zh','ru','uk','sr','fr'].includes(locale)?locale as StayLanguage:'en'
export const stayPath=(slug:string)=>'/uruguay/'+slug
export const stayGuide=(slug:string)=>stayGuides.find(g=>g.slug===slug)
export const stayReviewed='2026-12-23'
export const stayCopy={
 team:['Equipo de NomadUY','NomadUY team','Equipe NomadUY','NomadUY-Team','NomadUY 团队','Команда NomadUY','Команда NomadUY','Тим NomadUY',"Équipe NomadUY"],
 start:['Elegí tu recorrido','Choose your path','Escolha seu caminho','Wähle deinen Weg','选择适合你的指引','Выберите свой путь','Оберіть свій шлях','Изаберите свој пут',"Choisissez votre chemin"],
 intro:['Para trabajar remoto, vivir una temporada, organizar una asignación o seguir haciendo vida acá.','For remote work, a temporary stay, an assignment or everyday life once you are here.','Para trabalhar remotamente, passar uma temporada, organizar uma missão ou continuar a vida por aqui.','Für Remote-Arbeit, einen Aufenthalt auf Zeit, eine Entsendung oder den Alltag vor Ort.','适用于远程工作、短期生活、派驻及已经在这里的日常生活。','Для удалённой работы, временной жизни, командировки или повседневных дел на месте.','Для віддаленої роботи, тимчасового життя, відрядження чи повсякденних справ на місці.','За рад на даљину, привремени боравак, радну мисију или свакодневни живот овде.',"Pour le travail à distance, un séjour temporaire, une mission ou la vie de tous les jours une fois sur place."],
 contents:['En esta guía','In this guide','Neste guia','In diesem Ratgeber','本指南内容','В этом руководстве','У цьому посібнику','У овом водичу',"Dans ce guide"],
 checked:['Revisión editorial','Editorial review','Revisão editorial','Redaktionell geprüft','编辑审核','Редакционная проверка','Редакційна перевірка','Уреднички преглед',"Revue éditoriale"],
 account:['Organizar mi estadía en Mi Uruguay','Organise my stay in Mi Uruguay','Organizar minha estadia em Mi Uruguay','Meinen Aufenthalt in Mi Uruguay organisieren','在 Mi Uruguay 安排我的生活','Организовать пребывание в Mi Uruguay','Організувати перебування в Mi Uruguay','Организујте боравак у Mi Uruguay',"Organiser mon séjour à Mi Uruguay"],
 free:['La guía es gratuita. El acompañamiento de NomadUY es un servicio pago, con alcance y presupuesto acordados antes de contratar.','The guide is free. NomadUY personal support is a paid service, with scope and pricing agreed before booking.','O guia é gratuito. O acompanhamento do NomadUY é pago, com escopo e orçamento combinados antes da contratação.','Der Ratgeber ist kostenlos. Persönliche Unterstützung durch NomadUY ist kostenpflichtig; Umfang und Preis werden vorher vereinbart.','指南免费。NomadUY 个性化支持为收费服务，委托前约定范围与报价。','Путеводитель бесплатный. Персональная поддержка NomadUY платная; объём и цена согласуются заранее.','Путівник безкоштовний. Персональна підтримка NomadUY платна; обсяг і ціна узгоджуються заздалегідь.','Водич је бесплатан. Лична подршка NomadUY се наплаћује; обим и цена договарају се унапред.',"Le guide est gratuit. L'assistance personnelle NomadUY est un service payant, dont l'étendue et le prix sont convenus avant la réservation."],
} as const
export function stayText(key:keyof typeof stayCopy,locale:string){return stayCopy[key][['es','en','pt','de','zh','ru','uk','sr','fr'].indexOf(stayLanguage(locale))]}
