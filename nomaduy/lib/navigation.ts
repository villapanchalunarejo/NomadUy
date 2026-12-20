import es from '@/messages/es/nav.json'
import en from '@/messages/en/nav.json'
import pt from '@/messages/pt/nav.json'
export const mainNavigation = [
  {
    "href": "/mi-uruguay",
    "key": "mi_uruguay"
  },
  {
    "href": "/llegada",
    "key": "llegar"
  },
  {
    "href": "/vivir",
    "key": "vivir"
  },
  {
    "href": "/estudiar",
    "key": "estudiar"
  },
  {
    "href": "/trabajo",
    "key": "trabajo"
  },
  {
    "href": "/emprender",
    "key": "emprender"
  },
  {
    "href": "/conocer-uruguay",
    "key": "conocer"
  },
  {
    "href": "/comunidad",
    "key": "comunidad"
  },
  {
    "href": "/servicios",
    "key": "servicios"
  },
  {
    "href": "/corporaciones",
    "key": "corporaciones"
  },
  {
    "href": "/sobre-nomad",
    "key": "about"
  },
  {
    "href": "/ayuda",
    "key": "need_help"
  },
  {
    "href": "/guias",
    "key": "guias"
  }
] as const
const foreign = {
  "de": [
    "Mein Uruguay",
    "Ankunft",
    "Wohnen",
    "Studium",
    "Arbeit",
    "Unternehmen",
    "Entdecken",
    "Gemeinschaft",
    "Services",
    "Unternehmen und Partner",
    "Über NomadUY",
    "Notfälle",
    "Ratgeber"
  ],
  "zh": [
    "我的乌拉圭",
    "抵达",
    "生活与住房",
    "学习",
    "工作",
    "创业",
    "探索",
    "社区",
    "服务",
    "企业与合作伙伴",
    "关于 NomadUY",
    "紧急情况",
    "指南"
  ],
  "ru": [
    "Мой Уругвай",
    "Прибытие",
    "Жизнь и жильё",
    "Учёба",
    "Работа",
    "Бизнес",
    "Открыть Уругвай",
    "Сообщество",
    "Услуги",
    "Компаниям и партнёрам",
    "О NomadUY",
    "Экстренная помощь",
    "Путеводители"
  ],
  "uk": [
    "Мій Уругвай",
    "Прибуття",
    "Життя та житло",
    "Навчання",
    "Робота",
    "Бізнес",
    "Відкрити Уругвай",
    "Спільнота",
    "Послуги",
    "Компаніям і партнерам",
    "Про NomadUY",
    "Екстрена допомога",
    "Путівники"
  ],
  "sr": [
    "Мој Уругвај",
    "Долазак",
    "Живот и становање",
    "Учење",
    "Посао",
    "Предузетништво",
    "Истражите",
    "Заједница",
    "Услуге",
    "Компаније и партнери",
    "О NomadUY-у",
    "Хитни случајеви",
    "Водичи"
  ]
} as const
export function navigationLabel(key:typeof mainNavigation[number]['key'],locale:string){
 if(locale==='es'||locale==='en'||locale==='pt')return {es,en,pt}[locale][key]
 const labels=foreign[locale as keyof typeof foreign]??foreign.de
 return labels[mainNavigation.findIndex(item=>item.key===key)]
}
