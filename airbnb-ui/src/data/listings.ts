export type ListingCategory =
  | 'Beachfront'
  | 'Cabins'
  | 'Design'
  | 'Countryside'
  | 'Amazing views'
  | 'Lakefront'
  | 'City'
  | 'Tiny homes'

export interface Listing {
  id: string
  title: string
  location: string
  category: ListingCategory
  imageUrl: string
  pricePerNight: number
  rating: number
  numReviews: number
  dateRange: string
  badge?: string
}

export type ListingVibe = 'Urban & Noisy' | 'Quiet & Secluded' | 'Luxury/Business'

export interface ListingReview {
  authorName: string
  date: string
  rating: number
  text: string
}

export interface ListingFull extends Listing {
  vibe: ListingVibe
  images: string[]
  amenities: string[]
  reviews: ListingReview[]
  rooms: {
    bedrooms: number
    beds: number
    baths: number
  }
  typeOfPlace: 'entire' | 'private' | 'hotel' | 'shared'
  amenityFlags: {
    wifi: boolean
    kitchen: boolean
    parking: boolean
    pool: boolean
    workspace: boolean
  }
}

export interface ListingCategoryConfig {
  id: ListingCategory
  label: string
}

export const listingCategories: ListingCategoryConfig[] = [
  { id: 'Beachfront', label: 'Beachfront' },
  { id: 'Cabins', label: 'Cabins' },
  { id: 'Design', label: 'Design' },
  { id: 'Countryside', label: 'Countryside' },
  { id: 'Amazing views', label: 'Amazing views' },
  { id: 'Lakefront', label: 'Lakefront' },
  { id: 'City', label: 'City' },
  { id: 'Tiny homes', label: 'Tiny homes' },
]

// Listings are loaded from listings.json via loadListings.ts
