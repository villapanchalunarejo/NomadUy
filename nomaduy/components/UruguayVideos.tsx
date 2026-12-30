import {localizeHref} from '@/lib/locale'
import {siteLanguages} from '@/lib/languages'

const copy = [
 ['Uruguay en video','Una selección de Uruguay XXI para conocer el país y explorar por qué vivir o invertir acá.','Vivir y conocer Uruguay','Invertir en Uruguay','Ver en YouTube','Videos de Uruguay XXI. Se abren en YouTube, donde podés consultar el idioma y los subtítulos disponibles.','Conocé Uruguay en video','Mirá las presentaciones de Uruguay XXI sobre el país y su identidad.','Por qué invertir en Uruguay','Videos de Uruguay XXI para empezar a conocer el país desde la inversión.','Ver los videos'],
 ['Uruguay on video','A selection from Uruguay XXI introducing the country and reasons to live or invest here.','Life and identity in Uruguay','Investing in Uruguay','Watch on YouTube','Videos by Uruguay XXI. They open on YouTube, where you can check the language and available subtitles.','Get to know Uruguay on video','Explore Uruguay XXI’s introductions to the country and its identity.','Why invest in Uruguay','Videos from Uruguay XXI introducing the country as an investment destination.','Explore the videos'],
 ['Uruguai em vídeo','Uma seleção do Uruguay XXI para conhecer o país e explorar motivos para morar ou investir aqui.','Vida e identidade no Uruguai','Investir no Uruguai','Assistir no YouTube','Vídeos do Uruguay XXI. Abrem no YouTube, onde você pode conferir o idioma e as legendas disponíveis.','Conheça o Uruguai em vídeo','Veja as apresentações do Uruguay XXI sobre o país e sua identidade.','Por que investir no Uruguai','Vídeos do Uruguay XXI para começar a conhecer o país como destino de investimento.','Ver os vídeos'],
 ['Uruguay in Videos','Eine Auswahl von Uruguay XXI über das Land und Gründe, hier zu leben oder zu investieren.','Leben und Identität in Uruguay','In Uruguay investieren','Auf YouTube ansehen','Videos von Uruguay XXI. Sie öffnen sich auf YouTube; dort findest du Angaben zur Sprache und verfügbaren Untertiteln.','Uruguay in Videos kennenlernen','Entdecke die Vorstellungen des Landes und seiner Identität von Uruguay XXI.','Warum in Uruguay investieren?','Videos von Uruguay XXI stellen das Land als Investitionsstandort vor.','Videos entdecken'],
 ['视频认识乌拉圭','Uruguay XXI 精选视频，介绍这个国家以及在这里生活或投资的理由。','乌拉圭的生活与文化','在乌拉圭投资','在 YouTube 观看','视频来自 Uruguay XXI。链接将在 YouTube 打开，可在那里查看语言和可用字幕。','通过视频了解乌拉圭','观看 Uruguay XXI 关于乌拉圭及其文化特色的介绍。','为什么在乌拉圭投资？','通过 Uruguay XXI 的视频初步了解乌拉圭的投资环境。','查看视频'],
 ['Уругвай в видео','Подборка Uruguay XXI о стране и причинах жить или инвестировать здесь.','Жизнь и самобытность Уругвая','Инвестиции в Уругвае','Смотреть на YouTube','Видео Uruguay XXI открываются на YouTube, где можно проверить язык и доступные субтитры.','Познакомьтесь с Уругваем через видео','Посмотрите презентации Uruguay XXI о стране и её самобытности.','Почему инвестировать в Уругвай?','Видео Uruguay XXI знакомят со страной как направлением для инвестиций.','Посмотреть видео'],
 ['Уругвай у відео','Добірка Uruguay XXI про країну та причини жити чи інвестувати тут.','Життя та самобутність Уругваю','Інвестиції в Уругваї','Дивитися на YouTube','Відео Uruguay XXI відкриваються на YouTube, де можна перевірити мову й доступні субтитри.','Познайомтеся з Уругваєм через відео','Перегляньте презентації Uruguay XXI про країну та її самобутність.','Чому інвестувати в Уругвай?','Відео Uruguay XXI знайомлять із країною як напрямком для інвестицій.','Переглянути відео'],
 ['Уругвај у видеу','Избор видео-снимака Uruguay XXI о земљи и разлозима за живот или улагање овде.','Живот и идентитет Уругваја','Улагање у Уругвај','Погледајте на YouTube-у','Видео-снимци Uruguay XXI отварају се на YouTube-у, где можете проверити језик и доступне титлове.','Упознајте Уругвај кроз видео','Погледајте презентације Uruguay XXI о земљи и њеном идентитету.','Зашто улагати у Уругвај?','Видео-снимци Uruguay XXI представљају земљу као одредиште за улагање.','Погледајте видео-снимке'],
["L'Uruguay en vidéo","Une sélection de Uruguay XXI présentant le pays et les raisons de vivre ou d'investir ici.","Vie et identité en Uruguay","Investir en Uruguay","Regarder sur YouTube","Vidéos de Uruguay XXI. Ils s'ouvrent sur YouTube, où vous pouvez vérifier la langue et les sous-titres disponibles.","Apprenez à connaître l'Uruguay en vidéo","Explorez les introductions de Uruguay XXI au pays et à son identité.","Pourquoi investir en Uruguay","Vidéos de Uruguay XXI présentant le pays comme destination d'investissement.","Explorez les vidéos"]] as const

const videos = [
 {id:'BFiBOFhf_00',group:'living',titles:['Vivir en Uruguay','Live in Uruguay','Viver no Uruguai','Leben in Uruguay','在乌拉圭生活','Жизнь в Уругвае','Життя в Уругваї','Живот у Уругвају',"Vivre en Uruguay"]},
 {id:'34o2JHjXbL0',group:'living',titles:['Bienvenidos a Uruguay · Expo Dubái','Welcome to Uruguay · Expo Dubai','Bem-vindo ao Uruguai · Expo Dubai','Willkommen in Uruguay · Expo Dubai','欢迎来到乌拉圭 · 迪拜世博会','Добро пожаловать в Уругвай · Экспо в Дубае','Ласкаво просимо до Уругваю · Експо в Дубаї','Добро дошли у Уругвај · Експо Дубаи',"Bienvenue en Uruguay · Expo Dubaï"]},
 {id:'gYuIkj4JNqs',group:'work',titles:['¿Por qué invertir en Uruguay?','Why invest in Uruguay?','Por que investir no Uruguai?','Warum in Uruguay investieren?','为什么在乌拉圭投资？','Почему стоит инвестировать в Уругвай?','Чому варто інвестувати в Уругвай?','Зашто улагати у Уругвај?',"Pourquoi investir en Uruguay ?"]},
 {id:'n5kYDPG003o',group:'work',titles:['Uruguay, un país que ofrece certezas','Uruguay, a country that offers certainties','Uruguai, um país que oferece certezas','Uruguay: ein Land, das Sicherheit bietet','乌拉圭，一个提供确定性的国家','Уругвай — страна, предлагающая уверенность','Уругвай — країна, що пропонує впевненість','Уругвај, земља која нуди извесност',"L'Uruguay, un pays qui offre des certitudes"]},
 {id:'GRyTt-f83aY',group:'work',titles:['¿Por qué los inversores eligen Uruguay?','Why do investors choose Uruguay?','Por que os investidores escolhem o Uruguai?','Warum entscheiden sich Investoren für Uruguay?','投资者为什么选择乌拉圭？','Почему инвесторы выбирают Уругвай?','Чому інвестори обирають Уругвай?','Зашто инвеститори бирају Уругвај?',"Pourquoi les investisseurs choisissent-ils l’Uruguay ?"]},
] as const

function labels(locale:string){const index=siteLanguages.indexOf(locale as typeof siteLanguages[number]);const i=index<0?0:index;return {i,t:copy[i]}}

export function UruguayVideosLink({locale,kind='living'}:{locale:string;kind?:'living'|'investing'}){
 const {t}=labels(locale),investment=kind==='investing'
 return <aside className="uruguay-video-invitation arrival-card" data-topic-theme={investment?'work':'living'}>
  <h2>{t[investment?8:6]}</h2><p>{t[investment?9:7]}</p>
  <a data-button-kind="secondary" href={localizeHref('/recursos#videos-uruguay',locale)}>{t[10]}</a>
 </aside>
}

export default function UruguayVideos({locale}:{locale:string}){
 const {i,t}=labels(locale)
 return <section className="uruguay-videos discovery-section" id="videos-uruguay" aria-labelledby="uruguay-videos-title">
  <header className="discovery-heading"><h2 id="uruguay-videos-title">{t[0]}</h2><p>{t[1]}</p><p className="uruguay-video-source">{t[5]} <a href="https://www.youtube.com/@UruguayXXIGUB" target="_blank" rel="noopener noreferrer">Uruguay XXI</a></p></header>
  <div className="uruguay-video-grid">{videos.map(video=><article className="uruguay-video-card" data-topic-theme={video.group} key={video.id}>
   <span className="uruguay-video-doodle" aria-hidden="true"><svg width="52" height="44" viewBox="0 0 52 44" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 7 42 5q5 0 5 5l-1 24q0 4-4 4L9 39q-5 0-5-5L3 12q0-5 4-5Z"/><path d="m21 14 13 8-13 9Z" strokeLinejoin="round"/><path d="m1 3 4-2M48 41l3 2"/></svg></span>
   <p className="uruguay-video-category">{t[video.group==='living'?2:3]}</p>
   <h3>{video.titles[i]}</h3><p className="uruguay-video-source">Uruguay XXI · YouTube</p>
   <a data-button-kind="secondary" href={'https://www.youtube.com/watch?v='+video.id} target="_blank" rel="noopener noreferrer" aria-label={t[4]+': '+video.titles[i]}>{t[4]}</a>
  </article>)}</div>
 </section>
}
