import {topicTheme} from '@/lib/topic-theme'
import TopicPhoto from '@/components/photos/TopicPhoto'
import HomeGallery from '@/components/photos/HomeGallery'
import Image from 'next/image'
import { localizeHref } from '@/lib/locale'
import photos from '@/lib/editorial-photos.json'
const languages=['es','en','pt','de','zh']
const words=[
 ['La guía para llegar y vivir en Uruguay','A guide to arriving and living in Uruguay','O guia para chegar e morar no Uruguai','Dein Wegweiser zum Leben in Uruguay','抵达与生活指南'],
 ['Uruguay,','Uruguay,','Uruguai,','Uruguay.','乌拉圭，'],
 ['¿venís?','stay a while.','bora ficar?','Komm vorbei.','来住住吧。'],
 ['Para unos meses o para quedarte. Encontrá información para llegar, buscar casa y empezar a conocer gente.','For a few months or a new home. Find your way around arriving, looking for a place and meeting people.','Por alguns meses ou para ficar. Encontre informações para chegar, buscar uma casa e conhecer pessoas.','Für ein paar Monate oder ein neues Zuhause. Hier findest du Orientierung für Ankunft, Wohnungssuche und neue Kontakte.','无论住几个月，还是长久安家，这里都有抵达、找房与结识新朋友的实用信息。'],
 ['Por dónde empezar','Start here','Por onde começar','Hier anfangen','从这里开始'],
 ['Conocer el país','Explore the country','Conhecer o país','Das Land entdecken','探索这个国家'],
 ['Guía gratuita · Hecha para compartir','A free guide · Made to be shared','Guia gratuito · Feito para compartilhar','Kostenloser Ratgeber · Zum Teilen','免费指南 · 一起分享'],
 ['Buscá algo concreto','Looking for something?','Procure algo específico','Was suchst du?','想找什么？'],
 ['Alquiler, residencia, coworks…','Rentals, residency, coworking…','Aluguel, residência, coworkings…','Wohnung, Aufenthalt, Coworking…','租房、居留、共享办公……'],
 ['Buscar','Search','Buscar','Suchen','搜索'],
 ['Lo esencial, a mano.','The essentials, at hand.','O essencial, à mão.','Das Wichtigste auf einen Blick.','实用信息，随手可查。'],
 ['Una guía para cada etapa, sin tener que saber todo antes de llegar.','A guide for each stage. You do not have to figure everything out before you arrive.','Um guia para cada etapa. Você não precisa saber tudo antes de chegar.','Für jede Etappe ein Einstieg. Du musst nicht alles schon vor deiner Ankunft wissen.','每个阶段都有入门指引，不必在抵达前就弄清所有事情。'],
 ['Más allá de la capital.','Beyond the capital.','Além da capital.','Mehr als die Hauptstadt.','不只首都。'],
 ['Antes de elegir dónde vivir, conocé otros ritmos del país. Costa, ciudades chicas y naturaleza en el norte.','Before choosing where to live, discover other rhythms of the country: the coast, smaller cities and the northern countryside.','Antes de escolher onde morar, conheça outros ritmos do país: litoral, cidades menores e natureza no norte.','Entdecke vor der Wohnortwahl die Küste, kleinere Städte und die Natur im Norden.','在选择住处前，了解沿海、小城市和北部自然地区不同的生活节奏。'],
 ['Ver lugares y regiones','See places and regions','Ver lugares e regiões','Orte und Regionen ansehen','查看各地与地区'],
 ['Tu mudanza, con los pies en la tierra.','A practical plan for your move.','Sua mudança, com os pés no chão.','Dein Umzug, Schritt für Schritt.','脚踏实地，安排搬迁。'],
 ['Empezá por una ciudad, un presupuesto y las primeras semanas. Guardá lo que te sirva y armá tu propio recorrido.','Start with a city, a budget and your first few weeks. Save useful information and build your own plan.','Comece por uma cidade, um orçamento e as primeiras semanas. Salve o que for útil e monte seu próprio plano.','Beginne mit Wohnort, Budget und den ersten Wochen. Speichere hilfreiche Informationen und stelle deinen eigenen Plan zusammen.','从城市、预算和头几周开始，收藏有用信息，制定适合自己的计划。'],
 ['Armar mi plan','Build my plan','Montar meu plano','Meinen Plan erstellen','制定计划'],
 ['Calcular mi presupuesto','Estimate my budget','Calcular meu orçamento','Budget berechnen','估算预算'],
 ['No tenés que hacerlo todo por tu cuenta.','You do not have to do it all alone.','Você não precisa fazer tudo por conta própria.','Du musst nicht alles allein organisieren.','不必事事独自安排。'],
 ['La guía es gratis. Si necesitás acompañamiento para instalarte, contanos tu situación. Los servicios personalizados se cotizan antes de contratar.','The guide is free. If you need help settling in, tell us about your plans. Personal support services are quoted before you book.','O guia é gratuito. Se precisar de acompanhamento para se instalar, conte seus planos. Os serviços personalizados têm orçamento antes da contratação.','Der Ratgeber ist kostenlos. Wenn du Unterstützung beim Ankommen brauchst, erzähle uns von deinem Vorhaben. Persönliche Leistungen werden vor der Buchung angeboten und bepreist.','指南免费开放。如需安家协助，可以告诉我们你的计划。个性化服务会在确认前说明范围和费用。'],
 ['Conocer los servicios','Explore services','Conhecer os serviços','Leistungen ansehen','了解服务'],
 ['La vida también pasa por la gente.','Life happens through people, too.','A vida também acontece nos encontros.','Ankommen heißt auch Menschen kennenlernen.','生活，也在与人相遇。'],
 ['Una clase, una cena, una salida al aire libre. Encontrá actividades para sumarte, aunque todavía no conozcas a nadie.','A class, a dinner or time outdoors. Find activities you can join, even if you do not know anyone yet.','Uma aula, um jantar ou um passeio ao ar livre. Encontre atividades para participar, mesmo sem conhecer ninguém ainda.','Ein Kurs, ein Abendessen oder Zeit draußen. Finde Aktivitäten, bei denen du auch ohne Bekannte mitmachen kannst.','一堂课、一顿晚餐或一次户外活动。即使还不认识任何人，也能找到可以参加的活动。'],
 ['Encontrar mi comunidad','Find my community','Encontrar minha comunidade','Gemeinschaft finden','找到社区'],
 ['Contanos qué te sirvió','Share what helped you','Conte o que ajudou você','Deine Empfehlung teilen','分享有用推荐'],
]
const topics=[
 ['/llegada',['Llegar','Arrive','Chegar','Ankommen','抵达'],['Documentos, conexión y primeros días.','Documents, getting connected and your first days.','Documentos, conexão e primeiros dias.','Unterlagen, Verbindung und die ersten Tage.','证件、通信与初到安排。']],
 ['/vivir',['Vivir','Live','Morar','Wohnen','生活'],['Casa, salud y vida cotidiana.','Housing, healthcare and daily life.','Moradia, saúde e dia a dia.','Wohnung, Gesundheit und Alltag.','住房、医疗与日常生活。']],
 ['/conocer-uruguay',['Descubrir','Discover','Descobrir','Entdecken','探索'],['Lugares, caminos y cultura uruguaya.','Places, routes and Uruguayan culture.','Lugares, roteiros e cultura uruguaia.','Orte, Routen und uruguayische Kultur.','地方、路线与乌拉圭文化。']],
 ['/trabajo',['Trabajar y emprender','Work and business','Trabalhar e empreender','Arbeit und Unternehmen','工作与创业'],['Empleo, coworks y proyectos propios.','Jobs, coworking and your own projects.','Emprego, coworkings e projetos próprios.','Jobs, Coworking und eigene Vorhaben.','就业、共享办公与自己的项目。']],
 ['/comunidad',['Conocer gente','Meet people','Conhecer pessoas','Leute kennenlernen','结识朋友'],['Actividades para empezar a sentirte parte.','Activities to start feeling part of the place.','Atividades para começar a se sentir parte.','Aktivitäten, um Anschluss zu finden.','参加活动，逐渐融入。']],
] as const
export default function EditorialHome({locale}:{locale:string}){
 const i=Math.max(0,languages.indexOf(locale)),t=(n:number)=>words[n][i],url=(p:string)=>localizeHref(p,locale)
 const toolUrl=(path:string)=>i>2?'/en'+path:url(path)
 const credit=(name:string)=>{const p=photos.find(x=>x.name===name)!;return <figcaption><a href={p.source} target="_blank" rel="noopener noreferrer">{p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a></figcaption>}
 return <div className={'nomad-editorial'+(i>2?' nomad-editorial-intl':'')}>
  <section className="ne-intro"><svg className="play-route" viewBox="0 0 160 120" fill="none" aria-hidden="true"><path d="M8 95c38 0 6-69 52-66s-4 78 45 57c18-8 24-32 40-35" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round"/><path d="m132 45 16 5-8 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
   <div className="ne-intro-copy"><p className="ne-eyebrow">{t(0)}</p><h1>{t(1)}<br/><em>{t(2)}</em></h1><p className="ne-description">{t(3)}</p>
    <div className="ne-actions"><a data-button-kind="primary" className="ne-primary" href={url('/llegada')}>{t(4)} </a><a data-button-kind="secondary" href={url('/conocer-uruguay')}>{t(5)} </a><a data-button-kind="secondary" href={url('/registro')}>{['Crear mi cuenta para vivir Uruguay','Create my account for life in Uruguay','Criar minha conta para viver o Uruguai','Mein Konto fürs Leben in Uruguay erstellen','创建账户，开启乌拉圭生活'][i]}</a></div><p className="ne-note">{t(6)}</p>
   </div>
   <HomeGallery locale={locale}/>
  </section>
  <div className="ne-search">{i<3?<form action={url('/mi-uruguay')}><label htmlFor="ne-query">{t(7)}</label><div><input id="ne-query" type="search" name="q" maxLength={250} placeholder={t(8)}/><button data-button-kind="secondary" type="submit">{t(9)}</button></div></form>:<a href="#intl-search">{t(7)}</a>}</div>
  <section className="ne-index"><div className="ne-section-intro"><p className="ne-eyebrow">01 / NOMADUY</p><h2>{t(10)}</h2><p>{t(11)}</p></div><div className="ne-topic-list">{topics.map(([href,title,body],n)=><div className="ne-topic-row" data-topic-theme={topicTheme(href)} key={href}><TopicPhoto topic={['home-arrival','home-living','home-discover','home-work','home-community'][n]} locale={locale} variant="small"/><a href={url(href)}><span className="ne-number">0{n+1}</span><span><h3>{title[i]}</h3><p>{body[i]}</p></span></a></div>)}</div></section>
  <section className="ne-places"><div className="ne-section-intro"><p className="ne-eyebrow">02 / URUGUAY</p><h2>{t(12)}</h2><p>{t(13)}</p><a className="ne-text-link" href={url('/conocer-uruguay')}>{t(14)}</a></div><div className="ne-photo-pair">
   <figure><a href={url('/vivir')}><Image src="/images/editorial/cabo-polonio.jpg" alt="Cabo Polonio" width={1000} height={1000} sizes="(max-width:800px) 90vw, 42vw"/><h3>Cabo Polonio </h3></a>{credit('cabo-polonio')}</figure>
   <figure><a href={url('/conocer-uruguay')}><Image src="/images/editorial/quebrada.jpg" alt="Quebrada de los Cuervos" width={750} height={1000} sizes="(max-width:800px) 75vw, 27vw"/><h3>Quebrada de los Cuervos </h3></a>{credit('quebrada')}</figure>
  </div></section>
  <section className="ne-plan"><p className="ne-eyebrow">03 / {['TU PLAN','YOUR PLAN','SEU PLANO','DEIN PLAN','你的计划'][i]}</p><h2>{t(15)}</h2><TopicPhoto topic="home-plan" locale={locale} variant="small"/><p>{t(16)}</p><div className="ne-actions"><a data-button-kind="primary" className="ne-primary" href={toolUrl('/mi-uruguay#plan')}>{t(17)}{i>2?' (EN)':''}</a><a data-button-kind="secondary" href={toolUrl('/recursos#costo-de-vida')}>{t(18)}{i>2?' (EN)':''}</a></div></section>
  <section className="ne-people"><figure><Image src="/images/editorial/mercado-interior.jpg" alt="Mercado Ferrando, Montevideo" width={1600} height={900} sizes="(max-width:800px) 90vw, 48vw"/>{credit('mercado-interior')}</figure><div><p className="ne-eyebrow">04 / {['COMUNIDAD','COMMUNITY','COMUNIDADE','GEMEINSCHAFT','社区'][i]}</p><h2>{t(22)}</h2><p>{t(23)}</p><div className="ne-actions"><a className="ne-text-link" href={url('/comunidad')}>{t(24)}</a><a className="ne-text-link" href={toolUrl('/comunidad#recomendar')}>{t(25)}{i>2?' (EN)':''}</a></div></div></section>
  <section className="ne-support"><div><TopicPhoto topic="home-support" locale={locale} variant="small"/><h2>{t(19)}</h2></div><div><p>{t(20)}</p><a className="ne-text-link" href={url('/servicios')}>{t(21)}</a><a className="ne-text-link" href="mailto:info@nomad.com.uy">info@nomad.com.uy</a></div></section>
 </div>
}
