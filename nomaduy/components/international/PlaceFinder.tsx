'use client'
import {useState} from 'react'
import Image from 'next/image'
import PlacePhotoCredit from '@/components/photos/PlacePhotoCredit'
import type {Place} from '@/types/place'

const copy:Record<string,string[]>={
 de:['Orte in Uruguay vergleichen','Passe die drei Filter an und vergleiche die passenden Orte. Die Bewertungen von 1 bis 5 sind redaktionelle Richtwerte.','Lebenshaltungskosten','Ländlich bis städtisch','Größe des Ortes','Empfohlene Orte','Ortsprofil auf Englisch öffnen'],
 zh:['比较乌拉圭的居住地点','调整三个筛选条件，比较适合你的地点。1至5分为编辑参考评分。','生活成本','乡村到城市','城镇规模','推荐地点','查看英文地点介绍'],
 ru:['Сравнить места для жизни в Уругвае','Настройте три фильтра и сравните подходящие места. Оценки от 1 до 5 — ориентиры редакции.','Стоимость жизни','От сельской местности к городу','Размер населённого пункта','Подходящие места','Открыть описание на английском'],
 uk:['Порівняти місця для життя в Уругваї','Налаштуйте три фільтри та порівняйте відповідні місця. Оцінки від 1 до 5 — редакційні орієнтири.','Вартість життя','Від сільської місцевості до міста','Розмір населеного пункту','Рекомендовані місця','Відкрити опис англійською'],
 sr:['Упоредите места за живот у Уругвају','Подесите три филтера и упоредите одговарајућа места. Оцене од 1 до 5 су уредничке смернице.','Трошкови живота','Од села до града','Величина места','Препоручена места','Отворите опис на енглеском'],
fr:["Comparer les lieux en Uruguay","Ajustez les trois filtres et comparez les emplacements appropriés. Les notes de 1 à 5 sont des lignes directrices éditoriales.","Coût de la vie","Du rural au urbain","Taille du lieu","Lieux recommandés","Ouvrir le profil de localisation en anglais"]}
export default function PlaceFinder({locale,places}:{locale:string;places:Place[]}){
 const t=copy[locale]??copy.de
 const [values,setValues]=useState([3,3,3])
 const ranked=places.map(place=>({place,score:[place.costOfLiving,place.urbanRural,place.population].reduce((sum,v,i)=>sum+Math.abs(v-values[i]),0)})).sort((a,b)=>a.score-b.score||a.place.title.localeCompare(b.place.title)).slice(0,8)
 return <section id="comparar-lugares" className="intl-place-finder" data-topic-theme="living" aria-labelledby="place-finder-title">
  <h2 id="place-finder-title">{t[0]}</h2><p>{t[1]}</p>
  <div className="intl-place-sliders">{values.map((value,i)=><label key={i} htmlFor={'place-filter-'+i}>{t[i+2]} <strong>{value}/5</strong><input id={'place-filter-'+i} type="range" min={1} max={5} step={1} value={value} onChange={event=>setValues(current=>current.map((v,n)=>n===i?Number(event.target.value):v))}/></label>)}</div>
  <h3>{t[5]}</h3><div className="service-cards-grid" aria-live="polite">{ranked.map(({place})=><article key={place.slug.current} className="arrival-card intl-place-result">
   {place.photos?.[0]&&<><Image src={place.photos[0].url} alt={place.title} width={600} height={400} sizes="(max-width:650px) 90vw, 450px"/><PlacePhotoCredit photo={place.photos[0]}/></>}
   <h3>{place.title}</h3><p>{place.region}</p><dl>{[place.costOfLiving,place.urbanRural,place.population].map((v,i)=><div key={i}><dt>{t[i+2]}</dt><dd>{v}/5</dd></div>)}</dl>
   <a href={'/en/vivir/lugares/'+place.slug.current} target="_blank" rel="noopener noreferrer">{t[6]}</a>
  </article>)}</div>
 </section>
}
