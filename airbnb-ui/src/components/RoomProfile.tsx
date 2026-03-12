import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getListingById } from '../data/loadListings'
import { useAIAssistant } from '../context/AIAssistantContext'

export function RoomProfile() {
  const { id } = useParams<{ id: string }>()
  const listing = id ? getListingById(id) : null
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [highlightedReviewIndices, setHighlightedReviewIndices] = useState<Set<number>>(new Set())
  const { setActiveListing } = useAIAssistant()

  if (!listing) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-50 px-4">
        <h1 className="text-xl font-semibold text-neutral-900">Listing not found</h1>
        <Link to="/" className="mt-4 text-[#FF385C] hover:underline">
          Back to home
        </Link>
      </div>
    )
  }

  const images = listing.images?.length ? listing.images : [listing.imageUrl]
  const mainImage = images[selectedImageIndex] ?? listing.imageUrl

  useEffect(() => {
    setActiveListing(listing)
    return () => setActiveListing(null)
  }, [listing, setActiveListing])

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="border-b border-neutral-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
          <Link to="/" className="flex items-center gap-2" aria-label="Back to home">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-neutral-700" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden text-sm font-medium text-neutral-700 sm:inline">Back to search</span>
          </Link>
          <Link to="/" className="flex items-center gap-2" aria-label="Airbnb home">
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#FF385C]" fill="currentColor" aria-hidden>
              <path d="M12.001 2.001c-2.405 0-4.415 1.627-4.823 3.818H4.636v3.273h.546c.456 0 .91.093 1.273.273v10.91h4.364V14.09c0-.364.273-.636.636-.636h2.182c.363 0 .636.272.636.636v6.364h4.364V9.545c.364-.18.818-.273 1.273-.273h.546V5.999h-2.546c-.408-2.191-2.418-3.818-4.823-3.818zm0 2.182c1.636 0 2.909 1.273 2.909 2.909 0 1.636-1.273 2.909-2.909 2.909s-2.909-1.273-2.909-2.909c0-1.636 1.273-2.909 2.909-2.909z" />
            </svg>
            <span className="hidden text-xl font-semibold text-[#FF385C] sm:inline">airbnb</span>
          </Link>
          <div className="w-20" />
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6 pb-12 md:py-10">
        <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">{listing.title}</h1>
        <p className="mt-1 text-neutral-600">
          {listing.location} · ★ {listing.rating.toFixed(1)} · {listing.numReviews} reviews
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl bg-neutral-200">
          <img
            src={mainImage}
            alt={listing.title}
            className="aspect-[4/3] w-full object-cover"
          />
          {images.length > 1 && (
            <div className="mt-2 flex gap-2 overflow-x-auto p-2">
              {images.map((url, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImageIndex(i)}
                  className={`h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg border-2 ${
                    selectedImageIndex === i ? 'border-[#FF385C]' : 'border-transparent'
                  }`}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:gap-12">
          <div className="flex-1">
            <section className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900">What this place offers</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {listing.amenities.map((name, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-neutral-700">
                    <span className="text-neutral-400">✓</span>
                    {name}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900">Reviews</h2>
              <p className="mb-4 text-sm text-neutral-600">
                ★ {listing.rating.toFixed(1)} · {listing.numReviews} reviews
              </p>
              <ul className="space-y-6">
                {listing.reviews.map((r, i) => (
                  <li key={i} className="border-b border-neutral-100 pb-6 last:border-0 last:pb-0">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-700 text-xs font-semibold text-white">
                        {r.authorName.charAt(0)}
                      </span>
                      <div>
                        <span className="font-medium text-neutral-900">{r.authorName}</span>
                        <span className="ml-2 text-sm text-neutral-500">{r.date}</span>
                      </div>
                      <span className="ml-2 text-sm text-neutral-700">★ {r.rating}</span>
                    </div>
                    <p
                      className={`mt-2 rounded-md px-1 py-0.5 text-sm text-neutral-700 ${
                        highlightedReviewIndices.has(i) ? 'bg-[#FF385C]/25' : ''
                      }`}
                    >
                      {r.text}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="md:w-96">
            <div className="sticky top-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-lg">
              <p className="text-2xl font-semibold text-neutral-900">
                ${listing.pricePerNight}
                <span className="text-base font-normal text-neutral-600"> night</span>
              </p>
              <p className="mt-1 text-sm text-neutral-500">{listing.dateRange}</p>
              <button
                type="button"
                className="mt-4 w-full rounded-lg bg-[#FF385C] py-3 font-medium text-white hover:bg-[#e62b4a]"
              >
                Reserve
              </button>
            </div>

          </aside>
        </div>
      </main>
    </div>
  )
}
