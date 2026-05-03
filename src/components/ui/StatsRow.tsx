import * as React from "react"

export interface Stat {
  value: string
  label: string
}

interface StatsRowProps {
  stats: Stat[]
  className?: string
}

export function StatsRow({ stats, className = "" }: StatsRowProps) {
  return (
    <div className={`w-full border-t border-border-subtle pt-12 mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 ${className}`}>
      {stats.map((stat, i) => (
        <div key={i} className="flex flex-col gap-2">
          <span className="font-serif text-[36px] text-text-primary leading-none">
            {stat.value}
          </span>
          <span className="font-sans text-[13px] text-text-muted">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  )
}
