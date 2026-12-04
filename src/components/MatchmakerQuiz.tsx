import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Heart,
  RotateCcw,
  Scale,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Breed, QuizAnswers } from '../types/breed'
import { scoreBreedsForQuiz } from '../utils/matchmaker'

interface MatchmakerQuizProps {
  breeds: Breed[]
  favorites: string[]
  compareIds: string[]
  onSelectBreed: (breed: Breed) => void
  onToggleFavorite: (id: string) => void
  onToggleCompare: (id: string) => void
}

interface QuizQuestion<K extends keyof QuizAnswers> {
  key: K
  title: string
  subtitle: string
  options: Array<{ value: QuizAnswers[K]; label: string; detail: string }>
}

const QUESTIONS: Array<QuizQuestion<keyof QuizAnswers>> = [
  {
    key: 'livingSpace',
    title: 'Where will your dog spend most of their day?',
    subtitle: 'Space and noise tolerance shape which breeds settle happily indoors.',
    options: [
      {
        value: 'apartment',
        label: 'Apartment or Condo',
        detail: 'Compact floor plan, shared walls, elevator or stairs',
      },
      {
        value: 'townhouse',
        label: 'Townhouse or Small Patio',
        detail: 'Modest indoor room with quick neighborhood walk access',
      },
      {
        value: 'house-yard',
        label: 'House with Fenced Yard',
        detail: 'Room to stretch out and easy outdoor playtime',
      },
    ],
  },
  {
    key: 'activityLevel',
    title: 'What does your ideal daily exercise look like?',
    subtitle: 'Be honest about rainy Tuesdays as well as sunny weekends.',
    options: [
      {
        value: 'relaxed',
        label: 'Relaxed Strolls',
        detail: '20–30 minutes of easy neighborhood walks & couch time',
      },
      {
        value: 'moderate',
        label: 'Steady Daily Walks',
        detail: '45–60 minutes of brisk walking, fetch, and weekend parks',
      },
      {
        value: 'active',
        label: 'High-Energy Adventures',
        detail: '60–90+ minutes of running, hiking, or dog sports',
      },
    ],
  },
  {
    key: 'experience',
    title: 'How much dog-raising experience do you have?',
    subtitle: 'Some breeds practically train themselves; others test patience.',
    options: [
      {
        value: 'first-time',
        label: 'First-Time Dog Owner',
        detail: 'Looking for an eager, forgiving, easy-to-guide partner',
      },
      {
        value: 'some',
        label: 'Some Experience',
        detail: 'Comfortable with basic routines and puppy consistency',
      },
      {
        value: 'experienced',
        label: 'Experienced Handler',
        detail: 'Happy to channel independent or high-drive working breeds',
      },
    ],
  },
  {
    key: 'sheddingTolerance',
    title: 'How do you feel about dog hair on your sofa?',
    subtitle: 'Coat type affects both vacuuming and routine grooming.',
    options: [
      {
        value: 'low-only',
        label: 'Keep Shedding Minimal',
        detail: 'Prefer low-shedding curls, short sleek coats, or terrier hair',
      },
      {
        value: 'moderate',
        label: 'Moderate Is Fine',
        detail: 'Do not mind weekly brushing and light seasonal fur',
      },
      {
        value: 'any',
        label: 'Fluff Doesn’t Bother Me',
        detail: 'Bring on the double coats and cozy fur drifts',
      },
    ],
  },
  {
    key: 'household',
    title: 'Who else shares your home?',
    subtitle: 'Helps match patience with kids or friendliness around other animals.',
    options: [
      {
        value: 'solo-couple',
        label: 'Solo or Adult Household',
        detail: 'Calm adult schedule with predictable routines',
      },
      {
        value: 'family-kids',
        label: 'Family with Children',
        detail: 'Need sturdy patience for playdates and lively noise',
      },
      {
        value: 'multi-pet',
        label: 'Other Dogs or Cats',
        detail: 'Looking for a sociable, low-prey-drive housemate',
      },
    ],
  },
  {
    key: 'preferredSize',
    title: 'Do you have a preferred dog size?',
    subtitle: 'Think about travel, lifting, and living room footprint.',
    options: [
      {
        value: 'small-toy',
        label: 'Toy or Small (under 30 lbs)',
        detail: 'Portable, cozy, and easy to carry when needed',
      },
      {
        value: 'medium',
        label: 'Medium (25–55 lbs)',
        detail: 'Sturdy trail buddy without giant-breed footprint',
      },
      {
        value: 'large-giant',
        label: 'Large or Giant (50+ lbs)',
        detail: 'Big presence, soulful weight, and generous cuddles',
      },
      {
        value: 'any',
        label: 'Open to Any Size',
        detail: 'Match me purely on temperament and lifestyle fit',
      },
    ],
  },
]

const DEFAULT_ANSWERS: QuizAnswers = {
  livingSpace: 'apartment',
  activityLevel: 'moderate',
  experience: 'first-time',
  sheddingTolerance: 'moderate',
  household: 'solo-couple',
  preferredSize: 'any',
}

export function MatchmakerQuiz({
  breeds,
  favorites,
  compareIds,
  onSelectBreed,
  onToggleFavorite,
  onToggleCompare,
}: MatchmakerQuizProps) {
  const [answers, setAnswers] = useLocalStorage<QuizAnswers>(
    'canine-atlas-quiz-answers',
    DEFAULT_ANSWERS,
  )
  const [completed, setCompleted] = useLocalStorage<boolean>(
    'canine-atlas-quiz-completed',
    false,
  )
  const [step, setStep] = useState(0)

  const currentQuestion = QUESTIONS[step]
  const topMatches = useMemo(
    () => scoreBreedsForQuiz(breeds, answers).slice(0, 3),
    [breeds, answers],
  )

  const handleSelectOption = (value: QuizAnswers[keyof QuizAnswers]) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.key]: value }))
  }

  const handleNext = () => {
    if (step < QUESTIONS.length - 1) {
      setStep((s) => s + 1)
    } else {
      setCompleted(true)
    }
  }

  const handleRetake = () => {
    setCompleted(false)
    setStep(0)
  }

  return (
    <section
      id="matchmaker"
      className="border-t border-[#E7DFD3] bg-[#F3EDE2] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#B85233]">
            <Sparkles className="h-3.5 w-3.5" />
            Lifestyle Matchmaker
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1F1B18] sm:text-4xl">
            {completed
              ? 'Your Top Breed Matches'
              : 'Six Questions to Find Your Match'}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#5A5148] sm:text-base">
            {completed
              ? 'Scored against living space, energy rhythm, shedding tolerance, and household dynamics.'
              : 'Answer honestly—there are no wrong choices, only honest compatibility.'}
          </p>
        </div>

        {!completed ? (
          <div className="rounded-3xl border border-[#DFD5C7] bg-[#FFFDF9] p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7D7368]">
                Question {step + 1} of {QUESTIONS.length}
              </span>
              <div className="flex flex-1 max-w-xs gap-1.5">
                {QUESTIONS.map((q, idx) => (
                  <span
                    key={q.key}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      idx <= step ? 'bg-[#B85233]' : 'bg-[#EAE2D6]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <h3 className="font-editorial text-2xl font-semibold text-[#1F1B18]">
              {currentQuestion.title}
            </h3>
            <p className="mt-1 text-sm text-[#6C635A]">{currentQuestion.subtitle}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((opt) => {
                const selected = answers[currentQuestion.key] === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectOption(opt.value)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      selected
                        ? 'border-[#B85233] bg-[#FDF5F1] ring-1 ring-[#B85233]'
                        : 'border-[#E5DCCD] bg-[#FAF7F2] hover:border-[#B85233]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#1F1B18]">
                        {opt.label}
                      </span>
                      <span
                        className={`h-4 w-4 rounded-full border-2 ${
                          selected
                            ? 'border-[#B85233] bg-[#B85233]'
                            : 'border-[#C9BEB0]'
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#6C635A]">
                      {opt.detail}
                    </p>
                  </button>
                )
              })}
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#EFE7DC] pt-5">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#5A5148] transition-colors hover:text-[#1F1B18] disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1F1B18] px-6 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#B85233]"
              >
                {step === QUESTIONS.length - 1 ? 'Reveal My Matches' : 'Next Question'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-5 md:grid-cols-3">
              {topMatches.map((match, idx) => {
                const isFav = favorites.includes(match.breed.id)
                const isCmp = compareIds.includes(match.breed.id)
                return (
                  <div
                    key={match.breed.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-[#DFD5C7] bg-[#FFFDF9] shadow-sm"
                  >
                    <div className="relative aspect-[4/3] bg-[#EFE7DC]">
                      <img
                        src={match.breed.image}
                        alt={match.breed.name}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#1F1B18]/90 px-3 py-1 text-xs font-semibold text-[#FAF7F2]">
                        #{idx + 1} Match &bull; {match.score}%
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C8175]">
                        {match.breed.size} &bull; {match.breed.group}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectBreed(match.breed)}
                        className="mt-1 text-left"
                      >
                        <h3 className="font-editorial text-xl font-semibold text-[#1F1B18] hover:text-[#B85233]">
                          {match.breed.name}
                        </h3>
                      </button>

                      <ul className="mt-3 space-y-1.5 text-xs text-[#3D352E]">
                        {match.reasons.map((reason) => (
                          <li key={reason} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B6B58]" />
                            <span>{reason}</span>
                          </li>
                        ))}
                        {match.considerations.map((note) => (
                          <li
                            key={note}
                            className="flex items-start gap-1.5 text-[#7A5B44]"
                          >
                            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B85233]" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#F0EAE0] pt-4">
                        <button
                          type="button"
                          onClick={() => onSelectBreed(match.breed)}
                          className="text-xs font-semibold text-[#B85233] hover:text-[#8E3A20]"
                        >
                          View Profile &rarr;
                        </button>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onToggleFavorite(match.breed.id)}
                            aria-label={`Toggle shortlist for ${match.breed.name}`}
                            className="rounded-full border border-[#DFD5C7] p-1.5 hover:border-[#B85233]"
                          >
                            <Heart
                              className={`h-3.5 w-3.5 ${
                                isFav
                                  ? 'fill-[#B85233] text-[#B85233]'
                                  : 'text-[#5A5148]'
                              }`}
                            />
                          </button>
                          <button
                            type="button"
                            disabled={!isCmp && compareIds.length >= 3}
                            onClick={() => onToggleCompare(match.breed.id)}
                            aria-label={`Compare ${match.breed.name}`}
                            className={`rounded-full border p-1.5 ${
                              isCmp
                                ? 'border-[#1F1B18] bg-[#1F1B18] text-white'
                                : 'border-[#DFD5C7] text-[#5A5148] hover:border-[#1F1B18]'
                            } disabled:opacity-40`}
                          >
                            <Scale className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-2 rounded-full border border-[#CFC3B2] bg-[#FFFDF9] px-5 py-2.5 text-xs font-semibold text-[#1F1B18] transition-colors hover:border-[#B85233] hover:text-[#B85233]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Adjust Answers &amp; Retake Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
