import * as React from "react"

interface TestimonialCardProps {
  quote: string
  name: string
  role: string
  className?: string
}

export function TestimonialCard({ quote, name, role, className = "" }: TestimonialCardProps) {
  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2)
  
  return (
    <div className={`bg-surface-2 border-[0.5px] border-border-subtle rounded-[12px] p-8 flex flex-col gap-8 justify-between ${className}`}>
      <blockquote className="font-serif italic text-[18px] text-text-primary leading-relaxed">
        "{quote}"
      </blockquote>
      
      <div className="flex items-center gap-4 border-t border-border-subtle/50 pt-6 mt-auto">
        <div className="w-10 h-10 rounded-full bg-accent-teal-dim text-accent-teal flex items-center justify-center font-sans font-medium text-[13px]">
          {initials}
        </div>
        <div className="flex flex-col">
          <span className="font-sans font-medium text-[14px] text-text-primary">{name}</span>
          <span className="font-sans text-[13px] text-text-muted">{role}</span>
        </div>
      </div>
    </div>
  )
}
