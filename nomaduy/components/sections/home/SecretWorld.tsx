const copy: Record<string, [string, string, string]> = {
 es: ['Otra herramienta para tu viaje', 'Secret World reúne lugares para descubrir, itinerarios y audioguías para organizar tus recorridos desde el celular.', 'Conocer Secret World'],
 en: ['Another tool for your trip', 'Secret World brings together places to discover, itineraries and audio guides to help you plan your travels on your phone.', 'Explore Secret World'],
 pt: ['Mais uma ferramenta para sua viagem', 'O Secret World reúne lugares para descobrir, roteiros e audioguias para organizar seus passeios pelo celular.', 'Conhecer o Secret World'],
 de: ['Ein weiteres Werkzeug für deine Reise', 'Secret World bietet Reiseziele, Routen und Audioguides, mit denen du deine Ausflüge auf dem Handy planen kannst.', 'Secret World entdecken'],
 zh: ['为旅途多备一个工具', 'Secret World 汇集值得探索的地点、行程和语音导览，方便你用手机规划旅行。', '了解 Secret World'],
 ru: ['Ещё один инструмент для путешествий', 'Secret World предлагает интересные места, маршруты и аудиогиды, чтобы планировать поездки с телефона.', 'Открыть Secret World'],
 uk: ['Ще один інструмент для подорожей', 'Secret World пропонує цікаві місця, маршрути й аудіогіди, щоб планувати подорожі з телефона.', 'Відкрити Secret World'],
 sr: ['Још један алат за путовање', 'Secret World нуди занимљива места, руте и аудио-водиче за планирање путовања на телефону.', 'Истражи Secret World'],
fr:["Un autre outil pour votre voyage","Secret World rassemble des lieux à découvrir, des itinéraires et des audioguides pour vous aider à planifier vos voyages sur votre téléphone.","Explorez le monde secret"]}
const affiliate: Record<string, string> = {
 es: 'Enlace de afiliado: NomadUY puede recibir una comisión si comprás.',
 en: 'Affiliate link: NomadUY may earn a commission if you purchase.',
 pt: 'Link de afiliado: a NomadUY pode receber uma comissão se você comprar.',
 de: 'Affiliate-Link: NomadUY kann bei einem Kauf eine Provision erhalten.',
 zh: '推广链接：如果你购买，NomadUY 可能获得佣金。',
 ru: 'Партнёрская ссылка: NomadUY может получить комиссию при покупке.',
 uk: 'Партнерське посилання: NomadUY може отримати комісію за покупку.',
 sr: 'Партнерски линк: NomadUY може добити провизију ако купите.',
fr:"Lien d'affiliation : NomadUY peut gagner une commission si vous achetez."}
export default function SecretWorld({locale}: {locale: string}) {
 const [eyebrow, description, action] = copy[locale] ?? copy.es
 return <section id="secret-world" className="secret-world" aria-labelledby="secret-world-title">
  <div><p className="ne-eyebrow">{eyebrow}</p><h2 id="secret-world-title">Secret World</h2><p>{description}</p></div>
  <div><a data-button-kind="secondary" href="https://sworld.co.uk/digistore24/#aff=infod635&cam=nomaduy" target="_blank" rel="sponsored noopener noreferrer">{action}</a><small>{affiliate[locale] ?? affiliate.es}</small></div>
 </section>
}
