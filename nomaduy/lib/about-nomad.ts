import {siteLanguages,type SiteLanguage} from './languages'
const titles=['Quiénes somos','Who we are','Quem somos','Wer wir sind','关于我们','Кто мы','Хто ми','Ко смо ми']
export const aboutTitle=(locale:string)=>titles[Math.max(0,siteLanguages.indexOf(locale as SiteLanguage))]
export const founderLinkedIn='https://uy.linkedin.com/in/juanesuarez'
export const founderVentures=[
 {name:'CUTI',href:'https://cuti.org.uy/'},
 {name:'SUTUR',href:'https://www.turismoruralynatural.uy/'},
 {name:'Conexio',href:'https://www.conexiogroup.com/'},
 {name:'Encanto de las Ánimas',href:'https://encantodelasanimas.com/'},
 {name:'Villa Pancha del Lunarejo',href:'https://villapancha.uy/'},
 {name:'Arkano Software',href:'https://arkanosoft.com/'},
 {name:'Nodo Lunarejo',href:'https://nodolunarejo.uy/'},
 {name:'SISU Digital',href:'https://sisu.digital/'},
 {name:'MATH Latam',href:'https://math.group/es/'},
 {name:'Asados Random',href:'https://asados.nomad.com.uy/'},
 {name:'NomadUY',href:'https://www.nomad.com.uy/'},
] as const
const projectsAndValues=[
 'También trabajo desde SISU Digital y MATH Latam, conectando tecnología, negocios y expansión regional. Hoy estoy construyendo Encanto de las Ánimas. Valoro la asociatividad: conectar personas, compartir capacidades y construir proyectos en conjunto. Esa forma de trabajar también está en el origen de NomadUY y de su red de partners.',
 'Through SISU Digital and MATH Latam, I also connect technology, business and regional expansion. I am currently building Encanto de las Ánimas. I value collaboration: bringing people together, sharing capabilities and building projects jointly. That approach is also at the heart of NomadUY and its partner network.',
 'Também atuo por meio da SISU Digital e da MATH Latam, conectando tecnologia, negócios e expansão regional. Hoje estou construindo o Encanto de las Ánimas. Valorizo o associativismo: conectar pessoas, compartilhar capacidades e construir projetos em conjunto. Essa forma de trabalhar também está na origem do NomadUY e de sua rede de parceiros.',
 'Mit SISU Digital und MATH Latam verbinde ich außerdem Technologie, Unternehmen und regionale Expansion. Derzeit baue ich Encanto de las Ánimas auf. Ich schätze Zusammenarbeit: Menschen verbinden, Fähigkeiten teilen und gemeinsam Projekte gestalten. Dieser Ansatz prägt auch NomadUY und sein Partnernetzwerk.',
 '我也通过 SISU Digital 和 MATH Latam 连接科技、商业和区域拓展。目前，我正在建设 Encanto de las Ánimas。我重视合作：连接人与人、分享各自的能力、共同打造项目。这也是 NomadUY 及其合作伙伴网络的初衷。',
 'Через SISU Digital и MATH Latam я также связываю технологии, бизнес и региональное развитие. Сейчас я строю Encanto de las Ánimas. Я ценю сотрудничество: объединять людей, делиться возможностями и создавать совместные проекты. Этот подход лежит и в основе NomadUY и его партнёрской сети.',
 'Через SISU Digital і MATH Latam я також поєдную технології, бізнес і регіональний розвиток. Зараз я будую Encanto de las Ánimas. Ціную співпрацю: об’єднувати людей, ділитися можливостями й створювати спільні проєкти. Цей підхід лежить і в основі NomadUY та його партнерської мережі.',
 'Кроз SISU Digital и MATH Latam повезујем технологију, пословање и регионално ширење. Тренутно градим Encanto de las Ánimas. Ценим удруживање: повезивање људи, дељење знања и способности и заједничко стварање пројеката. Тај приступ је и у основи NomadUY и његове мреже партнера.',
]
const communityAndConnections=[
 'También fundé Conexio, partner de Adobe. También participo en Enseña Uruguay. A lo largo de estos años he construido una red de relaciones que puede ser útil para quienes llegan a Uruguay por tres días, tres meses o tres años: para encontrar orientación, conectar con personas y sentirse parte de una comunidad.',
 'I also founded Conexio, an Adobe partner. I also participate in Enseña Uruguay. Over the years, I have built a network of relationships that can be useful to people coming to Uruguay for three days, three months or three years: to find guidance, meet people and feel part of a community.',
 'Também fundei a Conexio, parceira da Adobe. Também participo do Enseña Uruguay. Ao longo dos anos, construí uma rede de relações que pode ser útil para quem chega ao Uruguai por três dias, três meses ou três anos: para encontrar orientação, conhecer pessoas e se sentir parte de uma comunidade.',
 'Ich habe auch Conexio gegründet, einen Adobe-Partner. Ich engagiere mich auch bei Enseña Uruguay. Über die Jahre habe ich ein Netzwerk aufgebaut, das Menschen helfen kann, die für drei Tage, drei Monate oder drei Jahre nach Uruguay kommen: Orientierung finden, Kontakte knüpfen und Teil einer Gemeinschaft werden.',
 '我还创立了 Adobe 合作伙伴 Conexio。 我也参与 Enseña Uruguay。多年来，我建立的人际网络可以帮助来到乌拉圭的人，无论停留三天、三个月还是三年：寻找指引、结识朋友，并融入社区。',
 'Я также основал Conexio, партнёра Adobe. Я также участвую в Enseña Uruguay. За эти годы я создал сеть связей, которая может быть полезна тем, кто приезжает в Уругвай на три дня, три месяца или три года: найти ориентиры, познакомиться с людьми и почувствовать себя частью сообщества.',
 'Я також заснував Conexio, партнера Adobe. Я також беру участь у Enseña Uruguay. За ці роки я побудував мережу зв’язків, яка може бути корисною тим, хто приїжджає до Уругваю на три дні, три місяці чи три роки: знайти орієнтири, познайомитися з людьми й відчути себе частиною спільноти.',
 'Основао сам и Conexio, партнера компаније Adobe. Учествујем и у Enseña Uruguay. Током година изградио сам мрежу односа која може бити корисна онима који долазе у Уругвај на три дана, три месеца или три године: да пронађу смернице, упознају људе и осете се делом заједнице.',
]
const bios={
 es:[
  'Soy Juan Esteban Suárez, emprendedor uruguayo y fundador de NomadUY. Mi trayectoria une tecnología, turismo y hospitalidad: cofundé Arkano Software y he trabajado en la expansión de empresas por América Latina. También he servido a CUTI, la cámara de tecnología de Uruguay y fui directivo de SUTUR, la sociedad de turismo rural y natural del país.',
  'Fundé Villa Pancha del Lunarejo y administro apartamentos y casas de alquiler temporario. Desde Nodo Lunarejo, en mi ciudad de origen, Tranqueras, acompaño a emprendedores y genero espacios de encuentro. También impulso Asados Random, una forma de reunir a personas que quizá nunca se habrían conocido.',
  'La hospitalidad me apasiona. Creé NomadUY para que quienes llegan a Uruguay encuentren información útil, contactos de confianza y una comunidad con la que empezar a hacer vida acá.',
 ],
 en:[
  'I’m Juan Esteban Suárez, a Uruguayan entrepreneur and the founder of NomadUY. My background brings together technology, tourism and hospitality. I co-founded Arkano Software and have worked on business expansion across Latin America. I have also served CUTI, Uruguay’s technology chamber and held a board position at SUTUR, the country’s rural and nature tourism association.',
  'I founded Villa Pancha del Lunarejo and manage apartments and houses for short-term rentals. Through Nodo Lunarejo in my hometown of Tranqueras, I support entrepreneurs and bring people together. I also host Asados Random, informal gatherings that connect people who might otherwise never meet.',
  'Hospitality is a personal passion. I created NomadUY to help people arriving in Uruguay find useful information, trusted contacts and a community as they start building a life here.',
 ],
 pt:[
  'Sou Juan Esteban Suárez, empreendedor uruguaio e fundador do NomadUY. Minha trajetória une tecnologia, turismo e hospitalidade. Cofundei a Arkano Software e trabalhei na expansão de empresas pela América Latina. Também atuei na CUTI, a câmara de tecnologia do Uruguai e fui dirigente da SUTUR, a associação de turismo rural e natural do país.',
  'Fundei a Villa Pancha del Lunarejo e administro apartamentos e casas de aluguel por temporada. No Nodo Lunarejo, em Tranqueras, minha cidade de origem, apoio empreendedores e crio espaços de encontro. Também organizo o Asados Random, reunindo pessoas que talvez nunca se conhecessem de outra forma.',
  'Sou apaixonado por hospitalidade. Criei o NomadUY para que quem chega ao Uruguai encontre informações úteis, contatos de confiança e uma comunidade para começar a construir sua vida aqui.',
 ],
 de:['Ich bin Juan Esteban Suárez, uruguayischer Unternehmer und Gründer von NomadUY. Meine Erfahrung verbindet Technologie, Tourismus und Gastfreundschaft. Ich habe Arkano Software mitgegründet, an der Expansion von Unternehmen in Lateinamerika gearbeitet, mich in Uruguays Technologiekammer CUTI engagiert und war Vorstandsmitglied der Vereinigung für ländlichen und Naturtourismus SUTUR.','Ich habe Villa Pancha del Lunarejo gegründet und verwalte Ferienwohnungen und Ferienhäuser. Mit Nodo Lunarejo in meiner Heimatstadt Tranqueras unterstütze ich Unternehmer. Asados Random bringt Menschen zusammen. NomadUY soll Neuankömmlingen praktische Informationen, Kontakte und Gemeinschaft bieten.'],
 zh:['我是 Juan Esteban Suárez，乌拉圭创业者，也是 NomadUY 的创始人。我的经历涵盖科技、旅游和接待服务。我共同创立了 Arkano Software，参与企业在拉丁美洲的业务拓展，也曾为乌拉圭科技商会 CUTI服务，并担任乡村与自然旅游协会 SUTUR理事。','我创办了 Villa Pancha del Lunarejo，并管理短租公寓和住宅。在家乡 Tranqueras，我通过 Nodo Lunarejo 支持创业者，也组织 Asados Random，让原本互不相识的人相聚。我希望 NomadUY 能为来到乌拉圭的人提供实用信息、可靠联系和社区支持。'],
 ru:['Я Хуан Эстебан Суарес, уругвайский предприниматель и основатель NomadUY. Мой опыт объединяет технологии, туризм и гостеприимство. Я сооснователь Arkano Software, работал над развитием компаний в Латинской Америке, участвовал в работе технологической палаты Уругвая CUTI и входил в правление ассоциации сельского и природного туризма SUTUR.','Я основал Villa Pancha del Lunarejo и управляю квартирами и домами для краткосрочной аренды. Через Nodo Lunarejo в моём родном Транкерасе поддерживаю предпринимателей, а встречи Asados Random помогают знакомиться. NomadUY создан, чтобы приезжающие в Уругвай находили полезную информацию, надёжные контакты и сообщество.'],
 uk:['Я Хуан Естебан Суарес, уругвайський підприємець і засновник NomadUY. Мій досвід поєднує технології, туризм і гостинність. Я співзасновник Arkano Software, працював над розвитком компаній у Латинській Америці, долучався до роботи технологічної палати Уругваю CUTI та був членом правління асоціації сільського та природного туризму SUTUR.','Я заснував Villa Pancha del Lunarejo й керую квартирами та будинками для короткострокової оренди. Через Nodo Lunarejo в рідному Транкерасі підтримую підприємців, а зустрічі Asados Random знайомлять людей. NomadUY допомагає тим, хто приїжджає до Уругваю, знайти корисну інформацію, надійні контакти й спільноту.'],
 sr:['Ја сам Хуан Естебан Суарез, уругвајски предузетник и оснивач NomadUY. Моје искуство повезује технологију, туризам и гостопримство. Суоснивач сам компаније Arkano Software, радио сам на ширењу предузећа у Латинској Америци, учествовао у раду технолошке коморе Уругваја CUTI и био члан управе удружења руралног и природног туризма SUTUR.','Основао сам Villa Pancha del Lunarejo и управљам становима и кућама за краткорочно издавање. Кроз Nodo Lunarejo у родном Транкерасу подржавам предузетнике, а сусрети Asados Random повезују људе. NomadUY помаже онима који долазе у Уругвај да пронађу корисне информације, поуздане контакте и заједницу.'],
}
const partnerTitles=['Una red para acompañarte','A network to support you','Uma rede para apoiar você','Ein Netzwerk zur Unterstützung','为你提供支持的合作网络','Сеть поддержки','Мережа підтримки','Мрежа подршке']
const partnerBodies=[
 'Trabajamos con partners de distintas especialidades para ayudarte a llegar, instalarte, emprender y conocer Uruguay. Según tu consulta, coordinamos con el profesional o la empresa adecuada. La guía es gratuita; el acompañamiento y los servicios profesionales pueden tener costo, con alcance y presupuesto confirmados antes de contratar.',
 'We work with specialist partners to help you arrive, settle in, start a business and discover Uruguay. We coordinate with the appropriate professional or company for your enquiry. The guide is free; personal support and professional services may have fees, with scope and pricing confirmed before you book.',
 'Trabalhamos com parceiros de diferentes áreas para ajudar você a chegar, se instalar, empreender e conhecer o Uruguai. Conforme sua consulta, coordenamos com o profissional ou a empresa adequada. O guia é gratuito; o acompanhamento e os serviços profissionais podem ter custo, com escopo e orçamento confirmados antes da contratação.',
 'Wir arbeiten mit spezialisierten Partnern für Ankunft, Alltag, Unternehmensgründung und Reisen in Uruguay. Je nach Anfrage koordinieren wir mit passenden Fachleuten. Der Ratgeber ist kostenlos; persönliche und professionelle Leistungen können kostenpflichtig sein. Umfang und Preis werden vor der Buchung bestätigt.',
 '我们与不同领域的合作伙伴协作，帮助你抵达、安家、创业和了解乌拉圭。我们会根据咨询协调适合的专业人士或企业。指南免费；个性化协助和专业服务可能收费，服务范围和价格会在确认前告知。',
 'Мы сотрудничаем с профильными партнёрами для помощи с переездом, обустройством, бизнесом и знакомством с Уругваем. Подбираем специалиста или компанию под запрос. Путеводитель бесплатный; сопровождение и профессиональные услуги могут быть платными. Объём и стоимость согласуются до заказа.',
 'Ми співпрацюємо з профільними партнерами, щоб допомогти з переїздом, облаштуванням, бізнесом і знайомством з Уругваєм. Залежно від запиту координуємо роботу з фахівцем або компанією. Путівник безкоштовний; супровід і професійні послуги можуть бути платними. Обсяг і вартість погоджуємо заздалегідь.',
 'Сарађујемо са специјализованим партнерима за долазак, пресељење, пословање и упознавање Уругваја. Према упиту повезујемо вас са одговарајућим стручњаком или компанијом. Водич је бесплатан; подршка и професионалне услуге могу се наплаћивати. Обим и цена се потврђују пре уговарања.',
]
const categories=[
 ['Gestoría y documentación','Paperwork and administration','Trâmites e documentação','Verwaltung und Dokumente','行政手续和文件','Документы и административные вопросы','Документи й адміністративні питання','Документи и административни послови'],
 ['Servicios jurídicos','Legal services','Serviços jurídicos','Rechtsberatung','法律服务','Юридические услуги','Юридичні послуги','Правне услуге'],
 ['Servicios notariales','Notarial services','Serviços notariais','Notarielle Leistungen','公证服务','Нотариальные услуги','Нотаріальні послуги','Нотарске услуге'],
 ['Inmobiliaria y vivienda','Real estate and housing','Imóveis e moradia','Immobilien und Wohnen','房产和住房','Недвижимость и жильё','Нерухомість і житло','Некретнине и становање'],
 ['Relocation','Relocation','Relocation','Relocation','搬迁服务','Релокация','Релокація','Релокација'],
 ['Hospitalidad','Hospitality','Hospitalidade','Gastfreundschaft','接待服务','Гостеприимство','Гостинність','Гостопримство'],
 ['Agencias, alojamientos y experiencias turísticas','Travel agencies, accommodation and experiences','Agências, hospedagens e experiências turísticas','Reiseagenturen, Unterkünfte und Erlebnisse','旅行社、住宿和旅游体验','Турагентства, размещение и впечатления','Туристичні агенції, проживання й враження','Туристичке агенције, смештај и искуства'],
 ['Softlanding empresarial','Business soft landing','Softlanding empresarial','Unternehmerischer Markteinstieg','企业落地服务','Выход бизнеса на рынок','Вихід бізнесу на ринок','Подршка уласку предузећа на тржиште'],
]
export function aboutCopy(locale:string){const lang=siteLanguages.includes(locale as SiteLanguage)?locale as SiteLanguage:'es',i=siteLanguages.indexOf(lang);return {title:titles[i],bio:[...bios[lang],projectsAndValues[i],communityAndConnections[i]],partners:partnerTitles[i],partnerBody:partnerBodies[i],categories:categories.map(c=>c[i]),contact:['Contactanos','Contact us','Fale com a gente','Kontakt','联系我们','Свяжитесь с нами','Зв’яжіться з нами','Контактирајте нас'][i],formNote:([null,null,null,'Das Kontaktformular ist auf Englisch.','联系表单使用英语。','Контактная форма на английском языке.','Контактна форма англійською мовою.','Контакт образац је на енглеском језику.'] as const)[i]}}
