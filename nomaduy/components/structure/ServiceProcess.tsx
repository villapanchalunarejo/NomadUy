import {structureText as t} from '@/lib/site-structure'
import {localizeHref} from '@/lib/locale'
const copy:Record<string,readonly string[]>={
 es:['Elegí cómo resolverlo','Informarte por tu cuenta','Las guías y las herramientas son gratuitas.','Pedir acompañamiento','Contanos tu caso. Confirmamos alcance, costo y disponibilidad antes de contratar.','Seguir una solicitud','Si tenés cuenta, podés consultar tus solicitudes en Mi Uruguay.'],
 en:['Choose how to proceed','Explore on your own','Guides and tools are free.','Request personal support','Tell us about your situation. We confirm scope, price and availability before booking.','Follow a request','With an account, you can review your requests in My Uruguay.'],
 pt:['Escolha como resolver','Consultar por conta própria','Os guias e as ferramentas são gratuitos.','Pedir acompanhamento','Conte seu caso. Confirmamos escopo, valor e disponibilidade antes da contratação.','Acompanhar uma solicitação','Com uma conta, consulte suas solicitações no Meu Uruguai.'],
 de:['Wähle deinen nächsten Schritt','Selbst informieren','Ratgeber und Werkzeuge sind kostenlos.','Persönliche Unterstützung anfragen','Beschreibe deine Situation. Umfang, Preis und Verfügbarkeit bestätigen wir vor der Buchung.','Eine Anfrage verfolgen','Mit einem Konto kannst du deine Anfragen in Mein Uruguay ansehen.'],
 zh:['选择适合你的方式','自行了解信息','指南和工具免费开放。','申请个性化协助','告诉我们你的情况，确认服务前会说明范围、费用和可用性。','查看服务申请','有账户即可在“我的乌拉圭”查看申请。'],
 ru:['Выберите следующий шаг','Разобраться самостоятельно','Путеводители и инструменты бесплатны.','Запросить сопровождение','Опишите вашу ситуацию. Объём, цену и доступность подтверждаем до заказа.','Посмотреть заявку','С аккаунтом можно просматривать заявки в «Мой Уругвай».'],
 uk:['Оберіть наступний крок','Розібратися самостійно','Путівники й інструменти безкоштовні.','Запитати супровід','Опишіть вашу ситуацію. Обсяг, ціну й доступність підтверджуємо до замовлення.','Переглянути заявку','З обліковим записом можна переглядати заявки в «Мій Уругвай».'],
 sr:['Изаберите следећи корак','Информишите се самостално','Водичи и алати су бесплатни.','Затражите подршку','Опишите своју ситуацију. Обим, цену и доступност потврђујемо пре наручивања.','Пратите захтев','Са налогом можете прегледати захтеве у одељку Мој Уругвај.'],
fr:["Choisissez comment procéder","Explorez par vous-même","Les guides et outils sont gratuits.","Demander un accompagnement personnalisé","Parlez-nous de votre situation. Nous confirmons la portée, le prix et la disponibilité avant de réserver.","Suivre une demande","Avec un compte, vous pouvez consulter vos demandes dans My Uruguay."]}
export default function ServiceProcess({locale}:{locale:string}){
 const c=copy[locale]??copy.en
 return <section className="service-process" aria-labelledby="service-process-title"><h2 id="service-process-title">{c[0]}</h2><div className="structure-grid">
  <a className="structure-card" data-topic-theme="resources" href={localizeHref('/guias',locale)}><small>{t('free',locale)}</small><h3>{c[1]}</h3><p>{c[2]}</p></a>
  <a className="structure-card" data-topic-theme="services" href={['es','en','pt'].includes(locale)?'#consulta':localizeHref('/en/servicios','en')+'#consulta'}><small>{t('paid',locale)}</small><h3>{c[3]}</h3><p>{c[4]}</p></a>
  <a className="structure-card" data-topic-theme="resources" href={localizeHref('/mi-uruguay',locale)}><h3>{c[5]}</h3><p>{c[6]}</p></a>
 </div></section>
}
