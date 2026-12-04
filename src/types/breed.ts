export type BreedSize = 'Toy' | 'Small' | 'Medium' | 'Large' | 'Giant'

export type BreedGroup =
  | 'Sporting'
  | 'Hound'
  | 'Working'
  | 'Terrier'
  | 'Toy'
  | 'Non-Sporting'
  | 'Herding'

export type TraitLevel = 1 | 2 | 3 | 4 | 5

export interface BreedTraits {
  affection: TraitLevel
  energy: TraitLevel
  trainability: TraitLevel
  shedding: TraitLevel
  grooming: TraitLevel
  barking: TraitLevel
}

export interface BreedCareNotes {
  exercise: string
  grooming: string
  training: string
  nutrition: string
}

export interface Breed {
  id: string
  name: string
  tagline: string
  group: BreedGroup
  size: BreedSize
  origin: string
  lifespan: string
  weightLbs: string
  heightIn: string
  image: string
  coatType: string
  apartmentFriendly: boolean
  goodWithKids: boolean
  goodWithPets: boolean
  firstTimeFriendly: boolean
  traits: BreedTraits
  temperamentTags: string[]
  summary: string
  careNotes: BreedCareNotes
  funFact: string
}

export interface FilterState {
  search: string
  size: BreedSize | 'All'
  energy: 'All' | 'Low' | 'Moderate' | 'High'
  shedding: 'All' | 'Low' | 'Moderate' | 'High'
  apartmentOnly: boolean
  kidFriendlyOnly: boolean
  firstTimeOnly: boolean
  sortBy: 'featured' | 'name' | 'lowest-shedding' | 'lowest-energy' | 'affection'
}

export interface QuizAnswers {
  livingSpace: 'apartment' | 'townhouse' | 'house-yard'
  activityLevel: 'relaxed' | 'moderate' | 'active'
  experience: 'first-time' | 'some' | 'experienced'
  sheddingTolerance: 'low-only' | 'moderate' | 'any'
  household: 'solo-couple' | 'family-kids' | 'multi-pet'
  preferredSize: 'any' | 'small-toy' | 'medium' | 'large-giant'
}

export interface QuizMatch {
  breed: Breed
  score: number
  reasons: string[]
  considerations: string[]
}
