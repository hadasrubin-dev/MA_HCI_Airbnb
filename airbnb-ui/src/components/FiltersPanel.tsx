import type React from 'react'

interface RecommendedState {
  instantBook: boolean
  washer: boolean
  freeParking: boolean
  selfCheckIn: boolean
}

interface AmenitiesState {
  wifi: boolean
  airConditioning: boolean
  tv: boolean
  kitchen: boolean
  parking: boolean
  selfCheckIn: boolean
}

interface StandoutState {
  guestFavorite: boolean
  luxe: boolean
}

interface FiltersState {
  minPrice?: number
  maxPrice?: number
  typeOfPlace?: 'any' | 'room' | 'entire'
  recommended?: RecommendedState
  amenities?: AmenitiesState
  standout?: StandoutState
}

interface FiltersPanelProps {
  isOpen: boolean
  filters: FiltersState
  onChange: (next: FiltersState) => void
  onClose: () => void
  onApply: () => void
  resultsCount: number
}

const defaultRecommended: RecommendedState = {
  instantBook: false,
  washer: false,
  freeParking: false,
  selfCheckIn: false,
}

const defaultAmenities: AmenitiesState = {
  wifi: false,
  airConditioning: false,
  tv: false,
  kitchen: false,
  parking: false,
  selfCheckIn: false,
}

const defaultStandout: StandoutState = {
  guestFavorite: false,
  luxe: false,
}

const priceBuckets = [2, 4, 6, 9, 12, 16, 18, 20, 19, 17, 14, 10, 7, 5, 3]

export const FiltersPanel: React.FC<FiltersPanelProps> = ({
  isOpen,
  filters,
  onChange,
  onClose,
  onApply,
  resultsCount,
}) => {
  if (!isOpen) return null

  const recommended = filters.recommended ?? defaultRecommended
  const amenities = filters.amenities ?? defaultAmenities
  const standout = filters.standout ?? defaultStandout
  const typeOfPlace = filters.typeOfPlace ?? 'any'

  const handleMinPriceChange = (value: string) => {
    const n = Number(value)
    onChange({ ...filters, minPrice: Number.isNaN(n) || value === '' ? undefined : n })
  }

  const handleMaxPriceChange = (value: string) => {
    const n = Number(value)
    onChange({ ...filters, maxPrice: Number.isNaN(n) || value === '' ? undefined : n })
  }

  const handleRangeMinChange = (value: string) => {
    const n = Number(value)
    const max = filters.maxPrice ?? 12000
    const clamped = Number.isNaN(n) ? undefined : Math.min(n, max)
    onChange({ ...filters, minPrice: clamped })
  }

  const handleRangeMaxChange = (value: string) => {
    const n = Number(value)
    const min = filters.minPrice ?? 0
    const clamped = Number.isNaN(n) ? undefined : Math.max(n, min)
    onChange({ ...filters, maxPrice: clamped })
  }

  const toggleRecommended = (key: keyof RecommendedState) => {
    onChange({
      ...filters,
      recommended: { ...recommended, [key]: !recommended[key] },
    })
  }

  const setTypeOfPlace = (value: 'any' | 'room' | 'entire') => {
    onChange({ ...filters, typeOfPlace: value })
  }

  const toggleAmenity = (key: keyof AmenitiesState) => {
    onChange({
      ...filters,
      amenities: { ...amenities, [key]: !amenities[key] },
    })
  }

  const toggleStandout = (key: keyof StandoutState) => {
    onChange({
      ...filters,
      standout: { ...standout, [key]: !standout[key] },
    })
  }

  const handleClear = () => {
    onChange({})
  }

  const handleApply = () => {
    onApply()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/30"
      role="dialog"
      aria-modal="true"
      aria-label="Filters"
    >
      <div className="max-h-[80vh] w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Sticky header */}
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-3">
          <button
            type="button"
            className="rounded-full p-1 text-neutral-600 hover:bg-neutral-100"
            aria-label="Close filters"
            onClick={onClose}
          >
            ✕
          </button>
          <h2 className="text-sm font-semibold text-neutral-900">Filters</h2>
          <span className="w-6" />
        </header>

        {/* Scrollable content */}
        <div className="max-h-[60vh] space-y-8 overflow-y-auto px-5 py-4 text-sm text-neutral-800">
          {/* Recommended for you */}
          <section>
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Recommended for you</h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {[
                { key: 'instantBook' as const, label: 'Instant Book', icon: '⚡' },
                { key: 'washer' as const, label: 'Washer', icon: '🧺' },
                { key: 'freeParking' as const, label: 'Free parking', icon: '🅿️' },
                { key: 'selfCheckIn' as const, label: 'Self check-in', icon: '🔑' },
              ].map((item) => {
                const active = recommended[item.key]
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleRecommended(item.key)}
                    className={`flex w-32 flex-shrink-0 flex-col items-center rounded-2xl border px-3 py-3 text-xs ${
                      active ? 'border-neutral-900 bg-neutral-50' : 'border-neutral-300 bg-white'
                    }`}
                  >
                    <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-2xl border border-neutral-300 bg-white text-3xl">
                      <span aria-hidden>{item.icon}</span>
                    </div>
                    <span className="mt-1 text-[13px] text-neutral-800">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Type of place */}
          <section>
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Type of place</h3>
            <div className="overflow-hidden rounded-2xl border border-neutral-300">
              <div className="grid grid-cols-3 text-sm">
                {[
                  { value: 'any' as const, label: 'Any type' },
                  { value: 'room' as const, label: 'Room' },
                  { value: 'entire' as const, label: 'Entire home' },
                ].map((opt, index) => {
                  const active = typeOfPlace === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setTypeOfPlace(opt.value)}
                      className={`border-neutral-300 px-4 py-3 text-center ${
                        index !== 2 ? 'border-r' : ''
                      } ${
                        active
                          ? 'bg-neutral-900 text-white'
                          : 'bg-white text-neutral-800 hover:bg-neutral-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Price range */}
          <section>
            <h3 className="mb-1 text-sm font-semibold text-neutral-900">Price range</h3>
            <p className="mb-4 text-xs text-neutral-500">
              Trip price, includes all fees before taxes.
            </p>

            {/* Histogram */}
            <div className="mb-4 flex h-24 items-end gap-0.5 rounded-2xl bg-neutral-100 px-3 pb-2 pt-3">
              {priceBuckets.map((height, idx) => (
                <div
                  // eslint-disable-next-line react/no-array-index-key
                  key={idx}
                  className="flex-1 rounded-t-full bg-[#FF385C]"
                  style={{ height: `${height * 4}px` }}
                />
              ))}
            </div>

            {/* Dual range slider */}
            <div className="relative mb-4 h-8">
              <input
                type="range"
                min={0}
                max={12000}
                step={50}
                value={filters.minPrice ?? 0}
                onChange={(e) => handleRangeMinChange(e.target.value)}
                className="absolute inset-x-0 top-3 h-1 w-full cursor-pointer appearance-none rounded-full bg-neutral-200 accent-[#FF385C]"
              />
              <input
                type="range"
                min={0}
                max={12000}
                step={50}
                value={filters.maxPrice ?? 12000}
                onChange={(e) => handleRangeMaxChange(e.target.value)}
                className="absolute inset-x-0 top-3 h-1 w-full cursor-pointer appearance-none rounded-full bg-transparent accent-[#FF385C]"
              />
            </div>

            {/* Min / Max inputs */}
            <div className="flex items-center gap-3">
              <div className="flex-1 rounded-lg border border-neutral-300 px-3 py-2">
                <label className="block text-[11px] font-medium uppercase tracking-wide text-neutral-500">
                  Minimum
                </label>
                <div className="mt-1 flex items-center gap-1">
                  <span className="text-neutral-500">₪</span>
                  <input
                    type="number"
                    min={0}
                    value={filters.minPrice ?? ''}
                    onChange={(e) => handleMinPriceChange(e.target.value)}
                    className="w-full border-none bg-transparent text-sm outline-none"
                  />
                </div>
              </div>
              <div className="flex-1 rounded-lg border border-neutral-300 px-3 py-2">
                <label className="block text-[11px] font-medium uppercase tracking-wide text-neutral-500">
                  Maximum
                </label>
                <div className="mt-1 flex items-center gap-1">
                  <span className="text-neutral-500">₪</span>
                  <input
                    type="number"
                    min={0}
                    value={filters.maxPrice ?? ''}
                    onChange={(e) => handleMaxPriceChange(e.target.value)}
                    className="w-full border-none bg-transparent text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section>
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Amenities</h3>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
              {[
                { key: 'wifi' as const, label: 'Wifi', icon: '📶' },
                { key: 'airConditioning' as const, label: 'Air conditioning', icon: '❄️' },
                { key: 'tv' as const, label: 'TV', icon: '📺' },
                { key: 'kitchen' as const, label: 'Kitchen', icon: '🍳' },
                { key: 'parking' as const, label: 'Parking', icon: '🅿️' },
                { key: 'selfCheckIn' as const, label: 'Self check-in', icon: '🔑' },
              ].map((item) => {
                const active = amenities[item.key]
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleAmenity(item.key)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs ${
                      active
                        ? 'border-neutral-900 bg-neutral-100 text-neutral-900'
                        : 'border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-50'
                    }`}
                  >
                    <span aria-hidden>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-neutral-800 underline-offset-2 hover:underline"
            >
              Show more
              <span aria-hidden>▾</span>
            </button>
          </section>

          {/* Standout stays */}
          <section>
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Standout stays</h3>
            <div className="grid gap-3 md:grid-cols-2">
              <button
                type="button"
                onClick={() => toggleStandout('guestFavorite')}
                className={`flex items-center gap-3 rounded-2xl border px-3 py-3 text-left text-sm ${
                  standout.guestFavorite
                    ? 'border-neutral-900 bg-neutral-50'
                    : 'border-neutral-300 bg-white hover:bg-neutral-50'
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-xl">
                  🏅
                </span>
                <div>
                  <div className="font-semibold text-neutral-900">Guest favorite</div>
                  <div className="text-xs text-neutral-600">
                    The most loved homes on Airbnb, according to guests.
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => toggleStandout('luxe')}
                className={`flex items-center gap-3 rounded-2xl border px-3 py-3 text-left text-sm ${
                  standout.luxe
                    ? 'border-neutral-900 bg-neutral-50'
                    : 'border-neutral-300 bg-white hover:bg-neutral-50'
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-xl">
                  🥂
                </span>
                <div>
                  <div className="font-semibold text-neutral-900">Luxe</div>
                  <div className="text-xs text-neutral-600">
                    Luxury homes with elevated design and services.
                  </div>
                </div>
              </button>
            </div>
          </section>
        </div>

        {/* Sticky footer */}
        <footer className="sticky bottom-0 flex items-center justify-between border-t border-neutral-200 bg-white px-5 py-3">
          <button
            type="button"
            onClick={handleClear}
            className="text-sm font-medium text-neutral-700 underline-offset-2 hover:underline"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            Show {resultsCount} place{resultsCount === 1 ? '' : 's'}
          </button>
        </footer>
      </div>
    </div>
  )
}

