import type React from 'react'

interface FiltersButtonProps {
  hasActiveFilters: boolean
  onClick: () => void
}

export const FiltersButton: React.FC<FiltersButtonProps> = ({
  hasActiveFilters,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition hover:border-neutral-400 hover:bg-neutral-50 ${
        hasActiveFilters
          ? 'border-neutral-900 bg-neutral-100 text-neutral-900'
          : 'border-neutral-300 bg-white text-neutral-700'
      }`}
      aria-label="Filters"
    >
      <span className="flex h-5 w-5 items-center justify-center text-neutral-700">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M4 7h16" />
          <path d="M7 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" />
          <path d="M4 17h16" />
          <path d="M13 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" />
        </svg>
      </span>
      <span>Filters</span>
      {hasActiveFilters && (
        <span className="ml-1 h-2 w-2 rounded-full bg-neutral-900" aria-hidden />
      )}
    </button>
  )
}

