interface SearchBarProps {
  className?: string
}

export function SearchBar({ className = '' }: SearchBarProps) {
  return (
    <div
      className={`mx-auto max-w-4xl rounded-full border border-neutral-200 bg-white px-2 py-1 shadow-lg shadow-black/5 backdrop-blur-sm ${className}`}
    >
      <div className="flex items-center divide-x divide-neutral-200 text-sm">
        <button className="flex-1 rounded-full px-5 py-3 text-left hover:bg-neutral-100/80">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
            Where
          </div>
          <div className="truncate text-[13px] text-neutral-900">Search destinations</div>
        </button>

        <button className="hidden flex-1 px-5 py-3 text-left hover:bg-neutral-100/80 sm:block">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
            When
          </div>
          <div className="text-[13px] text-neutral-400">Add dates</div>
        </button>

        <button className="flex flex-[1.4] items-center justify-between gap-3 rounded-full px-3 py-1.5 pl-5 hover:bg-neutral-100/80">
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
              Who
            </span>
            <span className="text-[13px] text-neutral-400">Add guests</span>
          </div>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FF385C] text-white shadow-md shadow-[#FF385C]/40">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
              <path
                d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79L19 20.49 20.49 19 15.5 14Zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 10.5 5 15 7.01 15 9.5 12.99 14 10.5 14Z"
                fill="currentColor"
              />
            </svg>
          </span>
        </button>
      </div>
    </div>
  )
}

