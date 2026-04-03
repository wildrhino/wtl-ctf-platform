export function LancerFluxLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <svg 
          width="32" 
          height="32" 
          viewBox="0 0 32 32" 
          fill="none" 
          className="text-flux-teal"
        >
          <path 
            d="M16 2L4 8v16l12 6 12-6V8L16 2z" 
            stroke="currentColor" 
            strokeWidth="2" 
            fill="none"
          />
          <path 
            d="M16 8l-6 3v10l6 3 6-3V11l-6-3z" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            fill="none"
          />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </svg>
      </div>
      <span className="text-xl font-bold tracking-tight">
        <span className="text-foreground">Lancer</span>
        <span className="text-flux-teal">Flux</span>
      </span>
    </div>
  )
}
