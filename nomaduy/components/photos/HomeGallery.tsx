'use client'
import easternUI from '@/lib/international/eastern-ui.json'
import {CaretLeft,CaretRight} from '@phosphor-icons/react'
import {useState} from 'react'
import Image from 'next/image'
import {storyPhotos,photoLanguage} from '@/lib/photo-story'
const names=['piriapolis','colonia','lunarejo','punta-diablo','montevideo','la-paloma','cabo-polonio','quebrada','mercedes','vinedos','frontera-brasil']
export default function HomeGallery({locale}:{locale:string}){
 const [index,setIndex]=useState(0),i=photoLanguage(locale),photos=names.map(n=>storyPhotos.find(p=>p.name===n)!),p=photos[index]
 const ui=locale in easternUI?easternUI[locale as keyof typeof easternUI]:null
 const t=ui?.gallery??[['Uruguay en fotos','Foto anterior','Foto siguiente','Ver foto'],['Uruguay in photos','Previous photo','Next photo','View photo'],['Uruguai em fotos','Foto anterior','Próxima foto','Ver foto'],['Uruguay in Bildern','Vorheriges Foto','Nächstes Foto','Foto ansehen'],['乌拉圭影像','上一张','下一张','查看照片']][i]
 const move=(n:number)=>setIndex(v=>(v+n+photos.length)%photos.length)
 return <section className="home-gallery" aria-label={t[0]} aria-roledescription={ui?.galleryRole??['galería','gallery','galeria','Galerie','画廊'][i]}>
  <div className="gallery-title"><span>{t[0]}</span><span aria-live="polite">{index+1} / {photos.length}</span></div>
  <figure className="gallery-main"><Image key={p.name} src={'/images/editorial/'+p.name+'.jpg'} alt={p.labels[i]} width={1200} height={1400} priority={index===0} fetchPriority={index===0?'high':undefined} sizes="(max-width:800px) 90vw, 52vw"/>
   <figcaption><strong>{p.labels[i]}</strong><span><a href={p.source} target="_blank" rel="noopener noreferrer">{p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a></span></figcaption>
  </figure>
  <div className="gallery-controls"><button data-button-kind="icon" type="button" onClick={()=>move(-1)} aria-label={t[1]}><CaretLeft size={18} aria-hidden="true"/></button><div className="gallery-thumbs">{photos.map((photo,n)=><button type="button" key={photo.name} aria-label={t[3]+' '+photo.labels[i]} aria-pressed={n===index} onClick={()=>setIndex(n)}><Image src={'/images/editorial/'+photo.name+'.jpg'} alt="" width={80} height={66} sizes="(max-width:800px) 64px, 80px" loading="lazy"/></button>)}</div><button data-button-kind="icon" type="button" onClick={()=>move(1)} aria-label={t[2]}><CaretRight size={18} aria-hidden="true"/></button></div>
 </section>
}
