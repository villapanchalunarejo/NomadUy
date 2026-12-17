import Image from 'next/image'
import photos from '@/lib/editorial-photos.json'
import { localizeHref } from '@/lib/locale'
import { arrivalLocale } from '@/lib/arrival-links'
const places = [
 {name:'colonia',title:'Colonia del Sacramento',href:'/vivir?place=colonia-del-sacramento',copy:['Historia, río y una vida a otra escala.','History, river views and a different pace of life.','História, rio e uma vida em outro ritmo.']},
 {name:'piriapolis',title:'Piriápolis',href:'/vivir/lugares/piriapolis',copy:['La costa entre cerros y vida de barrio.','Coastal life between hills and neighbourhoods.','Vida no litoral entre morros e bairros.']},
 {name:'lunarejo',title:'Valle del Lunarejo',href:'/conocer-uruguay',copy:['Naturaleza y comunidad en el norte.','Nature and community in northern Uruguay.','Natureza e comunidade no norte.']},
]
export default function EditorialPlaces({locale}:{locale:string}) {
 const i={es:0,en:1,pt:2}[arrivalLocale(locale)]
 return <section className="roam-places" aria-labelledby="editorial-places-title">
  <div className="roam-section-heading"><div><span className="uy-category">{['UN PAÍS, MUCHAS FORMAS DE VIVIR','ONE COUNTRY, MANY WAYS TO LIVE','UM PAÍS, MUITAS FORMAS DE VIVER'][i]}</span>
  <h2 id="editorial-places-title">{['Encontrá tu lugar en Uruguay','Find your place in Uruguay','Encontre seu lugar no Uruguai'][i]}</h2>
  <p>{['Conocé la costa, las ciudades y el interior antes de elegir dónde instalarte.','Explore the coast, cities and countryside before choosing where to settle.','Conheça o litoral, as cidades e o interior antes de escolher onde morar.'][i]}</p></div>
  <a href={localizeHref('/vivir',locale)}>{['Comparar lugares','Compare places','Comparar lugares'][i]} →</a></div>
  <div className="roam-places-grid">{places.map(p=>{
    const photo=photos.find(image=>image.name===p.name)!
    return <figure key={p.name}>
      <a href={localizeHref(p.href,locale)}><Image src={'/images/editorial/'+p.name+'.jpg'} alt={p.title} width={600} height={750} sizes="(max-width:600px) 88vw, 30vw" />
        <h3>{p.title} →</h3><p>{p.copy[i]}</p></a>
      <figcaption><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a> · {['Recorte','Cropped','Recorte'][i]}</figcaption>
    </figure>
  })}</div>
 </section>
}
