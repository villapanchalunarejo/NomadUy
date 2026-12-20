import type {RutaPhoto} from '@/types'
export default function RoutePhotoCredit({photo,locale}:{photo:RutaPhoto;locale:string}){
 if(!photo.source)return null
 return <p className="route-photo-credit"><a href={photo.source} target="_blank" rel="noopener noreferrer" onClick={event=>event.stopPropagation()}>{photo.author}</a>{photo.license&&<> · <a href={photo.licenseUrl??photo.source} target="_blank" rel="noopener noreferrer" onClick={event=>event.stopPropagation()}>{photo.license}</a></>}{photo.reference&&<span> · {locale==='es'?'Foto de referencia':locale==='pt'?'Foto de referência':'Reference photo'}</span>}</p>
}
