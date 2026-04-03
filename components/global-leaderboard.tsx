'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Trophy } from 'lucide-react'

interface Operator {
  id: string
  callsign: string
  avatar_url: string | null
  total_points: number
  rank: string
}

export function GlobalLeaderboard({ 
  operators,
  currentUserId,
}: { 
  operators: Operator[]
  currentUserId?: string
}) {
  // Calculate efficiency (mock for now, would need more data)
  const operatorsWithStats = operators.map((op, index) => ({
    ...op,
    position: index + 1,
    efficiency: Math.round(70 + Math.random() * 28), // Mock efficiency
    domain: ['Pwn', 'Web Ops', 'Forensics', 'Crypto', 'Hardware'][Math.floor(Math.random() * 5)],
  }))

  return (
    <Card className="bg-card border-border sticky top-6">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Trophy className="w-5 h-5 text-flux-amber" />
          Global Leaderboard (Top Ops)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-2 text-xs text-muted-foreground uppercase tracking-wider pb-2 border-b border-border">
          <div className="col-span-5">Operator</div>
          <div className="col-span-3">Domain</div>
          <div className="col-span-2">Efficiency</div>
          <div className="col-span-2 text-right">Score</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-border">
          {operatorsWithStats.map((operator) => {
            const isCurrentUser = operator.id === currentUserId
            return (
              <div 
                key={operator.id}
                className={cn(
                  'grid grid-cols-12 gap-2 py-3 items-center',
                  isCurrentUser && 'bg-flux-blue/10 -mx-4 px-4 rounded'
                )}
              >
                <div className="col-span-5 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-flux-blue to-flux-teal flex items-center justify-center text-white text-xs font-bold">
                    {operator.callsign?.charAt(0) || '?'}
                  </div>
                  <span className="text-sm font-medium text-foreground truncate">
                    {operator.callsign}
                  </span>
                </div>
                <div className="col-span-3 text-xs text-muted-foreground">
                  {operator.domain}
                </div>
                <div className="col-span-2">
                  <div className="flex items-center gap-1">
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-flux-teal rounded-full"
                        style={{ width: `${operator.efficiency}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{operator.efficiency}%</span>
                  </div>
                </div>
                <div className="col-span-2 text-right">
                  <span className="text-sm font-bold text-flux-teal">
                    {operator.total_points.toLocaleString()}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {operators.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No operators ranked yet.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
