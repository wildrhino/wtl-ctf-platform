'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Challenge, Category } from '@/lib/types'
import { createClient } from '@/lib/supabase/client'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { CheckCircle2, XCircle, Flag, Users, AlertTriangle } from 'lucide-react'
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

export function ChallengeModal({
  challenge,
  isSolved,
  onClose,
}: {
  challenge: ChallengeWithCategory
  isSolved: boolean
  onClose: () => void
}) {
  const [flag, setFlag] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<'success' | 'error' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const difficulty = difficultyConfig[challenge.difficulty]

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!flag.trim() || isSolved) return

    setIsSubmitting(true)
    setResult(null)
    setError(null)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError('You must be logged in to submit flags.')
      setIsSubmitting(false)
      return
    }

    // Check if flag is correct
    const isCorrect = flag.trim() === challenge.flag

    // Record the submission
    await supabase.from('submissions').insert({
      user_id: user.id,
      challenge_id: challenge.id,
      submitted_flag: flag.trim(),
      is_correct: isCorrect,
    })

    if (isCorrect) {
      // Record the solve
      await supabase.from('solved_challenges').insert({
        user_id: user.id,
        challenge_id: challenge.id,
        points_earned: challenge.points,
      })

      // Update user's total points
      const { data: profile } = await supabase
        .from('profiles')
        .select('total_points')
        .eq('id', user.id)
        .single()

      await supabase
        .from('profiles')
        .update({ 
          total_points: (profile?.total_points || 0) + challenge.points,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)

      // Update challenge solve count
      await supabase
        .from('challenges')
        .update({ solve_count: challenge.solve_count + 1 })
        .eq('id', challenge.id)

      setResult('success')
      setTimeout(() => {
        router.refresh()
        onClose()
      }, 2000)
    } else {
      setResult('error')
    }

    setIsSubmitting(false)
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg bg-card border-border">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className={cn('text-xs border', difficulty.color)}>
              {difficulty.label}
            </Badge>
            <Badge variant="outline" className="text-xs border-border">
              {challenge.category?.name}
            </Badge>
            {isSolved && (
              <Badge variant="outline" className="text-xs border-flux-success/30 bg-flux-success/20 text-flux-success">
                Solved
              </Badge>
            )}
          </div>
          <DialogTitle className="text-xl">{challenge.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Points & Solves */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-flux-teal">{challenge.points}</span>
              <span className="text-sm text-muted-foreground">points</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{challenge.solve_count} solves</span>
            </div>
          </div>

          {/* Description */}
          <div className="p-4 rounded-lg bg-secondary/50 border border-border">
            <p className="text-sm text-foreground whitespace-pre-wrap">
              {challenge.description}
            </p>
          </div>

          {/* Hints */}
          {challenge.hints && challenge.hints.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-flux-amber" />
                Hints Available
              </h4>
              <p className="text-xs text-muted-foreground">
                {challenge.hints.length} hint(s) available. Using hints may reduce points earned.
              </p>
            </div>
          )}

          {/* Result Message */}
          {result === 'success' && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-flux-success/10 border border-flux-success/20 text-flux-success">
              <CheckCircle2 className="w-5 h-5" />
              <div>
                <p className="font-medium">Flag Captured!</p>
                <p className="text-sm opacity-80">+{challenge.points} points earned</p>
              </div>
            </div>
          )}

          {result === 'error' && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-flux-red/10 border border-flux-red/20 text-flux-red">
              <XCircle className="w-5 h-5" />
              <div>
                <p className="font-medium">Invalid Flag</p>
                <p className="text-sm opacity-80">Try again, operator.</p>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-flux-red/10 border border-flux-red/20 text-flux-red text-sm">
              <XCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* Flag Submission */}
          {!isSolved && result !== 'success' && (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <div className="flex-1 relative">
                <Flag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={flag}
                  onChange={(e) => setFlag(e.target.value)}
                  placeholder="FLAG{...}"
                  className="pl-10 bg-secondary border-border font-mono"
                  disabled={isSubmitting}
                />
              </div>
              <Button 
                type="submit" 
                className="bg-flux-blue hover:bg-flux-blue/90 text-white"
                disabled={isSubmitting || !flag.trim()}
              >
                {isSubmitting ? <Spinner className="w-4 h-4" /> : 'Submit'}
              </Button>
            </form>
          )}

          {isSolved && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-flux-success/10 border border-flux-success/20 text-flux-success">
              <CheckCircle2 className="w-5 h-5" />
              <p className="font-medium">You have already solved this challenge!</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
