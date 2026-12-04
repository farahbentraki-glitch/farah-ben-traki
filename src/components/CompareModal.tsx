import { CheckCircle2, X, XCircle } from 'lucide-react'
import { useEffect } from 'react'
import type { Breed, BreedTraits } from '../types/breed'
import { TraitMeter } from './TraitMeter'

interface CompareModalProps {
  open: boolean
  breeds: Breed[]
  onClose: () => void
  onRemove: (id: string) => void
}

const TRAIT_ROWS: Array<{ key: keyof BreedTraits; label: string }> = [
  { key: 'affection', label: 'Affection' },
  { key: 'energy', label: 'Daily Energy' },
  { key: 'trainability', label: 'Trainability' },
  { key: 'shedding', label: 'Shedding' },
  { key: 'grooming', label: 'Grooming Effort' },
  { key: 'barking', label: 'Vocal / Barking' },
]

export function CompareModal({
  open,
  breeds,
  onClose,
  onRemove,
}: CompareModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open || breeds.length === 0) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/55 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#DFD5C7] bg-[#FAF7F2] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B85233]">
              Side-by-Side Comparison
            </p>
            <h2
              id="compare-modal-title"
              className="font-editorial text-2xl font-semibold text-[#1F1B18] sm:text-3xl"
            >
              Comparing {breeds.length} Breeds
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD5C7] bg-[#FFFDF9] text-[#1F1B18] hover:bg-[#1F1B18] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr>
                <th className="w-40 pb-4 align-bottom text-xs font-semibold uppercase tracking-wider text-[#8C8175]">
                  Breed
                </th>
                {breeds.map((breed) => (
                  <th key={breed.id} className="w-56 px-3 pb-4 align-top">
                    <div className="relative overflow-hidden rounded-2xl border border-[#E7DFD3] bg-[#FFFDF9] p-3">
                      <button
                        type="button"
                        onClick={() => onRemove(breed.id)}
                        aria-label={`Remove ${breed.name}`}
                        className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#1F1B18]/80 text-white hover:bg-[#B85233]"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <img
                        src={breed.image}
                        alt={breed.name}
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                      />
                      <p className="font-editorial mt-2.5 text-base font-semibold text-[#1F1B18]">
                        {breed.name}
                      </p>
                      <p className="text-xs font-normal text-[#7D7368]">
                        {breed.size} &bull; {breed.group}
                      </p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E7DFD3] text-xs sm:text-sm">
              <tr>
                <td className="py-3 font-semibold text-[#5A5148]">Weight</td>
                {breeds.map((b) => (
                  <td key={b.id} className="px-3 py-3 text-[#1F1B18]">
                    {b.weightLbs}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 font-semibold text-[#5A5148]">Lifespan</td>
                {breeds.map((b) => (
                  <td key={b.id} className="px-3 py-3 text-[#1F1B18]">
                    {b.lifespan}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 font-semibold text-[#5A5148]">Coat</td>
                {breeds.map((b) => (
                  <td key={b.id} className="px-3 py-3 text-[#1F1B18]">
                    {b.coatType}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 font-semibold text-[#5A5148]">Apartment Fit</td>
                {breeds.map((b) => (
                  <td key={b.id} className="px-3 py-3">
                    <FitIndicator ok={b.apartmentFriendly} />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 font-semibold text-[#5A5148]">Kid-Friendly</td>
                {breeds.map((b) => (
                  <td key={b.id} className="px-3 py-3">
                    <FitIndicator ok={b.goodWithKids} />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 font-semibold text-[#5A5148]">First-Time Fit</td>
                {breeds.map((b) => (
                  <td key={b.id} className="px-3 py-3">
                    <FitIndicator ok={b.firstTimeFriendly} />
                  </td>
                ))}
              </tr>

              {TRAIT_ROWS.map((row) => (
                <tr key={row.key}>
                  <td className="py-3.5 font-semibold text-[#5A5148]">{row.label}</td>
                  {breeds.map((b) => (
                    <td key={b.id} className="px-3 py-3.5">
                      <TraitMeter
                        label=""
                        value={b.traits[row.key]}
                        tone={row.key === 'trainability' ? 'sage' : 'terracotta'}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function FitIndicator({ ok }: { ok: boolean }) {
  return ok ? (
    <span className="inline-flex items-center gap-1 font-medium text-[#4B6B58]">
      <CheckCircle2 className="h-4 w-4" /> Yes
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[#8C8175]">
      <XCircle className="h-4 w-4" /> Less ideal
    </span>
  )
}
