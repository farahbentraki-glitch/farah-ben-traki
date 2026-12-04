import { useMemo, useState } from 'react'
import { BreedCard } from './components/BreedCard'
import { BreedDetailModal } from './components/BreedDetailModal'
import { CompareBar } from './components/CompareBar'
import { CompareModal } from './components/CompareModal'
import { FavoritesDrawer } from './components/FavoritesDrawer'
import { FilterBar } from './components/FilterBar'
import { Hero } from './components/Hero'
import { MatchmakerQuiz } from './components/MatchmakerQuiz'
import { Navbar } from './components/Navbar'
import { BREEDS } from './data/breeds'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { Breed, FilterState } from './types/breed'

const INITIAL_FILTERS: FilterState = {
  search: '',
  size: 'All',
  energy: 'All',
  shedding: 'All',
  apartmentOnly: false,
  kidFriendlyOnly: false,
  firstTimeOnly: false,
  sortBy: 'featured',
}

function matchesBucket(level: number, bucket: 'All' | 'Low' | 'Moderate' | 'High') {
  if (bucket === 'All') return true
  if (bucket === 'Low') return level <= 2
  if (bucket === 'Moderate') return level === 3
  return level >= 4
}

export function App() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS)
  const [selectedBreed, setSelectedBreed] = useState<Breed | null>(null)
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    'canine-atlas-favorites',
    [],
  )
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [compareOpen, setCompareOpen] = useState(false)
  const [favoritesOpen, setFavoritesOpen] = useState(false)

  const filteredBreeds = useMemo(() => {
    const query = filters.search.trim().toLowerCase()

    const list = BREEDS.filter((breed) => {
      if (query) {
        const haystack = [
          breed.name,
          breed.tagline,
          breed.origin,
          breed.group,
          breed.coatType,
          ...breed.temperamentTags,
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(query)) return false
      }

      if (filters.size !== 'All' && breed.size !== filters.size) return false
      if (!matchesBucket(breed.traits.energy, filters.energy)) return false
      if (!matchesBucket(breed.traits.shedding, filters.shedding)) return false
      if (filters.apartmentOnly && !breed.apartmentFriendly) return false
      if (filters.kidFriendlyOnly && !breed.goodWithKids) return false
      if (filters.firstTimeOnly && !breed.firstTimeFriendly) return false

      return true
    })

    if (filters.sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (filters.sortBy === 'lowest-shedding') {
      return [...list].sort((a, b) => a.traits.shedding - b.traits.shedding)
    }
    if (filters.sortBy === 'lowest-energy') {
      return [...list].sort((a, b) => a.traits.energy - b.traits.energy)
    }
    if (filters.sortBy === 'affection') {
      return [...list].sort((a, b) => b.traits.affection - a.traits.affection)
    }
    return list
  }, [filters])

  const favoriteBreeds = useMemo(
    () => BREEDS.filter((b) => favorites.includes(b.id)),
    [favorites],
  )

  const compareBreeds = useMemo(
    () =>
      compareIds
        .map((id) => BREEDS.find((b) => b.id === id))
        .filter((b): b is Breed => Boolean(b)),
    [compareIds],
  )

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id)
      if (prev.length >= 3) return prev
      return [...prev, id]
    })
  }

  const jumpToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  // Feature Golden Retriever or Cavalier as warm editorial spotlight
  const spotlightBreed = BREEDS[0]

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1B18]">
      <Navbar
        favoriteCount={favorites.length}
        compareCount={compareIds.length}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onJumpToSection={jumpToSection}
      />

      <main>
        <Hero
          spotlightBreed={spotlightBreed}
          totalBreeds={BREEDS.length}
          onJumpToCatalog={() => jumpToSection('catalog')}
          onJumpToQuiz={() => jumpToSection('matchmaker')}
          onSelectBreed={setSelectedBreed}
        />

        <section
          id="catalog"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B85233]">
                Curated Directory
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
                Explore Every Breed
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5A5148]">
              Filter by home fit, coat shedding, and energy level—or pick up to
              three breeds to compare side by side.
            </p>
          </div>

          <FilterBar
            filters={filters}
            totalMatches={filteredBreeds.length}
            totalBreeds={BREEDS.length}
            onChange={setFilters}
            onReset={() => setFilters(INITIAL_FILTERS)}
          />

          {filteredBreeds.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-[#D8CEC0] bg-[#FFFDF9] p-12 text-center">
              <h3 className="font-editorial text-xl font-semibold text-[#1F1B18]">
                No breeds match all of those filters
              </h3>
              <p className="mt-2 text-sm text-[#6C635A]">
                Try loosening one trait filter or resetting your search query.
              </p>
              <button
                type="button"
                onClick={() => setFilters(INITIAL_FILTERS)}
                className="mt-5 rounded-full bg-[#1F1B18] px-5 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#B85233]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBreeds.map((breed) => (
                <BreedCard
                  key={breed.id}
                  breed={breed}
                  isFavorite={favorites.includes(breed.id)}
                  isCompared={compareIds.includes(breed.id)}
                  compareDisabled={compareIds.length >= 3}
                  onSelect={setSelectedBreed}
                  onToggleFavorite={toggleFavorite}
                  onToggleCompare={toggleCompare}
                />
              ))}
            </div>
          )}
        </section>

        <MatchmakerQuiz
          breeds={BREEDS}
          favorites={favorites}
          compareIds={compareIds}
          onSelectBreed={setSelectedBreed}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
        />
      </main>

      <footer className="border-t border-[#E7DFD3] bg-[#FAF7F2] py-10 text-center text-xs text-[#7D7368]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-editorial text-base font-semibold text-[#1F1B18]">
            Canine Atlas
          </p>
          <p className="mt-1">
            A warm editorial field guide for choosing a companion that fits your life.
          </p>
        </div>
      </footer>

      <CompareBar
        breeds={compareBreeds}
        onRemove={toggleCompare}
        onClear={() => setCompareIds([])}
        onOpenCompare={() => setCompareOpen(true)}
      />

      <BreedDetailModal
        breed={selectedBreed}
        isFavorite={selectedBreed ? favorites.includes(selectedBreed.id) : false}
        isCompared={selectedBreed ? compareIds.includes(selectedBreed.id) : false}
        compareDisabled={compareIds.length >= 3}
        onClose={() => setSelectedBreed(null)}
        onToggleFavorite={toggleFavorite}
        onToggleCompare={toggleCompare}
      />

      <CompareModal
        open={compareOpen}
        breeds={compareBreeds}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => {
          const next = compareIds.filter((item) => item !== id)
          setCompareIds(next)
          if (next.length === 0) setCompareOpen(false)
        }}
      />

      <FavoritesDrawer
        open={favoritesOpen}
        breeds={favoriteBreeds}
        onClose={() => setFavoritesOpen(false)}
        onSelectBreed={setSelectedBreed}
        onRemoveFavorite={toggleFavorite}
        onCompareAll={(ids) => {
          setCompareIds(ids)
          setCompareOpen(true)
        }}
      />
    </div>
  )
}

export default App
