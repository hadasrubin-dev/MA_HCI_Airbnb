import type { Listing, ListingFull } from './listings'
import listingsJson from './listings.json'

const listings = listingsJson as ListingFull[]

function toListing(full: ListingFull): Listing {
  const { vibe, images, amenities, reviews, rooms, typeOfPlace, amenityFlags, ...rest } = full
  return rest
}

export const listingsForHomepage: Listing[] = listings.map(toListing)

export function getListingById(id: string): ListingFull | null {
  return listings.find((l) => l.id === id) ?? null
}
