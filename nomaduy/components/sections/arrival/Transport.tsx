'use client'
import PreviewCard from '@/components/ui/PreviewCard'
import {useLocale} from 'next-intl'
import {transport} from '@/lib/discover'
import {localizeHref} from '@/lib/locale'
import Directory from '@/components/sections/discover/Directory'
const copy={
 es:{title:'Apps para trasladarte en Uruguay',intro:'Elegí según tu recorrido: traslados urbanos, ómnibus entre ciudades, viajes compartidos o alquiler de autos. Revisá cobertura, disponibilidad y precio antes de confirmar.',city:'Moverte por la ciudad',country:'Viajar por el país',car:'Alquilar un auto',more:'Más opciones de alquiler de autos'},
 en:{title:'Transport apps in Uruguay',intro:'Choose for your journey: city rides, intercity buses, shared rides or car rental. Check coverage, availability and price before confirming.',city:'Getting around the city',country:'Travelling around Uruguay',car:'Renting a car',more:'More car rental options'},
 pt:{title:'Aplicativos de transporte no Uruguai',intro:'Escolha conforme o trajeto: viagens urbanas, ônibus entre cidades, caronas ou aluguel de carros. Confira cobertura, disponibilidade e preço antes de confirmar.',city:'Circular pela cidade',country:'Viajar pelo país',car:'Alugar um carro',more:'Mais opções de aluguel de carros'},
}
export default function Transport(){
 const locale=useLocale(),t=copy[locale==='en'||locale==='pt'?locale:'es']
 const group=(titles:string[])=>titles.flatMap(title=>transport.filter(item=>item.title===title))
 return <PreviewCard id="apps-transporte" className="arrival-transport"><summary><h2>{t.title}</h2></summary><p>{t.intro}</p><h3>{t.city}</h3><Directory items={group(['Uber','Cabify','Voy en Taxi','Cómo Ir'])}/><h3>{t.country}</h3><Directory items={group(['URUBUS','Tres Cruces','Viatik'])}/><h3>{t.car}</h3><Directory items={group(['TripWip'])}/><p><a href={localizeHref('/servicios#autos',locale)}>{t.more}</a></p></PreviewCard>
}
