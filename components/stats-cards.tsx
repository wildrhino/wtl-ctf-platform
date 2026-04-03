import { Card, CardContent } from '@/components/ui/card'
import { Target, Send, Calendar } from 'lucide-react'

export function StatsCards({
  totalSolved,
  totalSubmissions,
  daysActive,
}: {
  totalSolved: number
  totalSubmissions: number
  daysActive: number
}) {
  const stats = [
    {
      label: 'Challenges Solved',
      value: totalSolved,
      icon: Target,
      color: 'text-flux-teal',
    },
    {
      label: 'Total Submissions',
      value: totalSubmissions.toLocaleString(),
      suffix: totalSubmissions > 1000 ? 'k' : '',
      icon: Send,
      color: 'text-flux-blue',
    },
    {
      label: 'Days Active',
      value: daysActive,
      suffix: 'd',
      icon: Calendar,
      color: 'text-flux-amber',
    },
  ]

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-secondary ${stat.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                    {stat.suffix && <span className="text-sm text-muted-foreground">{stat.suffix}</span>}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
