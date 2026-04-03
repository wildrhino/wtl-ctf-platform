'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Submission } from '@/lib/types'
import { CheckCircle2, XCircle, Clock } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export function OperationLogs({ 
  submissions 
}: { 
  submissions: Submission[] 
}) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Operation Logs</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {submissions.length > 0 ? (
          submissions.slice(0, 5).map((submission) => (
            <div 
              key={submission.id} 
              className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50"
            >
              <div className={`mt-0.5 ${submission.is_correct ? 'text-flux-success' : 'text-flux-red'}`}>
                {submission.is_correct ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <XCircle className="w-4 h-4" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {submission.is_correct ? 'Flag Captured' : 'Failed Login Attempt Detected'}
                </p>
                <p className="text-xs text-muted-foreground truncate font-mono">
                  {submission.is_correct 
                    ? 'Challenge completed successfully' 
                    : `Invalid flag: ${submission.submitted_flag.slice(0, 20)}...`
                  }
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                <Clock className="w-3 h-3" />
                {formatDistanceToNow(new Date(submission.created_at), { addSuffix: true })}
              </div>
              {!submission.is_correct && (
                <span className="px-2 py-0.5 text-xs font-medium bg-flux-red/20 text-flux-red rounded">
                  ALERT
                </span>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">No operations logged yet.</p>
            <p className="text-xs text-muted-foreground mt-1">
              Start solving challenges to see your activity here.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
