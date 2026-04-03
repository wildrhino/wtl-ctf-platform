import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Zap } from 'lucide-react'

export function ActiveMission() {
  return (
    <Card className="bg-gradient-to-br from-flux-blue/20 to-flux-teal/20 border-flux-blue/30">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 text-xs font-medium bg-flux-amber/20 text-flux-amber rounded">
            NEW ENTRY
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-foreground">Project Zero-Sum</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Detect the secondary firewall of the Azure Flux Workstation to extract encrypted assets.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1 text-flux-success">
            <Zap className="w-4 h-4" />
            Zer remaining
          </span>
        </div>

        <Button asChild className="w-full bg-flux-blue hover:bg-flux-blue/90 text-white">
          <Link href="/dashboard/arena">
            Resume Deployment
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
