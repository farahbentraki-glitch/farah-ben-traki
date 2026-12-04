import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import type { BreedSize, FilterState } from '../types/breed'

interface FilterBarProps {
  filters: FilterState
  totalMatches: number
  totalBreeds: number
  onChange: (next: FilterState) => void
  onReset: () => void
}

const SIZE_OPTIONS: Array<BreedSize | 'All'> = [
  'All',
  'Toy',
  'Small',
  'Medium',
  'Large',
  'Giant',
]

export function FilterBar({
  filters,
  totalMatches,
  totalBreeds,
  onChange,
  onReset,
}: FilterBarProps) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.size !== 'All' ||
    filters.energy !== 'All' ||
    filters.shedding !== 'All' ||
    filters.apartmentOnly ||
    filters.kidFriendlyOnly ||
    filters.firstTimeOnly

  return (
    <div className="space-y-4 rounded-2xl border border-[#E7DFD3] bg-[#FFFDF9] p-4 sm:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8175]" />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search by breed, temperament, or origin (e.g., quiet, Scotland, curls)..."
            className="w-full rounded-xl border border-[#DFD5C7] bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-sm text-[#1F1B18] placeholder:text-[#8C8175] focus:border-[#B85233] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex items-center gap-2 text-xs font-medium text-[#6C635A]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Sort</span>
            <select
              value={filters.sortBy}
              onChange={(e) =>
                onChange({
                  ...filters,
                  sortBy: e.target.value as FilterState['sortBy'],
                })
              }
              className="rounded-lg border border-[#DFD5C7] bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-semibold text-[#1F1B18] focus:border-[#B85233] focus:outline-none"
            >
              <option value="featured">Editorial Order</option>
              <option value="name">Name (A–Z)</option>
              <option value="lowest-shedding">Lowest Shedding</option>
              <option value="lowest-energy">Calmest Energy</option>
              <option value="affection">Most Affectionate</option>
            </select>
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg border border-[#DFD5C7] px-2.5 py-1.5 text-xs font-semibold text-[#6C635A] transition-colors hover:border-[#B85233] hover:text-[#B85233]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-[#F0EAE0] pt-3.5">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#7D7368]">
          Size:
        </span>
        {SIZE_OPTIONS.map((size) => {
          const active = filters.size === size
          return (
            <button
              key={size}
              type="button"
              onClick={() => onChange({ ...filters, size })}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#1F1B18] text-[#FAF7F2]'
                  : 'border border-[#E2D9CB] bg-[#FAF7F2] text-[#5A5148] hover:border-[#B85233]'
              }`}
            >
              {size}
            </button>
          )
        })}

        <span className="mx-2 hidden h-4 w-px bg-[#E5DCCD] sm:inline-block" />

        <select
          aria-label="Filter by energy level"
          value={filters.energy}
          onChange={(e) =>
            onChange({
              ...filters,
              energy: e.target.value as FilterState['energy'],
            })
          }
          className="rounded-full border border-[#E2D9CB] bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#4B4239] focus:border-[#B85233] focus:outline-none"
        >
          <option value="All">Energy: Any</option>
          <option value="Low">Energy: Calm (1–2)</option>
          <option value="Moderate">Energy: Balanced (3)</option>
          <option value="High">Energy: Active (4–5)</option>
        </select>

        <select
          aria-label="Filter by shedding level"
          value={filters.shedding}
          onChange={(e) =>
            onChange({
              ...filters,
              shedding: e.target.value as FilterState['shedding'],
            })
          }
          className="rounded-full border border-[#E2D9CB] bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#4B4239] focus:border-[#B85233] focus:outline-none"
        >
          <option value="All">Shedding: Any</option>
          <option value="Low">Shedding: Low (1–2)</option>
          <option value="Moderate">Shedding: Moderate (3)</option>
          <option value="High">Shedding: Heavy (4–5)</option>
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onChange({ ...filters, apartmentOnly: !filters.apartmentOnly })
            }
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              filters.apartmentOnly
                ? 'border-[#4B6B58] bg-[#4B6B58] text-white'
                : 'border-[#E2D9CB] bg-[#FAF7F2] text-[#5A5148] hover:border-[#4B6B58]'
            }`}
          >
            Apartment-Friendly
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({ ...filters, kidFriendlyOnly: !filters.kidFriendlyOnly })
            }
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              filters.kidFriendlyOnly
                ? 'border-[#4B6B58] bg-[#4B6B58] text-white'
                : 'border-[#E2D9CB] bg-[#FAF7F2] text-[#5A5148] hover:border-[#4B6B58]'
            }`}
          >
            Kid-Friendly
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({ ...filters, firstTimeOnly: !filters.firstTimeOnly })
            }
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              filters.firstTimeOnly
                ? 'border-[#4B6B58] bg-[#4B6B58] text-white'
                : 'border-[#E2D9CB] bg-[#FAF7F2] text-[#5A5148] hover:border-[#4B6B58]'
            }`}
          >
            First-Time Owner Friendly
          </button>
        </div>

        <p className="text-xs font-medium text-[#7D7368]">
          Showing <span className="font-semibold text-[#1F1B18]">{totalMatches}</span> of{' '}
          {totalBreeds} breeds
        </p>
      </div>
    </div>
  )
}
