import { createClient } from '@/lib/supabase/server'
import { ChallengeGrid } from '@/components/challenge-grid'
import { CategoryFilter } from '@/components/category-filter'
import { GlobalLeaderboard } from '@/components/global-leaderboard'

export default async function ArenaPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; difficulty?: string }>
}) {
  const params = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  // Fetch challenges with category
  let challengesQuery = supabase
    .from('challenges')
    .select(`
      *,
      category:categories(*)
    `)
    .eq('is_active', true)

  if (params.category) {
    const { data: cat } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', params.category)
      .single()
    
    if (cat) {
      challengesQuery = challengesQuery.eq('category_id', cat.id)
    }
  }

  if (params.difficulty) {
    challengesQuery = challengesQuery.eq('difficulty', params.difficulty)
  }

  const { data: challenges } = await challengesQuery.order('points', { ascending: true })

  // Fetch user's solved challenges
  const { data: solvedChallenges } = await supabase
    .from('solved_challenges')
    .select('challenge_id')
    .eq('user_id', user?.id)

  const solvedIds = new Set(solvedChallenges?.map(s => s.challenge_id) || [])

  // Fetch user profile for points display
  const { data: profile } = await supabase
    .from('profiles')
    .select('total_points')
    .eq('id', user?.id)
    .single()

  // Fetch top operators for leaderboard
  const { data: topOperators } = await supabase
    .from('profiles')
    .select('id, callsign, avatar_url, total_points, rank')
    .order('total_points', { ascending: false })
    .limit(10)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <span>DOMAINS</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
            <span>Arena Operations / Offensive Sec</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Challenge Board</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-2xl font-bold text-flux-teal">{profile?.total_points?.toLocaleString() || 0}</p>
            <p className="text-xs text-muted-foreground">Total Points</p>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-secondary border border-border">
            <p className="text-sm font-mono text-foreground">#{topOperators?.findIndex(o => o.id === user?.id) !== -1 ? (topOperators?.findIndex(o => o.id === user?.id) || 0) + 1 : '--'}</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <CategoryFilter 
        categories={categories || []} 
        activeCategory={params.category}
        activeDifficulty={params.difficulty}
      />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Challenges Grid */}
        <div className="xl:col-span-3">
          <ChallengeGrid 
            challenges={challenges || []} 
            solvedIds={solvedIds}
          />
        </div>

        {/* Leaderboard Sidebar */}
        <div className="xl:col-span-1">
          <GlobalLeaderboard 
            operators={topOperators || []} 
            currentUserId={user?.id}
          />
        </div>
      </div>
    </div>
  )
}
