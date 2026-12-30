import {localizeHref} from '@/lib/locale'
import {siteLanguages} from '@/lib/languages'

const titles=['Retirate en Uruguay','Retire in Uruguay','Aposente-se no Uruguai','Ruhestand in Uruguay','在乌拉圭退休生活','Пенсия в Уругвае','Пенсія в Уругваї','Пензија у Уругвају',"Prendre sa retraite en Uruguay"]
const intros=[
 'Imaginá tu próxima etapa: dónde vivir, cómo organizar tu presupuesto, acceder a salud y construir una comunidad.',
 'Plan your next chapter: where to live, your budget, healthcare and a community to feel part of.',
 'Planeje sua próxima etapa: onde morar, orçamento, acesso à saúde e uma comunidade para fazer parte.',
 'Plane deinen nächsten Lebensabschnitt: Wohnort, Budget, Gesundheitsversorgung und soziale Kontakte.',
 '规划人生新阶段：选择居住地、安排预算、了解医疗服务并融入当地社区。',
 'Спланируйте новый этап жизни: где жить, какой нужен бюджет, как получать медицинскую помощь и найти своё сообщество.',
 'Сплануйте новий етап життя: де жити, який потрібен бюджет, як отримувати медичну допомогу та знайти свою спільноту.',
 'Испланирајте ново животно поглавље: где живети, буџет, здравствена заштита и повезивање са заједницом.',
"Planifiez votre prochain chapitre : où vivre, votre budget, vos soins de santé et une communauté dont vous faites partie."]
const labels=[
 ['Vivienda','Salud','Costo de vida','Comunidad'],['Housing','Healthcare','Cost of living','Community'],
 ['Moradia','Saúde','Custo de vida','Comunidade'],['Wohnen','Gesundheit','Lebenshaltungskosten','Gemeinschaft'],
 ['住房','医疗','生活成本','社区'],['Жильё','Здоровье','Стоимость жизни','Сообщество'],
 ['Житло','Здоров’я','Вартість життя','Спільнота'],['Становање','Здравље','Трошкови живота','Заједница'],
["Logement","Soins de santé","Coût de la vie","Communauté"]]
const paths=['/vivir#vivienda','/vivir/salud','/vivir-en-uruguay/costo-de-vida-2027','/comunidad']
export default function RetirementCard({locale}:{locale:string}){
 const index=siteLanguages.indexOf(locale as typeof siteLanguages[number]),i=index<0?0:index
 return <section className="retirement-entry" data-topic-theme="resources" aria-labelledby="retirement-title">
  <a className="structure-card" href={localizeHref('/vivir-en-uruguay/jubilarse',locale)}>
   <h2 id="retirement-title">{titles[i]}</h2><p>{intros[i]}</p>
  </a>
  <nav className="services-shortcuts" aria-label={titles[i]}>{paths.map((path,j)=><a data-button-kind="secondary" key={path} href={localizeHref(path,locale)}>{labels[i][j]}</a>)}</nav>
 </section>
}
