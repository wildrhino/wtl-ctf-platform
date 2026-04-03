'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { DomainProficiency } from '@/lib/types'

export function DomainProficiencyChart({ 
  proficiency 
}: { 
  proficiency: DomainProficiency[] 
}) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Domain Proficiency</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {proficiency.map((domain) => (
          <div key={domain.slug} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground font-medium">{domain.category}</span>
              <span className="text-muted-foreground">{domain.percentage}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500 progress-animated"
                style={{ 
                  width: `${domain.percentage}%`,
                  backgroundColor: domain.color,
                }}
              />
            </div>
          </div>
        ))}
        
        {proficiency.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            Complete challenges to build your proficiency profile.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
