import type { ListingCategory, ListingCategoryConfig } from '../data/listings'

type SelectedCategory = ListingCategory | 'All'

interface CategoryPillsProps {
  categories: ListingCategoryConfig[]
  selected: SelectedCategory
  onSelect: (category: SelectedCategory) => void
}

export function CategoryPills({ categories, selected, onSelect }: CategoryPillsProps) {
  return (
    <div className="-mx-4 mt-8 border-b border-neutral-200 pb-3 md:mx-0 md:pb-4">
      <div className="flex items-center gap-6 overflow-x-auto px-4 text-xs text-neutral-500 md:px-0">
        <button
          type="button"
          onClick={() => onSelect('All')}
          className={`flex flex-col items-center gap-1 pb-3 border-b-2 ${
            selected === 'All'
              ? 'border-neutral-900 text-neutral-900'
              : 'border-transparent hover:text-neutral-900'
          }`}
        >
          <span className="mb-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-neutral-200 text-[10px] font-semibold text-neutral-700">
            All
          </span>
          <span className="whitespace-nowrap">All stays</span>
        </button>

        {categories.map((category) => {
          const isSelected = selected === category.id

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelect(category.id)}
              className={`flex flex-col items-center gap-1 pb-3 border-b-2 ${
                isSelected
                  ? 'border-neutral-900 text-neutral-900'
                  : 'border-transparent hover:text-neutral-900'
              }`}
            >
              <span
                className={`mb-1 inline-flex h-7 w-7 items-center justify-center rounded-full ${
                  isSelected ? 'bg-neutral-900 text-white' : 'bg-neutral-200 text-neutral-700'
                }`}
              >
                <span className="text-[11px] font-semibold">
                  {category.label.charAt(0).toUpperCase()}
                </span>
              </span>
              <span className="whitespace-nowrap">{category.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

