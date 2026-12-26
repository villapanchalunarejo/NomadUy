import PreviewCard from '@/components/ui/PreviewCard'

import DataTable from '@/components/ui/DataTable'
import { topics,cars,dailyListings } from '@/lib/daily-options'
export { topics }
import Electric from './Electric'
import NomadContact from '@/components/NomadContact'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import CarBudget from './CarBudget'

export default function Daily({locale,i,carsOnly=false,topic,showContact=true}:{locale:string;i:number;carsOnly?:boolean;topic?:string;showContact?:boolean}){
 const t=(es:string,en:string,pt:string)=>[es,en,pt][i]
 const usd=(price:number)=>price.toLocaleString(['es-UY','en-US','pt-BR'][i])
 const link=(title:string,url:string)=><a href={url} {...linkTarget(url)}>{title}</a>

 const map=(q:string)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' Uruguay')
 const listings=dailyListings(i)
 if(topic==="comprar-auto" && !carsOnly) {
 const guide='/vivir-en-uruguay/autos-y-electricos'
 return <>
 <p>{t('Compará modelos nuevos y usados y estimá cuánto cuesta mantener un auto.','Compare new and used models and estimate the cost of running a car.','Compare modelos novos e usados e estime os custos de manter um carro.')}</p>
 <div className="services-shortcuts">
 <a data-button-kind="secondary" href={localizeHref(guide,locale)}>{t('Precios y dónde comprar','Prices and dealers','Preços e onde comprar')}</a>
 <a data-button-kind="secondary" href={localizeHref(guide+'#electricos',locale)}>{t('Eléctricos y red de carga','EVs and charging','Elétricos e recarga')}</a>
 <a data-button-kind="secondary" href={localizeHref(guide+'#calculadora-auto',locale)}>{t('Calcular gastos','Estimate costs','Calcular custos')}</a>
 </div>{showContact&&<NomadContact locale={locale} topic={topics[0][i+1]}/>}</>
 }
 return <>
 {(!topic || topic===topics[0][0]) && <section className={topic?undefined:'arrival-card'} id={topic?undefined:topics[0][0]}>
 {!topic && <h2>{topics[0][i+1]}</h2>}
 {!carsOnly && <p><a href={localizeHref('/vivir-en-uruguay/autos-y-electricos',locale)}>{t('Abrir guía de autos y calculadora','Open car guide and calculator','Abrir guia de carros e calculadora')}</a></p>}
 <h3>{t('Qué pagás al comprar y al circular','Purchase and running costs','Custos de compra e circulação')}</h3>
 <p>{t('Al comprar, pedí el precio final con empadronamiento y chapas o, si es usado, sumá transferencia, escribano y revisión mecánica. Antes de señar, consultá deudas y multas con matrícula y padrón en','Ask for registration and plates in the new car quote. For a used car, budget for transfer, notary and inspection. Before paying a deposit, check outstanding tax and fines with the plate and vehicle registration number at','Peça o valor final com registro e placas. Para usados, inclua transferência, tabelião e revisão mecânica. Antes do sinal, consulte débitos e multas com a placa e o número de registro no')} {link('SUCIVE','https://www.sucive.gub.uy/')}.</p>
 <p>{t('La patente es anual. En 2026, la tasa general de categoría A para autos a combustión es 5% del valor de mercado sin IVA al empadronar un 0 km y 4,5% del valor de mercado para usados. El aforo puede diferir del precio de compra. Los eléctricos tienen otras tasas.','Annual tax for category A combustion cars in 2026 generally uses 5% of market value before VAT at first registration and 4.5% of assessed market value for used cars. This can differ from the purchase price. EV rates differ.','Em 2026, o imposto anual de carros a combustão da categoria A é, em geral, 5% do valor de mercado sem IVA no primeiro registro e 4,5% do valor de mercado para usados. A avaliação pode diferir do preço pago. Elétricos têm outras taxas.')} {link('Congreso de Intendentes','https://www.gub.uy/congreso-intendentes/comunicacion/noticias/congreso-intendentes-aprueba-unanimidad-valor-patente-rodados-para-ano-2026')}</p>
 <p>{t('El seguro obligatorio (SOA) cubre daños personales a terceros. Cotizá aparte daños materiales, robo y cobertura propia. Si tu póliza incluye SOA, contalo una sola vez.','Compulsory SOA insurance covers third-party bodily injury. Ask separately about property damage, theft and own damage. Count SOA only once if included.','O seguro obrigatório SOA cobre danos pessoais a terceiros. Consulte danos materiais, roubo e danos próprios. Se a apólice incluir SOA, conte uma vez só.')} {link('BCU','https://usuariofinanciero.bcu.gub.uy/seguros/tipos-de-seguros/')}</p>
 <Electric i={i}/>
 <div id="calculadora-auto" style={{scrollMarginTop:90}}><CarBudget i={i}/></div>
 <p>{t('Incluí cubiertas y service en mantenimiento. Quedan fuera la compra, la financiación y la pérdida de valor.','Include tyres and servicing in maintenance. Purchase, financing and depreciation are excluded.','Inclua pneus e revisões na manutenção. Compra, financiamento e depreciação ficam de fora.')} {link('Súper 95 · URSEA','https://www.gub.uy/unidad-reguladora-servicios-energia-agua/comunicacion/noticias/ursea-determino-valor-del-pmit-poder-ejecutivo-actualizo-pvp-1')}</p>
 <PreviewCard className="car-prices"><summary>{t('Otros 20 modelos · nuevos y usados en USD','20 more models · new and used in USD','Outros 20 modelos · novos e usados em USD')}</summary>
 <p>{t('0 km según versión al 12/12/2026. Usados según tasación de venta entre particulares al 22/11/2026, con 15.000 km por año. El usado corresponde al modelo en general y puede variar de versión o generación. Confirmá precio y disponibilidad.','New prices by trim on 12 Dec 2026. Used private sale estimates on 22 Nov 2026 assume 15,000 km per year. Used estimates cover the model and may differ in trim or generation. Check prices and availability.','Preços novos por versão em 12/12/2026. Usados estimados para venda particular em 22/11/2026, com 15.000 km por ano. Os usados são por modelo e podem variar em versão ou geração. Confirme preço e disponibilidade.')}</p>
 <DataTable label={t("Precios de autos en USD","Car prices in USD","Preços de carros em USD")}><thead><tr><th scope="col">{t('Modelo','Model','Modelo')}</th><th scope="col">0 km</th><th scope="col">{t('Usado','Used','Usado')}</th></tr></thead>
 <tbody>{cars.map(([model,trim,price,year,used])=><tr key={model}><th scope="row">{model}<small>{trim} · 0 km</small></th><td>{usd(price)}</td><td>{usd(used)}<small>{year}</small></td></tr>)}</tbody></DataTable></PreviewCard>
 <p>{link('Autoblog Uruguay · 0 km','https://www.autoblog.com.uy/p/precios-0km.html')} · {link('Drivo · '+t('usados','used','usados'),'https://www.drivo.com.uy/blog/patente-2027-por-marca-y-modelo')}</p>
 <h3>{t('Dónde comprar','Where to buy','Onde comprar')}</h3>
 <p>{link('Car One','https://carone.com.uy/autos-usados-y-0km')} · {link('Automotora 2000','https://automotora2000.uy/categoria-producto/usados/')} · {link('Nissan Uruguay','https://store.nissan.com.uy/home')}</p>
 {showContact&&<NomadContact locale={locale} topic={topics[0][i+1]}/>}
 </section>}
 {!carsOnly && listings.map((items,j)=>(!topic || topic===topics[j+1][0]) && <section key={j} id={topic?undefined:topics[j+1][0]} className={topic?undefined:'arrival-card'}>
 {!topic && <h2>{topics[j+1][i+1]}</h2>}
 <p>{j===0?t('Antes de reservar, preguntá por vacunas, adaptación, supervisión nocturna, traslado y atención veterinaria. Confirmá si cobran por día o por noche.','Before booking, ask about vaccines, trial visits, overnight supervision, transport and vet care. Check whether rates are per day or night.','Antes de reservar, consulte vacinas, adaptação, supervisão noturna, transporte e atendimento veterinário. Confirme a cobrança por dia ou noite.'):t('Confirmá stock y reparto a tu localidad. Si tenés celiaquía, verificá el producto específico y consultá por contaminación cruzada. Un filtro de tienda por sí solo no garantiza que sea apto.','Check local stock and delivery. For coeliac disease, verify each product and ask about cross-contact. Store filters alone do not guarantee suitability.','Confira estoque e entrega na sua cidade. Em caso de doença celíaca, verifique cada produto e pergunte sobre contaminação cruzada. O filtro da loja por si só não garante a adequação.')}</p>
 <ul>{items.map(([name,url,note])=><li key={url}>{link(name,url)} · {note}</li>)}</ul>
 <p>{j===0?link(t('Buscar veterinarias en el mapa','Find vets on the map','Buscar veterinários no mapa'),map('veterinaria')):link(t('Buscar tiendas sin gluten en el mapa','Find gluten-free stores on the map','Buscar lojas sem glúten no mapa'),map('tienda sin gluten'))}</p>
 {showContact&&<NomadContact locale={locale} topic={topics[j+1][i+1]}/>}
 </section>)}
 </>
}
