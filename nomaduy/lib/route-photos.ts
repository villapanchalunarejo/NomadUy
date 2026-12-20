import photos from './route-photos.json'
import type {Ruta,RutaPhoto} from '@/types'
/** Explicit photos matched to each itinerary; no random location fallback. */
export function withRoutePhoto(route:Ruta):Ruta {
 if(route.coverImage?.url)return route
 const photo=(photos as Record<string,RutaPhoto>)[route.slug.current]
 if(!photo)return route
 return {...route,coverImage:photo,photos:[photo,...(route.photos??[]).filter(p=>p.url!==photo.url)]}
}
