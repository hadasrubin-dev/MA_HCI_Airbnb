import { Link } from 'react-router-dom'
import type { Listing } from '../data/listings'
import { useAIAssistant } from '../context/AIAssistantContext'

interface ListingCardProps {
  listing: Listing
}

export function ListingCard({ listing }: ListingCardProps) {
  const { comparison, addToComparison, removeFromComparison } = useAIAssistant()

  const isInComparison = comparison.some((p) => p.id === listing.id)

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isInComparison) {
      removeFromComparison(listing.id)
    } else {
      addToComparison({
        id: listing.id,
        title: listing.title,
        location: listing.location,
        pricePerNight: listing.pricePerNight,
        imageUrl: listing.imageUrl,
        rating: listing.rating,
      })
    }
  }

  return (
    <Link to={`/rooms/${listing.id}`} className="block">
      <article
        className="group cursor-pointer rounded-2xl bg-white transition-shadow hover:shadow-lg hover:shadow-black/5"
      >
        <div className="relative overflow-hidden rounded-2xl">
          {listing.badge ? (
            <div className="absolute left-3 top-3 z-10 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-neutral-800 shadow-sm">
              {listing.badge}
            </div>
          ) : null}

          <button
            type="button"
            aria-label="Save listing"
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
          >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
            <path
              d="M12.1 4.44 12 4.55l-.11-.11C9.14 1.57 4.6 2.24 2.44 5.39 1.4 6.9 1.2 8.96 2.18 10.6c.92 1.53 2.6 3.23 4.7 5.14 1.34 1.24 2.84 2.48 4.3 3.57 1.46-1.09 2.96-2.33 4.3-3.57 2.1-1.91 3.78-3.61 4.7-5.14.98-1.64.78-3.7-.26-5.21C19.4 2.24 14.86 1.57 12.1 4.44Z"
              fill="currentColor"
            />
          </svg>
        </button>

        <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
          <img
            src={listing.imageUrl}
            alt={listing.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </div>

      <div className="px-2.5 pb-4 pt-3">
        <div className="mb-1 flex items-center justify-between text-[13px]">
          <p className="truncate font-semibold text-neutral-900">{listing.location}</p>
          <div className="ml-2 flex items-center gap-1 text-[12px] text-neutral-800">
            <span aria-hidden="true">★</span>
            <span>{listing.rating.toFixed(2).replace(/\.0+$/, '')}</span>
            <span className="text-neutral-500">({listing.numReviews})</span>
          </div>
        </div>

        <p className="line-clamp-2 text-[13px] text-neutral-600">{listing.title}</p>

        <p className="mt-1 text-[13px] text-neutral-500">{listing.dateRange}</p>

        <p className="mt-2 text-[15px] text-neutral-900">
          <span className="font-semibold">${listing.pricePerNight}</span>{' '}
          <span className="text-[13px] text-neutral-600">night</span>
        </p>
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={handleCompareClick}
            className={
              isInComparison
                ? 'rounded-full border border-[#FF385C] bg-[#FF385C]/10 px-3 py-1 text-[11px] font-medium text-[#FF385C]'
                : 'rounded-full border border-neutral-300 px-3 py-1 text-[11px] font-medium text-neutral-700 hover:border-[#FF385C] hover:bg-[#FF385C]/5 hover:text-[#FF385C]'
            }
          >
            {isInComparison ? 'Compared' : 'Compare'}
          </button>
        </div>
      </div>
      </article>
    </Link>
  )
}

