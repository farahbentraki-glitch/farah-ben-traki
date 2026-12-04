import { Heart, Scale, Sparkles } from 'lucide-react'

interface NavbarProps {
  favoriteCount: number
  compareCount: number
  onOpenFavorites: () => void
  onOpenCompare: () => void
  onJumpToSection: (id: string) => void
}

export function Navbar({
  favoriteCount,
  compareCount,
  onOpenFavorites,
  onOpenCompare,
  onJumpToSection,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E7DFD3] bg-[#FAF7F2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F1B18] text-sm font-semibold text-[#FAF7F2] transition-transform group-hover:scale-105">
            CA
          </span>
          <div>
            <span className="font-editorial block text-lg font-semibold leading-tight tracking-tight text-[#1F1B18]">
              Canine Atlas
            </span>
            <span className="block text-[11px] uppercase tracking-[0.14em] text-[#7D7368]">
              Breed Guide &amp; Matchmaker
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#5A5148] md:flex">
          <button
            type="button"
            onClick={() => onJumpToSection('catalog')}
            className="transition-colors hover:text-[#B85233]"
          >
            Breed Catalog
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('matchmaker')}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#B85233]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#B85233]" />
            Matchmaker Quiz
          </button>
        </nav>

        <div className="flex items-center gap-2.5">
          {compareCount > 0 && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CEC0] bg-[#FFFDF9] px-3 py-1.5 text-xs font-semibold text-[#1F1B18] transition-colors hover:border-[#B85233] hover:text-[#B85233]"
            >
              <Scale className="h-3.5 w-3.5" />
              <span>Compare</span>
              <span className="rounded-full bg-[#1F1B18] px-1.5 py-0.5 text-[10px] text-[#FAF7F2]">
                {compareCount}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenFavorites}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CEC0] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold text-[#1F1B18] transition-colors hover:border-[#B85233] hover:text-[#B85233]"
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                favoriteCount > 0 ? 'fill-[#B85233] text-[#B85233]' : ''
              }`}
            />
            <span>Shortlist</span>
            <span className="rounded-full bg-[#EFE7DC] px-1.5 py-0.5 text-[10px] text-[#4B4239]">
              {favoriteCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
