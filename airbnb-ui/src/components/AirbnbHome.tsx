import { useMemo, useState } from 'react'
import { type Listing } from '../data/listings'
import { listingsForHomepage } from '../data/loadListings'
import { SearchBar } from './SearchBar'
import { ListingGrid } from './ListingGrid'
import AirbnbLogo from './AirbnbLogo'
import { FiltersButton } from './FiltersButton'
import { FiltersPanel } from './FiltersPanel'

type FiltersState = {
  minPrice?: number
  maxPrice?: number
  typeOfPlace?: 'any' | 'room' | 'entire'
  // The following shapes mirror FiltersPanel but are currently visual only.
  recommended?: {
    instantBook: boolean
    washer: boolean
    freeParking: boolean
    selfCheckIn: boolean
  }
  amenities?: {
    wifi: boolean
    airConditioning: boolean
    tv: boolean
    kitchen: boolean
    parking: boolean
    selfCheckIn: boolean
  }
  standout?: {
    guestFavorite: boolean
    luxe: boolean
  }
}

function applyFilters(listings: Listing[], filters: FiltersState): Listing[] {
  return listings.filter((listing) => {
    if (filters.minPrice !== undefined && listing.pricePerNight < filters.minPrice) {
      return false
    }
    if (filters.maxPrice !== undefined && listing.pricePerNight > filters.maxPrice) {
      return false
    }
    return true
  })
}

export function AirbnbHome() {
  const [filters, setFilters] = useState<FiltersState>({})
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const visibleListings: Listing[] = useMemo(
    () => applyFilters(listingsForHomepage, filters),
    [filters],
  )

  const hasActiveFilters = filters.minPrice !== undefined || filters.maxPrice !== undefined

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="border-b border-neutral-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
          <div className="flex items-center gap-2">
            <a href="/" className="flex items-center gap-2" aria-label="Airbnb home">
              <AirbnbLogo className="h-8 w-auto flex-shrink-0" color="#FF385C" />
              <span className="hidden text-xl font-semibold text-[#FF385C] sm:inline">
                airbnb
              </span>
            </a>
          </div>

          <nav className="hidden items-center gap-1 text-sm font-medium text-neutral-700 md:flex">
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border-b-2 border-neutral-900 bg-transparent px-4 py-3 font-semibold text-neutral-900"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Homes
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full px-4 py-3 hover:bg-neutral-100"
            >
              <span className="relative inline-flex">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#FF385C]" fill="currentColor" aria-hidden>
                  <path d="M12 2C8.5 2 6 4.5 6 8c0 3.5 6 10 6 10s6-6.5 6-10c0-3.5-2.5-6-6-6zm0 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-3 9h6v2H9z" />
                </svg>
                <span className="absolute -right-2 -top-1 rounded bg-blue-500 px-1.5 py-0.5 text-[9px] font-bold uppercase leading-tight text-white">
                  New
                </span>
              </span>
              Experiences
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full px-4 py-3 hover:bg-neutral-100"
            >
              <span className="relative inline-flex">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-neutral-600" fill="currentColor" aria-hidden>
                  <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                </svg>
                <span className="absolute -right-2 -top-1 rounded bg-blue-500 px-1.5 py-0.5 text-[9px] font-bold uppercase leading-tight text-white">
                  New
                </span>
              </span>
              Services
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden rounded-full px-4 py-2 text-sm font-medium hover:bg-neutral-100 sm:inline-flex"
            >
              Become a host
            </button>
            <button
              type="button"
              aria-label="Language and region"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white hover:shadow-md"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-neutral-700" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white hover:shadow-md"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-neutral-700" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-10 pt-6 md:pt-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <SearchBar />
          </div>
          <div className="hidden sm:block">
            <FiltersButton
              hasActiveFilters={hasActiveFilters}
              onClick={() => setIsFiltersOpen(true)}
            />
          </div>
        </div>
        <ListingGrid listings={visibleListings} />
      </main>

      <FiltersPanel
        isOpen={isFiltersOpen}
        filters={filters}
        onChange={setFilters}
        onClose={() => setIsFiltersOpen(false)}
        onApply={() => {}}
        resultsCount={visibleListings.length}
      />
    </div>
  )
}

