import { Check, Heart, Scale } from 'lucide-react'
import type { Breed } from '../types/breed'
import { TraitMeter } from './TraitMeter'

interface BreedCardProps {
  breed: Breed
  isFavorite: boolean
  isCompared: boolean
  compareDisabled: boolean
  onSelect: (breed: Breed) => void
  onToggleFavorite: (id: string) => void
  onToggleCompare: (id: string) => void
}

export function BreedCard({
  breed,
  isFavorite,
  isCompared,
  compareDisabled,
  onSelect,
  onToggleFavorite,
  onToggleCompare,
}: BreedCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DFD3] bg-[#FFFDF9] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4C7B4] hover:shadow-[0_14px_34px_-20px_rgba(31,27,24,0.22)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE7DC]">
        <button
          type="button"
          onClick={() => onSelect(breed)}
          className="block h-full w-full text-left"
        >
          <img
            src={breed.image}
            alt={breed.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#FAF7F2]/92 px-2.5 py-0.5 text-[11px] font-semibold text-[#1F1B18] backdrop-blur-sm">
            {breed.size}
          </span>
          {breed.apartmentFriendly && (
            <span className="rounded-full bg-[#4B6B58]/92 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              Apt Fit
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite(breed.id)}
          aria-label={
            isFavorite
              ? `Remove ${breed.name} from shortlist`
              : `Save ${breed.name} to shortlist`
          }
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF9]/92 text-[#1F1B18] shadow-sm backdrop-blur-sm transition-transform hover:scale-105"
        >
          <Heart
            className={`h-4 w-4 ${
              isFavorite ? 'fill-[#B85233] text-[#B85233]' : 'text-[#5A5148]'
            }`}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C8175]">
          {breed.group} &bull; {breed.origin}
        </p>

        <button
          type="button"
          onClick={() => onSelect(breed)}
          className="mt-1 text-left"
        >
          <h3 className="font-editorial text-xl font-semibold leading-snug text-[#1F1B18] transition-colors group-hover:text-[#B85233]">
            {breed.name}
          </h3>
        </button>

        <p className="mt-1.5 text-sm leading-relaxed text-[#5A5148]">
          {breed.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {breed.temperamentTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#F4EFE6] px-2 py-0.5 text-[11px] font-medium text-[#5A5148]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 space-y-2 border-t border-[#F0EAE0] pt-4">
          <TraitMeter label="Energy" value={breed.traits.energy} compact />
          <TraitMeter
            label="Trainability"
            value={breed.traits.trainability}
            compact
            tone="sage"
          />
          <TraitMeter
            label="Shedding"
            value={breed.traits.shedding}
            compact
            tone="ink"
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#F0EAE0] pt-3.5">
          <button
            type="button"
            onClick={() => onSelect(breed)}
            className="text-xs font-semibold text-[#B85233] transition-colors hover:text-[#8E3A20]"
          >
            Read full profile &rarr;
          </button>

          <button
            type="button"
            disabled={compareDisabled && !isCompared}
            onClick={() => onToggleCompare(breed.id)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
              isCompared
                ? 'bg-[#1F1B18] text-[#FAF7F2]'
                : 'border border-[#DFD5C7] text-[#5A5148] hover:border-[#1F1B18] hover:text-[#1F1B18] disabled:cursor-not-allowed disabled:opacity-40'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="h-3 w-3" />
                Comparing
              </>
            ) : (
              <>
                <Scale className="h-3 w-3" />
                Compare
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
