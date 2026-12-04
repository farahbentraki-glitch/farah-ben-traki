import type { Breed, QuizAnswers, QuizMatch } from '../types/breed'

export function scoreBreedsForQuiz(
  breeds: Breed[],
  answers: QuizAnswers,
): QuizMatch[] {
  const results = breeds.map((breed) => {
    let points = 0
    const maxPoints = 100
    const reasons: string[] = []
    const considerations: string[] = []

    // 1. Living space (22 pts)
    if (answers.livingSpace === 'apartment') {
      if (breed.apartmentFriendly) {
        points += 22
        reasons.push('Adapts comfortably to apartment living')
      } else if (breed.traits.energy <= 3) {
        points += 10
        considerations.push('Prefers yard access, though calm indoors')
      } else {
        points += 2
        considerations.push('Needs room to roam beyond a compact apartment')
      }
    } else if (answers.livingSpace === 'townhouse') {
      points += breed.apartmentFriendly ? 22 : 16
      if (breed.apartmentFriendly) {
        reasons.push('Easy fit for townhouse and neighborhood living')
      }
    } else {
      points += 22
      if (!breed.apartmentFriendly) {
        reasons.push('Will love having a house and yard to explore')
      }
    }

    // 2. Activity level (22 pts)
    const energy = breed.traits.energy
    if (answers.activityLevel === 'relaxed') {
      if (energy <= 2) {
        points += 22
        reasons.push('Matches a relaxed daily walking routine')
      } else if (energy === 3) {
        points += 15
      } else {
        points += 3
        considerations.push('Requires 60+ minutes of vigorous daily exercise')
      }
    } else if (answers.activityLevel === 'moderate') {
      if (energy === 3 || energy === 4) {
        points += 22
        reasons.push('Great match for steady daily walks and weekend outings')
      } else if (energy === 2) {
        points += 17
        reasons.push('Happy to join moderate walks without demanding marathons')
      } else {
        points += 10
        considerations.push('Very high athletic drive—loves extra runs or dog sports')
      }
    } else {
      if (energy >= 4) {
        points += 22
        reasons.push('Built for active hikes, runs, and outdoor adventures')
      } else if (energy === 3) {
        points += 15
      } else {
        points += 6
        considerations.push('Prefers shorter, gentler strolls over long hikes')
      }
    }

    // 3. Experience level (16 pts)
    if (answers.experience === 'first-time') {
      if (breed.firstTimeFriendly && breed.traits.trainability >= 4) {
        points += 16
        reasons.push('Eager to please and welcoming for first-time owners')
      } else if (breed.firstTimeFriendly) {
        points += 13
        reasons.push('Approachable temperament for newer dog owners')
      } else {
        points += 4
        considerations.push('Independent or high-drive breed—benefits from experienced training')
      }
    } else if (answers.experience === 'some') {
      points += breed.traits.trainability >= 3 ? 16 : 12
    } else {
      points += 16
      if (!breed.firstTimeFriendly) {
        reasons.push('Rewards confident, structured handling and training')
      }
    }

    // 4. Shedding tolerance (16 pts)
    const shedding = breed.traits.shedding
    if (answers.sheddingTolerance === 'low-only') {
      if (shedding <= 2) {
        points += 16
        reasons.push('Low-shedding coat keeps furniture and clothes cleaner')
      } else if (shedding === 3) {
        points += 8
        considerations.push('Moderate seasonal shedding—needs regular brushing')
      } else {
        points += 1
        considerations.push('Heavy shedder—expect regular coat maintenance')
      }
    } else if (answers.sheddingTolerance === 'moderate') {
      if (shedding <= 3) {
        points += 16
      } else if (shedding === 4) {
        points += 10
        considerations.push('Seasonal coat blows will need extra brushing')
      } else {
        points += 6
        considerations.push('High shedding year-round')
      }
    } else {
      points += 16
    }

    // 5. Household setup (12 pts)
    if (answers.household === 'family-kids') {
      if (breed.goodWithKids) {
        points += 12
        reasons.push('Patient, warm demeanor with children')
      } else {
        points += 2
        considerations.push('Better suited to older kids or adult-only homes')
      }
    } else if (answers.household === 'multi-pet') {
      if (breed.goodWithPets) {
        points += 12
        reasons.push('Generally sociable with other pets')
      } else {
        points += 3
        considerations.push('Strong prey drive or prefers being the solo pet')
      }
    } else {
      points += 12
    }

    // 6. Preferred size (12 pts)
    if (answers.preferredSize === 'any') {
      points += 12
    } else if (answers.preferredSize === 'small-toy') {
      if (breed.size === 'Toy' || breed.size === 'Small') {
        points += 12
        reasons.push(`Fits your preferred ${breed.size.toLowerCase()} size`)
      } else if (breed.size === 'Medium') {
        points += 5
        considerations.push('Slightly larger than your ideal size target')
      } else {
        points += 1
        considerations.push(`Larger (${breed.size}) than your preferred size`)
      }
    } else if (answers.preferredSize === 'medium') {
      if (breed.size === 'Medium') {
        points += 12
        reasons.push('Hits the medium-size sweet spot')
      } else if (breed.size === 'Small' || breed.size === 'Large') {
        points += 6
      } else {
        points += 2
      }
    } else {
      if (breed.size === 'Large' || breed.size === 'Giant') {
        points += 12
        reasons.push(`Matches your preference for a ${breed.size.toLowerCase()} companion`)
      } else if (breed.size === 'Medium') {
        points += 6
      } else {
        points += 2
        considerations.push(`Smaller (${breed.size}) than your preferred size`)
      }
    }

    const score = Math.min(99, Math.max(25, Math.round((points / maxPoints) * 100)))

    return {
      breed,
      score,
      reasons: reasons.slice(0, 3),
      considerations: considerations.slice(0, 2),
    }
  })

  return results.sort((a, b) => b.score - a.score)
}
