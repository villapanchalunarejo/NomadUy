import { linkTarget } from '@/lib/link-target'

const electric = [
 ['Changan Lumin','EV',11990],
 ['JMEV 3','31,9 kWh',15990,2026,14490,14990],
 ['Geely EX2','Pro',20790],
 ['BYD Seagull','EV380 GSi',20990,2025,17200,19400],
 ['GAC Aion UT','44,12 kWh',21990],
 ['Dongfeng Nammi','430 EU',22990,'2025–26',18990,19950],
 ['BYD New E2 X','GS',25990,2024,18500,21000],
 ['BYD Yuan Pro','GS',27990,2025,23900,24900],
 ['Geely EX5','Urban',27990,2026,32500,33500],
 ['Volvo EX30','Core E40',39900],
] as const

export default function Electric({i}:{i:number}){
 const t=(es:string,en:string,pt:string)=>[es,en,pt][i]
 const link=(name:string,url:string)=><a href={url} {...linkTarget(url)}>{name} ↗</a>
 const usd=(n:number)=>n.toLocaleString(['es-UY','en-US','pt-BR'][i])
 return <div className="ev-panel" id="electricos">
 <h3>{t('Autos eléctricos en Uruguay','Electric cars in Uruguay','Carros elétricos no Uruguai')}</h3>
 <p>{t('En noviembre de 2026, los dos automóviles más vendidos fueron eléctricos. El Geely EX2 registró 387 unidades y el BYD New E2 X, 255.','In November 2026 the two best-selling passenger cars were electric. The Geely EX2 sold 387 units and the BYD New E2 X sold 255.','Em novembro de 2026, os dois automóveis mais vendidos foram elétricos. O Geely EX2 registrou 387 unidades e o BYD New E2 X, 255.')} {link('ACAU · Autoblog','https://www.autoblog.com.uy/2026/12/ventas-noviembre-2026.html?m=0')}</p>
 <h3>UTE Mueve · {t('Dónde cargar','Where to charge','Onde carregar')}</h3>
 <p>{t('La red pública de UTE cubre los 19 departamentos. Antes de salir, mirá en la app el conector, la potencia y la disponibilidad en tiempo real. Guardá una segunda parada por si la primera está ocupada. Podés pagar una carga puntual con tarjeta de crédito o débito desde la app.','UTE’s public network covers all 19 departments. Check connector type, power and live availability in the app. Pick a backup stop before setting off. Pay for individual sessions by debit or credit card in the app.','A rede pública da UTE cobre os 19 departamentos. Confira conector, potência e disponibilidade em tempo real no aplicativo. Escolha uma parada alternativa antes de viajar. Pague recargas avulsas com cartão de crédito ou débito pelo aplicativo.')}</p>
 <div className="ev-links">
 {link(t('Mapa de carga UTE','UTE charging map','Mapa de recarga UTE'),'https://ute.com.uy/movilidad-sostenible-carga')}
 {link('UTE Mueve · iPhone','https://apps.apple.com/uy/app/ute-mueve/id1463591379')}
 {link('UTE Mueve · Android','https://play.google.com/store/apps/details?id=movilidad.ute.com.ute_movilidad_app')}
 </div>
 <p>{link(t('Cobertura de UTE','UTE coverage','Cobertura da UTE'),'https://ute.com.uy/noticias/ute-inauguro-electrolinera-en-malvin-y-amplia-su-red-de-carga-publica-para-una-movilidad-sostenible')}</p>
 <h3>{t('Cargar en casa o en ruta','Charging at home or on the road','Recarga em casa ou na estrada')} · UYU · 2026</h3>
 <ul>
 <li>{link(t('Casa · Triple Horario','Home · Triple Horario','Casa · Triple Horario'),'https://portal.ute.com.uy/movilidad-sostenible-clientes')} · 00:00–07:00 · {usd(2.98)}/kWh</li>
 <li>UTE AC · {usd(10.4)}/kWh + {usd(54.8)} {t('por sesión','per session','por sessão')}</li>
 <li>UTE DC · {usd(11.8)}/kWh + {usd(132.9)} {t('por sesión','per session','por sessão')}</li>
 </ul>
 <p>{t('La tarifa nocturna depende de tu contrato. Si alquilás, consultá si el garaje permite instalar un cargador y cómo se mide el consumo. El cálculo excluye instalación, cargos fijos del hogar, estacionamiento y recargos por dejar el auto conectado sin cargar.','Off-peak pricing depends on your plan. If renting, ask whether you can install a charger and how usage is metered. Estimates exclude installation, fixed household charges, parking at chargers and idle fees.','O preço noturno depende do plano. Se alugar, confirme se pode instalar um carregador na garagem e como é medido o consumo. A estimativa exclui instalação, custos fixos da casa, estacionamento na estação e taxas por ociosidade.')}</p>
 <p>{t('Patente eléctrica de categoría A en 2026. Al empadronar un 0 km se aplica 3% del valor de mercado sin IVA. Para eléctricos usados al 31/12/2025, 2,25% del valor de mercado. Confirmá el importe en SUCIVE.','For category A EVs in 2026, first registration uses 3% of market value before VAT. EVs already used by 31 Dec 2025 use 2.25% of market value. Check SUCIVE.','Para elétricos da categoria A em 2026, o primeiro registro usa 3% do valor de mercado sem IVA. Para usados até 31/12/2025, 2,25% do valor de mercado. Confira no SUCIVE.')}</p>
 <details className="car-prices"><summary>{t('Ver 10 eléctricos · precios en USD','View 10 EVs · prices in USD','Ver 10 elétricos · preços em USD')}</summary>
 <p>{t('0 km al 12/12/2026. Avisos de usados de noviembre y diciembre de 2026. Las versiones pueden diferir, especialmente en el EX5. Para el New E2 X se muestra el E2 anterior. El guion indica que falta una referencia comparable. Antes de comprar, pedí un informe de salud de la batería y verificá la garantía restante.','New prices on 12 Dec 2026. Used listings from Nov–Dec 2026 may cover different trims, especially for the EX5. The New E2 X is shown alongside the earlier E2. A dash means no comparable quote. Ask for a battery health report and check remaining warranty.','Preços novos de 12/12/2026. Anúncios de usados de novembro e dezembro de 2026 podem incluir outras versões, especialmente no EX5. Para o New E2 X mostramos o E2 anterior. O traço indica falta de referência comparável. Peça um laudo da bateria e confira a garantia restante.')}</p>
 <table><thead><tr><th scope="col">{t('Modelo','Model','Modelo')}</th><th scope="col">0 km</th><th scope="col">{t('Usado','Used','Usado')}</th></tr></thead><tbody>
 {electric.map(([name,trim,price,year,min,max])=><tr key={name}><th scope="row">{name}<small>{trim}</small></th><td>{usd(price)}</td><td>{min && max?<>{usd(min)}–<wbr/>{usd(max)}<small>{year}</small></>:'—'}</td></tr>)}
 </tbody></table>
 <p>{link('Autoblog','https://www.autoblog.com.uy/p/precios-0km.html')} · {link('Drivo','https://www.drivo.com.uy/blog/autos-electricos-usados-uruguay')} · {link('Usado Justo · EX5','https://usadojusto.uy/precio/geely-ex5')}</p>
 </details>
 </div>
}
