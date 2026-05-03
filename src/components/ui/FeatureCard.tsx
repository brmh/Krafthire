import * as React from "react"

interface FeatureCardProps {
  icon?: React.ReactNode
  title: string
  description: string
  className?: string
}

export function FeatureCard({ icon, title, description, className = "" }: FeatureCardProps) {
  return (
    <div className={`bg-surface-2 border-[0.5px] border-border-subtle rounded-[12px] p-8 flex flex-col gap-4 ${className}`}>
      {icon && (
        <div className="text-accent-teal w-8 h-8 mb-2">
          {icon}
        </div>
      )}
      <h3 className="font-sans font-medium text-[16px] text-text-primary">
        {title}
      </h3>
      <p className="text-text-muted text-[14px] leading-relaxed">
        {description}
      </p>
    </div>
  )
}
