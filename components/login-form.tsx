'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Lock, User, Fingerprint, HardDrive, AlertCircle } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const router = useRouter()

  async function handleSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setIsLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  async function handleSignUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccessMessage(null)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const callsign = formData.get('callsign') as string

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: {
          callsign,
        },
      },
    })

    if (error) {
      setError(error.message)
      setIsLoading(false)
      return
    }

    setSuccessMessage('Check your email for a confirmation link to complete your registration.')
    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Secure Entry</h2>
        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
          <Lock className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
      
      <p className="text-sm text-muted-foreground">
        Enter your encrypted credentials to proceed.
      </p>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-flux-success/10 border border-flux-success/20 text-flux-success text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-secondary">
          <TabsTrigger value="login" className="data-[state=active]:bg-flux-blue data-[state=active]:text-white">
            Authenticate
          </TabsTrigger>
          <TabsTrigger value="register" className="data-[state=active]:bg-flux-blue data-[state=active]:text-white">
            Register
          </TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="space-y-4 mt-6">
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login-email" className="text-xs uppercase tracking-wider text-muted-foreground">
                Operator ID
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="GHOST_PROTOCOL_7"
                  className="pl-10 bg-secondary border-border font-mono"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="login-password" className="text-xs uppercase tracking-wider text-muted-foreground">
                Passcode
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="login-password"
                  name="password"
                  type="password"
                  placeholder="••••••••••"
                  className="pl-10 bg-secondary border-border"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="keep-alive" />
                <Label htmlFor="keep-alive" className="text-xs text-muted-foreground cursor-pointer">
                  Keep Terminal Active
                </Label>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                Forge001
              </span>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-flux-blue hover:bg-flux-blue/90 text-white"
              disabled={isLoading}
            >
              {isLoading ? (
                <Spinner className="mr-2" />
              ) : null}
              Authenticate
              <span className="ml-2">→</span>
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Multi-Factor</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="border-border bg-secondary hover:bg-secondary/80" disabled>
              <Fingerprint className="w-4 h-4 mr-2" />
              Biometrics
            </Button>
            <Button variant="outline" className="border-border bg-secondary hover:bg-secondary/80" disabled>
              <HardDrive className="w-4 h-4 mr-2" />
              Hardware Key
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="register" className="space-y-4 mt-6">
          <form onSubmit={handleSignUp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="register-callsign" className="text-xs uppercase tracking-wider text-muted-foreground">
                Callsign
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="register-callsign"
                  name="callsign"
                  type="text"
                  placeholder="Choose your operator callsign"
                  className="pl-10 bg-secondary border-border font-mono"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-email" className="text-xs uppercase tracking-wider text-muted-foreground">
                Secure Email
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="register-email"
                  name="email"
                  type="email"
                  placeholder="operator@secure.net"
                  className="pl-10 bg-secondary border-border font-mono"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-password" className="text-xs uppercase tracking-wider text-muted-foreground">
                Encryption Key
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="register-password"
                  name="password"
                  type="password"
                  placeholder="Min 8 characters"
                  className="pl-10 bg-secondary border-border"
                  minLength={8}
                  required
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-flux-teal hover:bg-flux-teal/90 text-white"
              disabled={isLoading}
            >
              {isLoading ? (
                <Spinner className="mr-2" />
              ) : null}
              Initialize Operator
              <span className="ml-2">→</span>
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  )
}
