'use client'

import { useState } from 'react'
import type { Challenge, Category } from '@/lib/types'
import { ChallengeCard } from './challenge-card'
import { ChallengeModal } from './challenge-modal'

interface ChallengeWithCategory extends Challenge {
  category: Category
}

export function ChallengeGrid({ 
  challenges,
  solvedIds,
}: { 
  challenges: ChallengeWithCategory[]
  solvedIds: Set<string>
}) {
  const [selectedChallenge, setSelectedChallenge] = useState<ChallengeWithCategory | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {challenges.map((challenge) => (
          <ChallengeCard 
            key={challenge.id}
            challenge={challenge}
            isSolved={solvedIds.has(challenge.id)}
            onClick={() => setSelectedChallenge(challenge)}
          />
        ))}

        {challenges.length === 0 && (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground">No challenges found for the selected filters.</p>
          </div>
        )}
      </div>

      {selectedChallenge && (
        <ChallengeModal 
          challenge={selectedChallenge}
          isSolved={solvedIds.has(selectedChallenge.id)}
          onClose={() => setSelectedChallenge(null)}
        />
      )}
    </>
  )
}
