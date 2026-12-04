import { ArrowDownRight, Compass, Sparkles } from 'lucide-react'
import type { Breed } from '../types/breed'

interface HeroProps {
  spotlightBreed: Breed
  totalBreeds: number
  onJumpToCatalog: () => void
  onJumpToQuiz: () => void
  onSelectBreed: (breed: Breed) => void
}

export function Hero({
  spotlightBreed,
  totalBreeds,
  onJumpToCatalog,
  onJumpToQuiz,
  onSelectBreed,
}: HeroProps) {
  return (
    <section className="border-b border-[#E7DFD3] bg-[#FAF7F2]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.85fr] lg:items-center lg:gap-14 lg:px-8 lg:py-16">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD5C7] bg-[#FFFDF9] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#6C635A]">
            <span className="h-2 w-2 rounded-full bg-[#4B6B58]" />
            Curated Field Guide &bull; {totalBreeds} Iconic Breeds
          </div>

          <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F1B18] sm:text-5xl lg:text-[3.4rem]">
            Find the dog breed built for your{' '}
            <span className="italic text-[#B85233]">real</span> everyday life.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#5A5148] sm:text-lg">
            Compare honest temperament ratings, grooming realities, and apartment
            compatibility across twenty thoughtfully profiled breeds—or let our
            two-minute matchmaker narrow down your ideal companion.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onJumpToQuiz}
              className="inline-flex items-center gap-2 rounded-full bg-[#B85233] px-6 py-3 text-sm font-semibold text-[#FFFDF9] shadow-sm transition-all hover:bg-[#9E4327] active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" />
              Take the Matchmaker Quiz
            </button>
            <button
              type="button"
              onClick={onJumpToCatalog}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4C9B8] bg-[#FFFDF9] px-6 py-3 text-sm font-semibold text-[#1F1B18] transition-colors hover:border-[#1F1B18]"
            >
              <Compass className="h-4 w-4" />
              Explore All Breeds
            </button>
          </div>

          <dl className="grid max-w-lg grid-cols-3 gap-6 border-t border-[#E7DFD3] pt-6">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#7D7368]">Sizes</dt>
              <dd className="font-editorial mt-0.5 text-xl font-semibold text-[#1F1B18]">
                Toy &ndash; Giant
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#7D7368]">Traits</dt>
              <dd className="font-editorial mt-0.5 text-xl font-semibold text-[#1F1B18]">
                6 Metrics
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#7D7368]">Compare</dt>
              <dd className="font-editorial mt-0.5 text-xl font-semibold text-[#1F1B18]">
                Up to 3 Side-by-Side
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-[#E5DCCD] bg-[#FFFDF9] p-3 shadow-[0_20px_50px_-24px_rgba(31,27,24,0.2)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EFE7DC]">
              <img
                src={spotlightBreed.image}
                alt={spotlightBreed.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-[#1F1B18]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FAF7F2] backdrop-blur-sm">
                Editorial Spotlight
              </span>
            </div>
            <div className="flex items-start justify-between gap-4 px-2 pb-2 pt-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#7D7368]">
                  {spotlightBreed.size} &bull; {spotlightBreed.origin}
                </p>
                <h2 className="font-editorial mt-1 text-xl font-semibold text-[#1F1B18]">
                  {spotlightBreed.name}
                </h2>
                <p className="mt-1 text-sm text-[#5A5148]">{spotlightBreed.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectBreed(spotlightBreed)}
                aria-label={`Read profile for ${spotlightBreed.name}`}
                className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD5C7] bg-[#FAF7F2] text-[#1F1B18] transition-colors hover:border-[#B85233] hover:bg-[#B85233] hover:text-white"
              >
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
