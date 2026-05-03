import * as React from "react"

export interface Step {
  title: string
  description: string
}

interface StepIndicatorProps {
  steps: Step[]
  className?: string
}

export function StepIndicator({ steps, className = "" }: StepIndicatorProps) {
  return (
    <div className={`w-full flex flex-col md:flex-row gap-8 md:gap-0 ${className}`}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <div key={i} className={`flex-1 relative flex flex-col gap-5 ${!isLast ? 'md:pr-12' : ''}`}>
            {/* Top Connector Line (Hidden on mobile, connects to next item) */}
            {!isLast && (
              <div className="hidden md:block absolute top-[20px] left-[40px] right-0 h-[1px] bg-border-subtle" />
            )}
            
            {/* Circle */}
            <div className="relative z-10 w-10 h-10 rounded-full bg-surface-2 border border-border-subtle flex items-center justify-center font-serif text-[18px] text-text-primary shrink-0">
              {i + 1}
            </div>
            
            {/* Content */}
            <div className="flex flex-col gap-2">
              <h4 className="font-sans font-medium text-[16px] text-text-primary">
                {step.title}
              </h4>
              <p className="font-sans text-[14px] text-text-muted leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
