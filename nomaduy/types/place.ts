export type PlacePhoto = {
  url: string
  alt?: string
  source?: string
  author?: string
  license?: string
  licenseUrl?: string
}

export type PlaceLink = {
  label: string
  category: 'cafe' | 'coworking' | 'other'
  url: string
  logo?: { url: string } | null
}

export type Place = {
  _id: string
  title: string
  slug: { current: string }
  region: string
  tagline: string
  description?: string
  placeholderGradient: string
  photos?: PlacePhoto[] | null
  costOfLiving: number
  urbanRural: number
  population: number
  facts?: unknown[] | null
  links?: PlaceLink[] | null
}
