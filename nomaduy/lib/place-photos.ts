import photos from './place-photos.json'
import type {Place, PlacePhoto} from '@/types/place'

export function placePhoto(slug: string): PlacePhoto | undefined {
 return (photos as Record<string, PlacePhoto>)[slug]
}

/** Each place has an explicit editorial selection, shared across every view and language. */
export function withPlacePhoto(place: Place): Place {
 const photo = placePhoto(place.slug.current)
 return photo ? {...place, photos: [photo]} : place
}
