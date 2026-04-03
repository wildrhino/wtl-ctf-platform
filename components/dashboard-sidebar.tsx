'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LancerFluxLogo } from './lancer-flux-logo'
import type { Profile } from '@/lib/types'
import { 
  Globe, 
  Lock, 
  Search, 
  Terminal, 
  Cpu, 
  HelpCircle, 
  Settings,
  LayoutDashboard,
  Swords,
  Package
} from 'lucide-react'
import { cn } from '@/lib/utils'

const domains = [
  { name: 'Web Ops', icon: Globe, href: '/dashboard/arena?category=web-ops' },
  { name: 'Pwn', icon: Terminal, href: '/dashboard/arena?category=pwn' },
  { name: 'Cryptography', icon: Lock, href: '/dashboard/arena?category=cryptography' },
  { name: 'Forensics', icon: Search, href: '/dashboard/arena?category=forensics' },
  { name: 'Hardware', icon: Cpu, href: '/dashboard/arena?category=hardware' },
]

const mainNav = [
  { name: 'Arena', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'Workshop', icon: Swords, href: '/dashboard/arena' },
  { name: 'Armory', icon: Package, href: '/dashboard/armory' },
]

export function DashboardSidebar({ profile }: { profile: Profile | null }) {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-4 border-b border-sidebar-border">
        <LancerFluxLogo />
      </div>

      {/* Domains Section */}
      <div className="p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Domains
        </h3>
        <nav className="space-y-1">
          {domains.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                  'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
                )}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Main Nav */}
      <div className="p-4 border-t border-sidebar-border">
        <nav className="space-y-1">
          {mainNav.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                  isActive 
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                    : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
                )}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="mt-auto p-4 border-t border-sidebar-border space-y-1">
        <Link
          href="/dashboard/support"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
        >
          <HelpCircle className="w-4 h-4" />
          Support
        </Link>
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
      </div>
    </aside>
  )
}
