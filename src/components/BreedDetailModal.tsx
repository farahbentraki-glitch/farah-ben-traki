import {
  CheckCircle2,
  Heart,
  Lightbulb,
  Scale,
  X,
  XCircle,
} from 'lucide-react'
import { useEffect } from 'react'
import type { Breed } from '../types/breed'
import { TraitMeter } from './TraitMeter'

interface BreedDetailModalProps {
  breed: Breed | null
  isFavorite: boolean
  isCompared: boolean
  compareDisabled: boolean
  onClose: () => void
  onToggleFavorite: (id: string) => void
  onToggleCompare: (id: string) => void
}

export function BreedDetailModal({
  breed,
  isFavorite,
  isCompared,
  compareDisabled,
  onClose,
  onToggleFavorite,
  onToggleCompare,
}: BreedDetailModalProps) {
  useEffect(() => {
    if (!breed) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [breed, onClose])

  if (!breed) return null

  const fitFlags = [
    { label: 'Apartment-Friendly', ok: breed.apartmentFriendly },
    { label: 'Kid-Friendly', ok: breed.goodWithKids },
    { label: 'Good with Pets', ok: breed.goodWithPets },
    { label: 'First-Time Owner Fit', ok: breed.firstTimeFriendly },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/55 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="breed-detail-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#DFD5C7] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close breed profile"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9]/95 text-[#1F1B18] shadow-sm transition-colors hover:bg-[#1F1B18] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-[0.95fr_1.05fr]">
          <div className="bg-[#EFE7DC]">
            <img
              src={breed.image}
              alt={breed.name}
              className="h-72 w-full object-cover md:h-full md:min-h-[420px]"
            />
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C8175]">
                {breed.group} Group &bull; {breed.origin}
              </p>
              <h2
                id="breed-detail-title"
                className="font-editorial mt-1 text-3xl font-semibold text-[#1F1B18]"
              >
                {breed.name}
              </h2>
              <p className="mt-1.5 text-sm italic text-[#6C635A]">{breed.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onToggleFavorite(breed.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isFavorite
                    ? 'bg-[#B85233] text-white'
                    : 'border border-[#D4C9B8] bg-[#FFFDF9] text-[#1F1B18] hover:border-[#B85233]'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-white' : ''}`} />
                {isFavorite ? 'Saved in Shortlist' : 'Save to Shortlist'}
              </button>

              <button
                type="button"
                disabled={compareDisabled && !isCompared}
                onClick={() => onToggleCompare(breed.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isCompared
                    ? 'bg-[#1F1B18] text-white'
                    : 'border border-[#D4C9B8] bg-[#FFFDF9] text-[#1F1B18] hover:border-[#1F1B18] disabled:opacity-40'
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                {isCompared ? 'Added to Compare' : 'Add to Compare'}
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[#423B34]">{breed.summary}</p>

            <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E7DFD3] bg-[#FFFDF9] p-4 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-[#8C8175]">Size</dt>
                <dd className="mt-0.5 font-semibold text-[#1F1B18]">{breed.size}</dd>
              </div>
              <div>
                <dt className="text-[#8C8175]">Weight</dt>
                <dd className="mt-0.5 font-semibold text-[#1F1B18]">{breed.weightLbs}</dd>
              </div>
              <div>
                <dt className="text-[#8C8175]">Height</dt>
                <dd className="mt-0.5 font-semibold text-[#1F1B18]">{breed.heightIn}</dd>
              </div>
              <div>
                <dt className="text-[#8C8175]">Lifespan</dt>
                <dd className="mt-0.5 font-semibold text-[#1F1B18]">{breed.lifespan}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#8C8175]">Coat</dt>
                <dd className="mt-0.5 font-semibold text-[#1F1B18]">{breed.coatType}</dd>
              </div>
            </dl>

            <div className="grid grid-cols-2 gap-2">
              {fitFlags.map((flag) => (
                <div
                  key={flag.label}
                  className="flex items-center gap-2 rounded-xl border border-[#E7DFD3] bg-[#FFFDF9] px-3 py-2 text-xs font-medium text-[#3D352E]"
                >
                  {flag.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4B6B58]" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-[#B4A798]" />
                  )}
                  <span>{flag.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6 border-t border-[#E7DFD3] bg-[#FFFDF9] p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="font-editorial text-lg font-semibold text-[#1F1B18]">
                Temperament &amp; Care Ratings
              </h3>
              <div className="grid gap-3">
                <TraitMeter label="Affection with Family" value={breed.traits.affection} />
                <TraitMeter label="Daily Energy Level" value={breed.traits.energy} />
                <TraitMeter
                  label="Trainability"
                  value={breed.traits.trainability}
                  tone="sage"
                />
                <TraitMeter
                  label="Shedding Level"
                  value={breed.traits.shedding}
                  tone="ink"
                />
                <TraitMeter
                  label="Grooming Effort"
                  value={breed.traits.grooming}
                  tone="ink"
                />
                <TraitMeter label="Vocal / Barking" value={breed.traits.barking} />
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-editorial text-lg font-semibold text-[#1F1B18]">
                Daily Care Guide
              </h3>
              <div className="space-y-2.5 text-sm">
                <div className="rounded-xl bg-[#FAF7F2] p-3">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#B85233]">
                    Exercise
                  </span>
                  <p className="mt-0.5 text-[#423B34]">{breed.careNotes.exercise}</p>
                </div>
                <div className="rounded-xl bg-[#FAF7F2] p-3">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#4B6B58]">
                    Grooming
                  </span>
                  <p className="mt-0.5 text-[#423B34]">{breed.careNotes.grooming}</p>
                </div>
                <div className="rounded-xl bg-[#FAF7F2] p-3">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#6C635A]">
                    Training
                  </span>
                  <p className="mt-0.5 text-[#423B34]">{breed.careNotes.training}</p>
                </div>
                <div className="rounded-xl bg-[#FAF7F2] p-3">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#6C635A]">
                    Nutrition
                  </span>
                  <p className="mt-0.5 text-[#423B34]">{breed.careNotes.nutrition}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-[#E7D8C5] bg-[#FAF3E8] p-4">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#B85233]" />
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#8E3A20]">
                Did You Know?
              </span>
              <p className="mt-0.5 text-sm text-[#423B34]">{breed.funFact}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
