import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trophy, Medal, Award } from 'lucide-react'
import { cn } from '@/lib/utils'

export default async function LeaderboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch all operators ordered by points
  const { data: operators } = await supabase
    .from('profiles')
    .select('id, callsign, avatar_url, total_points, rank')
    .order('total_points', { ascending: false })
    .limit(100)

  // Calculate stats
  const topOperator = operators?.[0]
  const currentUserRank = operators?.findIndex(o => o.id === user?.id) ?? -1

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Global Leaderboard</h1>
        <p className="text-muted-foreground mt-1">Top operators across all domains</p>
      </div>

      {/* Top 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {operators?.slice(0, 3).map((op, index) => {
          const icons = [Trophy, Medal, Award]
          const colors = ['text-flux-amber', 'text-gray-400', 'text-amber-700']
          const bgColors = ['bg-flux-amber/10 border-flux-amber/30', 'bg-gray-400/10 border-gray-400/30', 'bg-amber-700/10 border-amber-700/30']
          const Icon = icons[index]
          
          return (
            <Card key={op.id} className={cn('border', bgColors[index])}>
              <CardContent className="p-6 text-center">
                <div className={cn('w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center', colors[index])}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-flux-blue to-flux-teal flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                  {op.callsign?.charAt(0) || '?'}
                </div>
                <h3 className="text-lg font-bold text-foreground">{op.callsign}</h3>
                <p className="text-sm text-muted-foreground">{op.rank}</p>
                <p className="text-2xl font-bold text-flux-teal mt-2">{op.total_points.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Your Rank */}
      {currentUserRank !== -1 && (
        <Card className="bg-flux-blue/10 border-flux-blue/30">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold text-flux-blue">#{currentUserRank + 1}</div>
              <div>
                <p className="font-medium text-foreground">Your Current Rank</p>
                <p className="text-sm text-muted-foreground">
                  {operators?.[currentUserRank]?.total_points.toLocaleString()} points
                </p>
              </div>
            </div>
            {currentUserRank > 0 && operators?.[currentUserRank - 1] && (
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Points to next rank</p>
                <p className="text-lg font-bold text-flux-teal">
                  {(operators[currentUserRank - 1].total_points - (operators[currentUserRank]?.total_points || 0)).toLocaleString()}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Full Leaderboard Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">All Operators</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-muted-foreground">Rank</th>
                  <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-muted-foreground">Operator</th>
                  <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-muted-foreground">Level</th>
                  <th className="text-right py-3 px-4 text-xs uppercase tracking-wider text-muted-foreground">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {operators?.map((op, index) => {
                  const isCurrentUser = op.id === user?.id
                  return (
                    <tr 
                      key={op.id} 
                      className={cn(
                        'transition-colors',
                        isCurrentUser ? 'bg-flux-blue/10' : 'hover:bg-secondary/50'
                      )}
                    >
                      <td className="py-3 px-4">
                        <span className={cn(
                          'font-bold',
                          index === 0 && 'text-flux-amber',
                          index === 1 && 'text-gray-400',
                          index === 2 && 'text-amber-700',
                          index > 2 && 'text-muted-foreground'
                        )}>
                          #{index + 1}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-flux-blue to-flux-teal flex items-center justify-center text-white text-sm font-bold">
                            {op.callsign?.charAt(0) || '?'}
                          </div>
                          <span className="font-medium text-foreground">
                            {op.callsign}
                            {isCurrentUser && <span className="text-flux-teal ml-2">(You)</span>}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{op.rank}</td>
                      <td className="py-3 px-4 text-right">
                        <span className="font-bold text-flux-teal">{op.total_points.toLocaleString()}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {(!operators || operators.length === 0) && (
            <p className="text-center py-8 text-muted-foreground">
              No operators have joined yet. Be the first!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
