import * as React from "react"

interface PillBadgeProps {
  children: React.ReactNode
  variant?: 'teal' | 'blue' | 'neutral'
  showPulse?: boolean
  className?: string
}

const variants = {
  teal: "bg-accent-teal-dim text-accent-teal border border-accent-teal/20",
  blue: "bg-accent-blue-dim text-accent-blue border border-accent-blue/20",
  neutral: "bg-surface-3 text-text-muted border border-border-subtle"
}

export function PillBadge({ children, variant = 'teal', showPulse = false, className = "" }: PillBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-[20px] text-[11px] font-sans font-medium tracking-wide uppercase ${variants[variant]} ${className}`}>
      {showPulse && (
        <span className="relative flex h-[6px] w-[6px]">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75"></span>
          <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-accent-teal"></span>
        </span>
      )}
      {children}
    </span>
  )
}
