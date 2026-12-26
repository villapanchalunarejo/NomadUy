import {siteLanguages} from './languages'

// ES, EN, PT, DE, ZH, RU, UK, SR. Labels describe the user's task, not our data model.
export const structureCopy={
 menu:['Menú','Menu','Menu','Menü','菜单','Меню','Меню','Мени'],
 partnerTickets:['Tickets de partners','Partner tickets','Tickets de parceiros','Partner-Tickets','合作伙伴工单','Заявки партнёров','Заявки партнерів','Партнерски захтеви'],
 explore:['Explorá por tema','Explore by topic','Explore por tema','Nach Thema entdecken','按主题浏览','По темам','За темами','По темама'],
 more:['Más sobre NomadUY','More about NomadUY','Mais sobre o NomadUY','Mehr über NomadUY','更多 NomadUY 信息','Ещё о NomadUY','Більше про NomadUY','Више о NomadUY-у'],
 contact:['Contacto','Contact','Contato','Kontakt','联系','Контакты','Контакти','Контакт'],
 stage:['¿En qué momento estás?','Where are you in your journey?','Em que momento você está?','Wo stehst du gerade?','你目前处于哪个阶段？','На каком вы этапе?','На якому ви етапі?','У којој сте фази?'],
 evaluating:['Estoy evaluando venir','I’m considering Uruguay','Estou pensando em ir','Ich überlege, nach Uruguay zu kommen','正在考虑来乌拉圭','Думаю о переезде','Думаю про переїзд','Размишљам о доласку'],
 preparing:['Estoy preparando mi llegada','I’m preparing my arrival','Estou preparando minha chegada','Ich bereite meine Ankunft vor','正在准备抵达','Готовлюсь к приезду','Готуюся до приїзду','Припремам долазак'],
 already:['Ya estoy en Uruguay','I’m already in Uruguay','Já estou no Uruguai','Ich bin schon in Uruguay','已经在乌拉圭','Я уже в Уругвае','Я вже в Уругваї','Већ сам у Уругвају'],
 tools:['Herramientas para decidir','Tools to help you decide','Ferramentas para decidir','Entscheidungshilfen','实用规划工具','Инструменты для планирования','Інструменти для планування','Алати за планирање'],
 cities:['Comparar ciudades','Compare cities','Comparar cidades','Orte vergleichen','比较城市','Сравнить города','Порівняти міста','Упоредите градове'],
 budget:['Calcular mi presupuesto','Estimate my budget','Calcular meu orçamento','Budget berechnen','估算预算','Рассчитать бюджет','Розрахувати бюджет','Израчунај буџет'],
 plan:['Organizar mi llegada','Plan my arrival','Organizar minha chegada','Ankunft planen','规划抵达安排','Спланировать приезд','Спланувати приїзд','Испланирај долазак'],
 contents:['En esta página','On this page','Nesta página','Auf dieser Seite','本页目录','На этой странице','На цій сторінці','На овој страници'],
 housing:['Vivienda, paso a paso','Housing, step by step','Moradia, passo a passo','Wohnen, Schritt für Schritt','住房安排，一步一步来','Жильё: шаг за шагом','Житло: крок за кроком','Становање, корак по корак'],
 housingIntro:['Primero elegí dónde y por cuánto tiempo. Después compará alojamientos y condiciones del contrato.','Choose where and for how long first. Then compare accommodation and rental terms.','Primeiro escolha onde e por quanto tempo. Depois compare hospedagens e condições do contrato.','Wähle zuerst Ort und Dauer. Vergleiche danach Unterkünfte und Vertragsbedingungen.','先确定地点和居住时长，再比较住宿及租赁条件。','Сначала выберите место и срок. Затем сравните жильё и условия аренды.','Спочатку оберіть місце та термін. Потім порівняйте житло й умови оренди.','Прво изаберите место и трајање. Затим упоредите смештај и услове закупа.'],
 location:['Elegir ciudad o barrio','Choose a city or neighbourhood','Escolher cidade ou bairro','Stadt oder Viertel wählen','选择城市或街区','Выбрать город или район','Обрати місто чи район','Изабери град или крај'],
 temporary:['Resolver el alojamiento inicial','Find your first accommodation','Encontrar a primeira hospedagem','Erste Unterkunft finden','安排最初的住宿','Найти первое жильё','Знайти перше житло','Пронађи почетни смештај'],
 rental:['Buscar alquiler mensual o anual','Find a monthly or annual rental','Buscar aluguel mensal ou anual','Monats- oder Jahresmiete finden','寻找月租或年租住房','Найти помесячную или долгосрочную аренду','Знайти помісячну або довгострокову оренду','Пронађи месечни или годишњи закуп'],
 contract:['Entender garantías y contrato','Understand guarantees and leases','Entender garantias e contrato','Bürgschaft und Vertrag verstehen','了解担保与租赁合同','Разобраться с гарантиями и договором','Розібратися з гарантіями та договором','Разуми гаранције и уговор'],
 housingHelp:['Pedir ayuda para buscar vivienda','Get help finding a home','Pedir ajuda para buscar moradia','Hilfe bei der Wohnungssuche','寻求找房协助','Получить помощь с поиском жилья','Отримати допомогу з пошуком житла','Затражи помоћ у тражењу стана'],
 everyday:['Otros temas para tu vida cotidiana','Other everyday topics','Outros temas do dia a dia','Weitere Alltagsthemen','其他日常生活主题','Другие вопросы повседневной жизни','Інші повсякденні питання','Друге свакодневне теме'],
 search:['Buscar en NomadUY','Search NomadUY','Buscar no NomadUY','NomadUY durchsuchen','搜索 NomadUY','Поиск по NomadUY','Пошук на NomadUY','Претрага NomadUY'],
 searchIntro:['Buscá guías, ciudades y recursos. No necesitás una cuenta para consultar.','Find guides, cities and resources. No account is needed to browse.','Encontre guias, cidades e recursos. Não precisa de conta para consultar.','Finde Ratgeber, Städte und Ressourcen. Zum Lesen brauchst du kein Konto.','查找指南、城市和资源，无需账户即可浏览。','Ищите путеводители, города и ресурсы без регистрации.','Шукайте путівники, міста й ресурси без реєстрації.','Пронађите водиче, градове и ресурсе без регистрације.'],
 accountIntro:['Tu plan, tus guardados y tus solicitudes, en un solo lugar.','Your plan, saved items and requests, in one place.','Seu plano, itens salvos e solicitações, em um só lugar.','Dein Plan, deine gespeicherten Inhalte und Anfragen an einem Ort.','个人计划、收藏和服务申请，集中管理。','Ваш план, сохранённое и заявки в одном месте.','Ваш план, збережене й заявки в одному місці.','Ваш план, сачувани садржаји и захтеви на једном месту.'],
 next:['Tus próximos pasos','Your next steps','Seus próximos passos','Deine nächsten Schritte','接下来要做的事','Ваши следующие шаги','Ваші наступні кроки','Ваши следећи кораци'],
 noTasks:['Armá tu lista y guardá lo que te ayude a organizarte.','Build your list and save what helps you plan.','Monte sua lista e salve o que ajuda a se organizar.','Erstelle deine Liste und speichere hilfreiche Inhalte.','建立清单，收藏有助于规划的内容。','Создайте список дел и сохраняйте полезное.','Створіть список справ і зберігайте корисне.','Направите листу и сачувајте оно што вам помаже.'],
 free:['Guía gratuita','Free guide','Guia gratuito','Kostenloser Ratgeber','免费指南','Бесплатный путеводитель','Безкоштовний путівник','Бесплатан водич'],
 paid:['Servicio pago · presupuesto previo','Paid service · quote before booking','Serviço pago · orçamento prévio','Kostenpflichtig · Angebot vor Buchung','收费服务 · 确认前报价','Платная услуга · смета заранее','Платна послуга · кошторис заздалегідь','Плаћена услуга · понуда унапред'],
 external:['Recursos externos','External resources','Recursos externos','Externe Ressourcen','外部资源','Внешние ресурсы','Зовнішні ресурси','Спољни ресурси'],
 consult:['Consultar este servicio','Ask about this service','Consultar este serviço','Service anfragen','咨询此服务','Запросить услугу','Запитати про послугу','Распитај се о услузи'],
 EN:['Herramienta en inglés','Tool in English','Ferramenta em inglês','Werkzeug auf Englisch','英文工具','Инструмент на английском','Інструмент англійською','Алат на енглеском'],
} as const
export function structureText(key:keyof typeof structureCopy,locale:string){
 const index=siteLanguages.indexOf(locale as typeof siteLanguages[number])
 return structureCopy[key][index<0?0:index]
}
