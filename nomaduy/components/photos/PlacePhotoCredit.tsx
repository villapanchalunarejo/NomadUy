import type {PlacePhoto} from '@/types/place'

export default function PlacePhotoCredit({photo}: {photo?: PlacePhoto}) {
 if (!photo?.source || !photo.author) return null
 return <p className="place-photo-credit"><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}</a>{photo.license && <> · <a href={photo.licenseUrl ?? photo.source} target="_blank" rel="noopener noreferrer">{photo.license}</a></>}</p>
}
