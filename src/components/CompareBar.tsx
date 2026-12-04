import { Scale, X } from 'lucide-react'
import type { Breed } from '../types/breed'

interface CompareBarProps {
  breeds: Breed[]
  onRemove: (id: string) => void
  onClear: () => void
  onOpenCompare: () => void
}

export function CompareBar({
  breeds,
  onRemove,
  onClear,
  onOpenCompare,
}: CompareBarProps) {
  if (breeds.length === 0) return null

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 rounded-2xl border border-[#3B332C] bg-[#1F1B18] p-3 text-[#FAF7F2] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-1.5 text-xs font-semibold text-[#D9CEC0]">
            <Scale className="h-3.5 w-3.5 text-[#E07A5B]" />
            Compare ({breeds.length}/3):
          </span>
          {breeds.map((breed) => (
            <span
              key={breed.id}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#332C26] px-3 py-1 text-xs font-medium"
            >
              <span>{breed.name}</span>
              <button
                type="button"
                onClick={() => onRemove(breed.id)}
                aria-label={`Remove ${breed.name} from comparison`}
                className="rounded-full text-[#BFB4A7] hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClear}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-[#BFB4A7] hover:text-white"
          >
            Clear
          </button>
          <button
            type="button"
            disabled={breeds.length < 2}
            onClick={onOpenCompare}
            className="rounded-full bg-[#B85233] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#C96344] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {breeds.length < 2 ? 'Select 1 more' : 'Compare Side-by-Side'}
          </button>
        </div>
      </div>
    </div>
  )
}
