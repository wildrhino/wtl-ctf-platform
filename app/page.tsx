import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/login-form'
import { LancerFluxLogo } from '@/components/lancer-flux-logo'

export default async function LoginPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-flux-navy dot-pattern">
        <div className="absolute inset-0 bg-gradient-to-br from-flux-blue/10 via-transparent to-flux-teal/10" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div>
            <LancerFluxLogo />
            <div className="mt-2 inline-block px-2 py-0.5 text-xs font-mono bg-flux-teal/20 text-flux-teal rounded">
              v2.4.1 STABLE
            </div>
          </div>
          
          <div className="max-w-md">
            <h1 className="text-5xl font-bold leading-tight">
              <span className="text-foreground">Access the</span>
              <br />
              <span className="text-flux-teal">Precision</span>
              <br />
              <span className="text-flux-teal">Network.</span>
            </h1>
            <p className="mt-6 text-muted-foreground text-lg">
              Select your operator profile and authenticate to deploy exploits across the global grid.
            </p>
          </div>

          {/* Operator Profiles Preview */}
          <div className="space-y-3">
            <OperatorPreview 
              callsign="Ghost_Protocol" 
              level={5}
              status="ACTIVE"
            />
            <OperatorPreview 
              callsign="Cipher_Jason" 
              level={3}
              status="INACTIVE"
            />
            <div className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-flux-blue/30 bg-flux-navy-light/50 cursor-pointer hover:border-flux-blue/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-flux-blue/20 flex items-center justify-center">
                <span className="text-flux-blue text-lg">+</span>
              </div>
              <div>
                <p className="text-sm font-medium text-flux-blue">New Operator?</p>
                <p className="text-xs text-muted-foreground">Initialize deployment credentials.</p>
              </div>
            </div>
          </div>

          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Engagement</a>
            <a href="#" className="hover:text-foreground transition-colors">System Status</a>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-card">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <LancerFluxLogo />
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  )
}

function OperatorPreview({ 
  callsign, 
  level, 
  status 
}: { 
  callsign: string
  level: number
  status: 'ACTIVE' | 'INACTIVE'
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-flux-navy-light/50">
      <div className="relative">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-flux-blue to-flux-teal flex items-center justify-center text-white font-bold">
          {callsign.charAt(0)}
        </div>
        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-flux-navy-light ${
          status === 'ACTIVE' ? 'bg-flux-success' : 'bg-muted-foreground'
        }`} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-foreground">{callsign}</p>
        <p className="text-xs text-muted-foreground">LEVEL {level} ADMIN</p>
      </div>
    </div>
  )
}
