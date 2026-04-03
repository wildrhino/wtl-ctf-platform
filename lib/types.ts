export interface Profile {
  id: string
  callsign: string
  avatar_url: string | null
  bio: string | null
  total_points: number
  rank: string
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  color: string
  created_at: string
}

export interface Challenge {
  id: string
  category_id: string
  title: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme'
  points: number
  flag: string
  hints: string[]
  files: string[]
  url: string | null
  solve_count: number
  is_active: boolean
  created_at: string
  updated_at: string
  category?: Category
}

export interface Submission {
  id: string
  user_id: string
  challenge_id: string
  submitted_flag: string
  is_correct: boolean
  created_at: string
}

export interface SolvedChallenge {
  id: string
  user_id: string
  challenge_id: string
  points_earned: number
  solved_at: string
}

export interface HintUsed {
  id: string
  user_id: string
  challenge_id: string
  hint_index: number
  points_deducted: number
  used_at: string
}

export interface LeaderboardEntry {
  id: string
  callsign: string
  avatar_url: string | null
  total_points: number
  rank: string
  solved_count: number
  efficiency?: number
}

export interface DomainProficiency {
  category: string
  slug: string
  percentage: number
  color: string
}

export interface OperationLog {
  id: string
  type: 'success' | 'alert' | 'info'
  message: string
  details: string
  timestamp: string
}
