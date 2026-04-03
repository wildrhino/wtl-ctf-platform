'use client'

import type { Challenge, Category } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChallengeWithCategory extends Challenge {
  category: Category
}

const difficultyConfig = {
  easy: { label: 'Easy', color: 'bg-flux-success/20 text-flux-success border-flux-success/30' },
  medium: { label: 'Medium', color: 'bg-flux-amber/20 text-flux-amber border-flux-amber/30' },
  hard: { label: 'Hard', color: 'bg-flux-red/20 text-flux-red border-flux-red/30' },
  extreme: { label: 'Extreme', color: 'bg-flux-purple/20 text-flux-purple border-flux-purple/30' },
}

export function ChallengeCard({ 
  challenge,
  isSolved,
  onClick,
}: { 
  challenge: ChallengeWithCategory
  isSolved: boolean
  onClick: () => void
}) {
  const difficulty = difficultyConfig[challenge.difficulty]

  return (
    <Card 
      className={cn(
        'bg-card border-border cursor-pointer transition-all hover:border-flux-blue/50 hover:shadow-lg hover:shadow-flux-blue/10',
        isSolved && 'border-flux-success/30 bg-flux-success/5'
      )}
      onClick={onClick}
    >
      <CardContent className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={cn('text-xs border', difficulty.color)}>
              {difficulty.label}
            </Badge>
            {isSolved && (
              <Badge variant="outline" className="text-xs border-flux-success/30 bg-flux-success/20 text-flux-success">
                Solved
              </Badge>
            )}
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-flux-teal">{challenge.points}</p>
            <p className="text-xs text-muted-foreground">pts</p>
          </div>
        </div>

        {/* Title & Category */}
        <div>
          <h3 className="text-lg font-semibold text-foreground line-clamp-1">{challenge.title}</h3>
          <p className="text-xs text-muted-foreground">{challenge.category?.name}</p>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {challenge.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="w-3 h-3" />
            <span>{challenge.solve_count} solves</span>
          </div>
          {isSolved ? (
            <div className="flex items-center gap-1 text-xs text-flux-success">
              <CheckCircle2 className="w-3 h-3" />
              <span>Completed</span>
            </div>
          ) : (
            <span className="text-xs text-flux-blue font-medium">Start Challenge →</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
