'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Zap } from 'lucide-react'

interface Operator {
  id: string
  callsign: string
  avatar_url: string | null
  total_points: number
  rank: string
}

export function TopOperators({ 
  operators,
  currentUserId,
}: { 
  operators: Operator[]
  currentUserId?: string
}) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Top Operators</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {operators.length > 0 ? (
          operators.map((operator, index) => {
            const isCurrentUser = operator.id === currentUserId
            return (
              <div 
                key={operator.id} 
                className={cn(
                  'flex items-center gap-3 p-2 rounded-lg transition-colors',
                  isCurrentUser 
                    ? 'bg-flux-blue/20 border border-flux-blue/30' 
                    : 'hover:bg-secondary/50'
                )}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-flux-blue to-flux-teal flex items-center justify-center text-white text-xs font-bold">
                  {operator.callsign?.charAt(0) || '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground truncate">
                      {operator.callsign}
                    </p>
                    {isCurrentUser && (
                      <span className="text-xs text-flux-teal">(You)</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{operator.rank}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-flux-teal">{operator.total_points.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">pts</p>
                </div>
              </div>
            )
          })
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            No operators ranked yet.
          </p>
        )}

        {operators.length > 0 && (
          <>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full mt-2 border-border text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link href="/dashboard/arena">
                <Zap className="w-4 h-4 mr-2" />
                Quick Deploy
              </Link>
            </Button>

            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link href="/dashboard/leaderboard">
                View Full Leaderboard
              </Link>
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  )
}
