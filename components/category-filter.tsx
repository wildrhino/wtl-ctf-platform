'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import type { Category } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Globe, Lock, Search, Terminal, Cpu } from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Lock,
  Search,
  Terminal,
  Cpu,
}

const difficulties = [
  { value: 'easy', label: 'Easy', color: 'text-flux-success' },
  { value: 'medium', label: 'Medium', color: 'text-flux-amber' },
  { value: 'hard', label: 'Hard', color: 'text-flux-red' },
  { value: 'extreme', label: 'Extreme', color: 'text-flux-purple' },
]

export function CategoryFilter({ 
  categories,
  activeCategory,
  activeDifficulty,
}: { 
  categories: Category[]
  activeCategory?: string
  activeDifficulty?: string
}) {
  const searchParams = useSearchParams()

  function buildUrl(category?: string, difficulty?: string) {
    const params = new URLSearchParams()
    if (category) params.set('category', category)
    if (difficulty) params.set('difficulty', difficulty)
    return `/dashboard/arena${params.toString() ? `?${params.toString()}` : ''}`
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        <Link
          href={buildUrl(undefined, activeDifficulty)}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            !activeCategory 
              ? 'bg-flux-blue text-white' 
              : 'bg-secondary text-muted-foreground hover:text-foreground'
          )}
        >
          All Domains
        </Link>
        {categories.map((category) => {
          const Icon = iconMap[category.icon || 'Globe'] || Globe
          const isActive = activeCategory === category.slug
          return (
            <Link
              key={category.id}
              href={buildUrl(category.slug, activeDifficulty)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive 
                  ? 'bg-flux-blue text-white' 
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="w-4 h-4" />
              {category.name}
            </Link>
          )
        })}
      </div>

      {/* Difficulty */}
      <div className="flex flex-wrap gap-2">
        <Link
          href={buildUrl(activeCategory, undefined)}
          className={cn(
            'px-3 py-1.5 rounded text-xs font-medium transition-colors border',
            !activeDifficulty 
              ? 'border-flux-blue bg-flux-blue/10 text-flux-blue' 
              : 'border-border bg-secondary text-muted-foreground hover:text-foreground'
          )}
        >
          All Levels
        </Link>
        {difficulties.map((diff) => {
          const isActive = activeDifficulty === diff.value
          return (
            <Link
              key={diff.value}
              href={buildUrl(activeCategory, diff.value)}
              className={cn(
                'px-3 py-1.5 rounded text-xs font-medium transition-colors border',
                isActive 
                  ? `border-current bg-current/10 ${diff.color}` 
                  : 'border-border bg-secondary text-muted-foreground hover:text-foreground'
              )}
            >
              {diff.label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
