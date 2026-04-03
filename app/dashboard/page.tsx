import { createClient } from '@/lib/supabase/server'
import { DomainProficiencyChart } from '@/components/domain-proficiency-chart'
import { OperationLogs } from '@/components/operation-logs'
import { TopOperators } from '@/components/top-operators'
import { ActiveMission } from '@/components/active-mission'
import { StatsCards } from '@/components/stats-cards'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch user's solved challenges count
  const { count: solvedCount } = await supabase
    .from('solved_challenges')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user?.id)

  // Fetch user's submissions
  const { data: submissions } = await supabase
    .from('submissions')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })
    .limit(10)

  // Fetch categories for proficiency
  const { data: categories } = await supabase
    .from('categories')
    .select('*')

  // Fetch challenges by category for proficiency calculation
  const { data: challenges } = await supabase
    .from('challenges')
    .select('id, category_id, points')

  // Fetch user's solved challenges
  const { data: solvedChallenges } = await supabase
    .from('solved_challenges')
    .select('challenge_id')
    .eq('user_id', user?.id)

  // Fetch top operators for leaderboard
  const { data: topOperators } = await supabase
    .from('profiles')
    .select('id, callsign, avatar_url, total_points, rank')
    .order('total_points', { ascending: false })
    .limit(5)

  // Calculate domain proficiency
  const solvedIds = new Set(solvedChallenges?.map(s => s.challenge_id) || [])
  const proficiency = categories?.map(cat => {
    const catChallenges = challenges?.filter(c => c.category_id === cat.id) || []
    const solvedInCat = catChallenges.filter(c => solvedIds.has(c.id))
    const percentage = catChallenges.length > 0 
      ? Math.round((solvedInCat.length / catChallenges.length) * 100)
      : 0
    return {
      category: cat.name,
      slug: cat.slug,
      percentage,
      color: cat.color,
    }
  }) || []

  // Get current profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user?.id)
    .single()

  // Calculate days active (from account creation)
  const createdAt = profile?.created_at ? new Date(profile.created_at) : new Date()
  const daysActive = Math.floor((Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24)) || 1

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <span>ID: FLUX_ALPHA</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
            <span>Grid Frequency: 60Hz</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Operator Dashboard</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-muted-foreground">System Status:</span>
            <span className="inline-flex items-center gap-1.5 text-sm text-flux-success font-medium">
              <span className="w-2 h-2 rounded-full bg-flux-success animate-pulse" />
              OPERATIONAL
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Domain Proficiency */}
          <DomainProficiencyChart proficiency={proficiency} />

          {/* Stats */}
          <StatsCards 
            totalSolved={solvedCount || 0}
            totalSubmissions={submissions?.length || 0}
            daysActive={daysActive}
          />

          {/* Operation Logs */}
          <OperationLogs submissions={submissions || []} />
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Active Mission */}
          <ActiveMission />

          {/* Top Operators */}
          <TopOperators operators={topOperators || []} currentUserId={user?.id} />
        </div>
      </div>
    </div>
  )
}
