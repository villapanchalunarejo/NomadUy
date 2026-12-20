import Image from 'next/image'
import {placePhoto} from '@/lib/place-photos'
import PlacePhotoCredit from '@/components/photos/PlacePhotoCredit'
import {cityCosts,cityCostCopy} from '@/lib/city-costs'
import {localizeHref} from '@/lib/locale'
import {linkTarget} from '@/lib/link-target'
export default function CityCosts({locale}:{locale:string}) {
 const c=cityCostCopy[locale as keyof typeof cityCostCopy]??cityCostCopy.en
 const editorial=!['es','en','pt'].includes(locale)
 return <section className="city-costs" id="costos-por-localidad" aria-label={c[0]}><h2>{c[0]}</h2><p>{c[1]}</p><ul>{cityCosts.map(([slug,name,department,cost])=>{
 const photo=placePhoto(slug)
 const href=localizeHref('/vivir/lugares/'+slug,locale)
 return <li key={slug}>{photo&&<><div className="city-cost-photo"><Image sizes="(max-width:600px) 90vw, (max-width:1000px) 45vw, 30vw" src={photo.url} alt={photo.alt??name} width={600} height={400} loading="lazy"/></div><PlacePhotoCredit photo={photo}/></>}<h3>{name}</h3><span>{department}</span><p>{c[2]}: <strong>{cost}/5</strong></p><a href={href} {...linkTarget(href)}>{c[3]}{editorial?' (EN)':''}</a></li>
 })}</ul></section>
}
