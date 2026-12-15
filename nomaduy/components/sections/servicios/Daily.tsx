import Electric from './Electric'
import NomadContact from '@/components/NomadContact'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import CarBudget from './CarBudget'

export const topics = [
 ['comprar-auto','Autos a nafta y eléctricos','Petrol and electric cars','Carros a gasolina e elétricos'],
 ['mascotas','Hoteles y servicios para mascotas','Pet boarding and care','Hospedagem e serviços para pets'],
 ['alimentacion','Sin gluten y alimentación especial','Gluten-free and specialty foods','Sem glúten e alimentação especial'],
]
const cars = [
 ["Suzuki Alto","1.0 GL M/T",13990,"2020",7850],
 ["Fiat Mobi","Like 1.0",14390,"2023",10900],
 ["Renault Kwid","Evolution 1.0 SCe",14500,"2023",9550],
 ["Citroën C3","1.0 M/T Live",15990,"2020",10400],
 ["Suzuki Celerio","1.0 GL M/T",15990,"2020",9450],
 ["Fiat Strada","Endurance Cabina Plus 1.3 M/T",16490,"2022",13650],
 ["Hyundai HB20","1.0 Comfort M/T",16990,"2022",12000],
 ["Suzuki Swift","Hybrid 1.2 GL M/T",16990,"2022",12850],
 ["Fiat Argo","Endurance 1.3 M/T",17990,"2023",13300],
 ["Peugeot 208","Active 1.0 BVM5",17990,"2022",12000],
 ["Chevrolet Onix","LT 1.0",18990,"2022",12450],
 ["Nissan Versa","Drive Sense 1.6 M/T",23990,"2022",14950],
 ["Renault Duster","Intens Plus 1.6 SCe M/T",24500,"2022",14250],
 ["Toyota Yaris","Hatch 1.5 XLS CVT",25990,"2023",14500],
 ["Chevrolet Tracker","LT 1.2 Turbo A/T",27990,"2022",17450],
 ["Hyundai Creta","Safe 1.0 T-GDi A/T",29990,"2023",18400],
 ["Nissan Kicks","1.0T Sense EDC",31990,"2023",18200],
 ["Honda HR-V","EX-L 1.5 CVT",34900,"2022",18300],
 ["Toyota Corolla","Hybrid XEI 1.8 e-CVT",35990,"2020",20750],
 ["Toyota Hilux","2.7 VVT-i SR 4x2",41990,"2020",41850]
] as const

export default function Daily({locale,i,carsOnly=false,topic}:{locale:string;i:number;carsOnly?:boolean;topic?:string}){
 const t=(es:string,en:string,pt:string)=>[es,en,pt][i]
 const usd=(price:number)=>price.toLocaleString(['es-UY','en-US','pt-BR'][i])
 const link=(title:string,url:string)=><a href={url} {...linkTarget(url)}>{title} ↗</a>

 const map=(q:string)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' Uruguay')
 const listings=[
 [
 ['Malú Ranch','https://www.maluranchhotelcanino.com/',t('Hotel canino en Montevideo','Dog boarding in Montevideo','Hotel para cães em Montevidéu')],
 ['Siete Perros','https://sieteperros.uy/',t('Guardería y estadías para perros','Dog daycare and boarding','Creche e hospedagem para cães')],
 ['Purritos','https://animaliahotels.com/uy/hoteles-para-mascotas/purritos/',t('Hotel para gatos en Malvín','Cat boarding in Malvín','Hotel para gatos em Malvín')],
 ['Laikacare','https://care.laika.com.uy/',t('Planes de salud para perros y gatos','Health plans for cats and dogs','Planos de saúde para cães e gatos')],
 ],
 [
 ['Cero Gluten','https://cerogluten.uy/collections/all',t('Alimentos sin gluten','Gluten-free groceries','Alimentos sem glúten')],
 ['Delishop','https://delishop.com.uy/',t('Filtros sin lactosa, sin azúcar, vegano y sin gluten','Filters for lactose-free, sugar-free, vegan and gluten-free products','Filtros sem lactose, sem açúcar, vegano e sem glúten')],
 ['Ivy Cocina Vegana','https://ivycocina.com/donde-comprar/',t('Puntos de venta de comida vegana','Where to buy vegan food','Pontos de venda de alimentos veganos')],
 ['Tienda Inglesa','https://www.tiendainglesa.com.uy/supermercado/categoria/almacen/7852',t('Buscá “leches sin lactosa” y elegí tu sucursal','Search for “leches sin lactosa” and select a store','Busque “leches sin lactosa” e selecione a loja')],
 ['MSP','https://www.gub.uy/ministerio-salud-publica/comunicacion/publicaciones/listado-empresas-elaboradoras-alimentos-libres-gluten',t('Listado de elaboradores de alimentos libres de gluten','Gluten-free food producer list','Lista de produtores de alimentos sem glúten')],
 ['MonteviData','https://montevidata.montevideo.gub.uy/salud/alimentos-libres-de-gluten',t('Registro de alimentos libres de gluten en Montevideo','Montevideo gluten-free food registry','Registro de alimentos sem glúten em Montevidéu')],
 ]]
 if(topic==='comprar-auto' && !carsOnly) {
 const guide='/vivir-en-uruguay/autos-y-electricos'
 return <>
 <p>{t('Compará modelos nuevos y usados y estimá cuánto cuesta mantener un auto.','Compare new and used models and estimate the cost of running a car.','Compare modelos novos e usados e estime os custos de manter um carro.')}</p>
 <div className="services-shortcuts">
 <a href={localizeHref(guide,locale)}>{t('Precios y dónde comprar','Prices and dealers','Preços e onde comprar')} →</a>
 <a href={localizeHref(guide+'#electricos',locale)}>{t('Eléctricos y red de carga','EVs and charging','Elétricos e recarga')} →</a>
 <a href={localizeHref(guide+'#calculadora-auto',locale)}>{t('Calcular gastos','Estimate costs','Calcular custos')} →</a>
 </div><NomadContact locale={locale} topic={topics[0][i+1]}/></>
 }
 return <>
 {(!topic || topic===topics[0][0]) && <section className={topic?undefined:'arrival-card'} id={topic?undefined:topics[0][0]}>
 {!topic && <h2>{topics[0][i+1]}</h2>}
 {!carsOnly && <p><a href={localizeHref('/vivir-en-uruguay/autos-y-electricos',locale)}>{t('Abrir guía de autos y calculadora','Open car guide and calculator','Abrir guia de carros e calculadora')} →</a></p>}
 <h3>{t('Qué pagás al comprar y al circular','Purchase and running costs','Custos de compra e circulação')}</h3>
 <p>{t('Al comprar, pedí el precio final con empadronamiento y chapas o, si es usado, sumá transferencia, escribano y revisión mecánica. Antes de señar, consultá deudas y multas con matrícula y padrón en','Ask for registration and plates in the new car quote. For a used car, budget for transfer, notary and inspection. Before paying a deposit, check outstanding tax and fines with the plate and vehicle registration number at','Peça o valor final com registro e placas. Para usados, inclua transferência, tabelião e revisão mecânica. Antes do sinal, consulte débitos e multas com a placa e o número de registro no')} {link('SUCIVE','https://www.sucive.gub.uy/')}.</p>
 <p>{t('La patente es anual. En 2026, la tasa general de categoría A para autos a combustión es 5% del valor de mercado sin IVA al empadronar un 0 km y 4,5% del valor de mercado para usados. El aforo puede diferir del precio de compra. Los eléctricos tienen otras tasas.','Annual tax for category A combustion cars in 2026 generally uses 5% of market value before VAT at first registration and 4.5% of assessed market value for used cars. This can differ from the purchase price. EV rates differ.','Em 2026, o imposto anual de carros a combustão da categoria A é, em geral, 5% do valor de mercado sem IVA no primeiro registro e 4,5% do valor de mercado para usados. A avaliação pode diferir do preço pago. Elétricos têm outras taxas.')} {link('Congreso de Intendentes','https://www.gub.uy/congreso-intendentes/comunicacion/noticias/congreso-intendentes-aprueba-unanimidad-valor-patente-rodados-para-ano-2026')}</p>
 <p>{t('El seguro obligatorio (SOA) cubre daños personales a terceros. Cotizá aparte daños materiales, robo y cobertura propia. Si tu póliza incluye SOA, contalo una sola vez.','Compulsory SOA insurance covers third-party bodily injury. Ask separately about property damage, theft and own damage. Count SOA only once if included.','O seguro obrigatório SOA cobre danos pessoais a terceiros. Consulte danos materiais, roubo e danos próprios. Se a apólice incluir SOA, conte uma vez só.')} {link('BCU','https://usuariofinanciero.bcu.gub.uy/seguros/tipos-de-seguros/')}</p>
 <Electric i={i}/>
 <div id="calculadora-auto" style={{scrollMarginTop:90}}><CarBudget i={i}/></div>
 <p>{t('Incluí cubiertas y service en mantenimiento. Quedan fuera la compra, la financiación y la pérdida de valor.','Include tyres and servicing in maintenance. Purchase, financing and depreciation are excluded.','Inclua pneus e revisões na manutenção. Compra, financiamento e depreciação ficam de fora.')} {link('Súper 95 · URSEA','https://www.gub.uy/unidad-reguladora-servicios-energia-agua/comunicacion/noticias/ursea-determino-valor-del-pmit-poder-ejecutivo-actualizo-pvp-1')}</p>
 <details className="car-prices"><summary>{t('Otros 20 modelos · nuevos y usados en USD','20 more models · new and used in USD','Outros 20 modelos · novos e usados em USD')}</summary>
 <p>{t('0 km según versión al 12/12/2026. Usados según tasación de venta entre particulares al 22/11/2026, con 15.000 km por año. El usado corresponde al modelo en general y puede variar de versión o generación. Confirmá precio y disponibilidad.','New prices by trim on 12 Dec 2026. Used private sale estimates on 22 Nov 2026 assume 15,000 km per year. Used estimates cover the model and may differ in trim or generation. Check prices and availability.','Preços novos por versão em 12/12/2026. Usados estimados para venda particular em 22/11/2026, com 15.000 km por ano. Os usados são por modelo e podem variar em versão ou geração. Confirme preço e disponibilidade.')}</p>
 <table><thead><tr><th scope="col">{t('Modelo','Model','Modelo')}</th><th scope="col">0 km</th><th scope="col">{t('Usado','Used','Usado')}</th></tr></thead>
 <tbody>{cars.map(([model,trim,price,year,used])=><tr key={model}><th scope="row">{model}<small>{trim} · 0 km</small></th><td>{usd(price)}</td><td>{usd(used)}<small>{year}</small></td></tr>)}</tbody></table></details>
 <p>{link('Autoblog Uruguay · 0 km','https://www.autoblog.com.uy/p/precios-0km.html')} · {link('Drivo · '+t('usados','used','usados'),'https://www.drivo.com.uy/blog/patente-2027-por-marca-y-modelo')}</p>
 <h3>{t('Dónde comprar','Where to buy','Onde comprar')}</h3>
 <p>{link('Car One','https://carone.com.uy/autos-usados-y-0km')} · {link('Automotora 2000','https://automotora2000.uy/categoria-producto/usados/')} · {link('Nissan Uruguay','https://store.nissan.com.uy/home')}</p>
 <NomadContact locale={locale} topic={topics[0][i+1]}/>
 </section>}
 {!carsOnly && listings.map((items,j)=>(!topic || topic===topics[j+1][0]) && <section key={j} id={topic?undefined:topics[j+1][0]} className={topic?undefined:'arrival-card'}>
 {!topic && <h2>{topics[j+1][i+1]}</h2>}
 <p>{j===0?t('Antes de reservar, preguntá por vacunas, adaptación, supervisión nocturna, traslado y atención veterinaria. Confirmá si cobran por día o por noche.','Before booking, ask about vaccines, trial visits, overnight supervision, transport and vet care. Check whether rates are per day or night.','Antes de reservar, consulte vacinas, adaptação, supervisão noturna, transporte e atendimento veterinário. Confirme a cobrança por dia ou noite.'):t('Confirmá stock y reparto a tu localidad. Si tenés celiaquía, verificá el producto específico y consultá por contaminación cruzada. Un filtro de tienda por sí solo no garantiza que sea apto.','Check local stock and delivery. For coeliac disease, verify each product and ask about cross-contact. Store filters alone do not guarantee suitability.','Confira estoque e entrega na sua cidade. Em caso de doença celíaca, verifique cada produto e pergunte sobre contaminação cruzada. O filtro da loja por si só não garante a adequação.')}</p>
 <ul>{items.map(([name,url,note])=><li key={url}>{link(name,url)} · {note}</li>)}</ul>
 <p>{j===0?link(t('Buscar veterinarias en el mapa','Find vets on the map','Buscar veterinários no mapa'),map('veterinaria')):link(t('Buscar tiendas sin gluten en el mapa','Find gluten-free stores on the map','Buscar lojas sem glúten no mapa'),map('tienda sin gluten'))}</p>
 <NomadContact locale={locale} topic={topics[j+1][i+1]}/>
 </section>)}
 </>
}
