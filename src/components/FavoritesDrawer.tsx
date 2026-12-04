import { Heart, Scale, Trash2, X } from 'lucide-react'
import { useEffect } from 'react'
import type { Breed } from '../types/breed'

interface FavoritesDrawerProps {
  open: boolean
  breeds: Breed[]
  onClose: () => void
  onSelectBreed: (breed: Breed) => void
  onRemoveFavorite: (id: string) => void
  onCompareAll: (ids: string[]) => void
}

export function FavoritesDrawer({
  open,
  breeds,
  onClose,
  onSelectBreed,
  onRemoveFavorite,
  onCompareAll,
}: FavoritesDrawerProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1B18]/45 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-title"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#DFD5C7] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E7DFD3] px-6 py-4">
          <div>
            <h2
              id="shortlist-title"
              className="font-editorial text-xl font-semibold text-[#1F1B18]"
            >
              Saved Shortlist
            </h2>
            <p className="text-xs text-[#7D7368]">
              Stored locally in your browser ({breeds.length} saved)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD5C7] bg-[#FFFDF9] text-[#1F1B18] hover:bg-[#1F1B18] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {breeds.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE7DC] text-[#B85233]">
                <Heart className="h-5 w-5" />
              </div>
              <p className="font-editorial mt-4 text-lg font-semibold text-[#1F1B18]">
                Your shortlist is empty
              </p>
              <p className="mt-1.5 text-sm text-[#6C635A]">
                Tap the heart icon on any breed card or matchmaker result to keep a
                personal shortlist.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {breeds.map((breed) => (
                <li
                  key={breed.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#E7DFD3] bg-[#FFFDF9] p-3"
                >
                  <img
                    src={breed.image}
                    alt={breed.name}
                    className="h-16 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onSelectBreed(breed)
                      }}
                      className="text-left"
                    >
                      <h3 className="font-editorial truncate text-base font-semibold text-[#1F1B18] hover:text-[#B85233]">
                        {breed.name}
                      </h3>
                    </button>
                    <p className="text-xs text-[#7D7368]">
                      {breed.size} &bull; {breed.weightLbs}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(breed.id)}
                    aria-label={`Remove ${breed.name} from shortlist`}
                    className="rounded-full p-2 text-[#8C8175] transition-colors hover:bg-[#FAF7F2] hover:text-[#B85233]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {breeds.length >= 2 && (
          <div className="border-t border-[#E7DFD3] bg-[#FFFDF9] p-4">
            <button
              type="button"
              onClick={() => {
                onClose()
                onCompareAll(breeds.slice(0, 3).map((b) => b.id))
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1B18] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#B85233]"
            >
              <Scale className="h-3.5 w-3.5" />
              Compare Top {Math.min(3, breeds.length)} Saved Breeds
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
