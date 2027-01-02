import easternUI from '@/lib/international/eastern-ui.json'
import {serviceInquiryHref} from '@/lib/service-inquiry'

type Props={locale:string;topic:string;featured?:boolean;service?:string}
const copy={
 es:{title:'¿Preferís que te ayudemos?',description:'NomadUY ofrece apoyo personalizado con costo. Te confirmamos el alcance y el precio antes de contratar.',intro:'Hola, NomadUY. Me gustaría recibir orientación sobre',question:'¿Qué incluye el acompañamiento y cuánto cuesta?',form:'Formulario'},
 en:{title:'Would you like a hand?',description:'NomadUY offers paid personal support. We confirm the scope and price before you book.',intro:'Hi NomadUY, I would like help with',question:'What does the service include and how much does it cost?',form:'Enquiry form'},
 pt:{title:'Prefere contar com nossa ajuda?',description:'O NomadUY oferece apoio personalizado pago. Confirmamos o escopo e o valor antes da contratação.',intro:'Olá, NomadUY. Gostaria de orientação sobre',question:'O que está incluído no acompanhamento e quanto custa?',form:'Formulário'},
 de:{title:'Möchtest du Unterstützung?',description:'NomadUY bietet kostenpflichtige persönliche Unterstützung. Umfang und Preis bestätigen wir vor der Buchung.',intro:'Hallo NomadUY, ich wünsche Unterstützung zu',question:'Was ist enthalten und was kostet die Begleitung?',form:'Anfrageformular'},
 zh:{title:'需要我们协助吗？',description:'NomadUY 提供收费的个性化协助，服务范围和价格会在确认前告知。',intro:'你好，NomadUY，我希望咨询',question:'请问服务包含哪些内容，费用是多少？',form:'咨询表单'},
ru:{"title":"Нужна помощь?","description":"NomadUY предлагает платную персональную поддержку. Мы подтверждаем объем и цену перед бронированием.","intro":"Привет, NomadUY, мне нужна помощь с","question":"Что включает в себя услуга и сколько она стоит?","form":"Форма запроса"},uk:{"title":"Потрібна допомога?","description":"NomadUY пропонує платну персональну підтримку. Ми підтверджуємо обсяг і ціну перед бронюванням.","intro":"Привіт NomadUY, мені потрібна допомога","question":"Що включає в себе послуга і скільки вона коштує?","form":"Форма запиту"},sr:{"title":"Желиш ли помоћ?","description":"NomadUY нуди плаћену личну подршку. Потврђујемо обим и цену пре него што резервишете.","intro":"Здраво NomadUY, потребна ми је помоћ за","question":"Шта укључује услуга и колико кошта?","form":"Образац за упит"},fr:{"title":"Voudriez-vous un coup de main ?","description":"NomadUY propose une assistance personnelle payante. Nous confirmons l'étendue et le prix avant de réserver.","intro":"Bonjour NomadUY, j'aimerais de l'aide avec","question":"Que comprend le service et combien coûte-t-il ?","form":"Formulaire de demande"}}
export default function NomadContact({locale,topic,featured,service}:Props){
 const t=copy[locale in copy?locale as keyof typeof copy:'es']
 const message=`${t.intro} “${topic}”. ${t.question}`
 return <aside id={featured?'apoyo-nomaduy':undefined} className="nomad-contact-compact" aria-label={'NomadUY · '+topic}>
  <strong>{t.title}</strong><p>{t.description}</p>
  <div className="nomad-contact-links"><a href={'https://wa.me/59898141970?text='+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">WhatsApp</a><a href={'mailto:info@nomad.com.uy?subject='+encodeURIComponent('NomadUY · '+topic)+'&body='+encodeURIComponent(message)}>info@nomad.com.uy</a><a href={serviceInquiryHref(locale,service,topic)}>{locale in easternUI?easternUI[locale as keyof typeof easternUI].englishForm:t.form}{locale==='de'?' (Englisch)':locale==='zh'?'（英文）':''}</a></div>
 </aside>
}
