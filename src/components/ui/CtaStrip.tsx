import * as React from "react"
import { Button } from "./Button"

interface CtaStripProps {
  title: string
  description?: string
  primaryAction: { label: string; href: string }
  secondaryAction?: { label: string; href: string }
  className?: string
}

export function CtaStrip({ title, description, primaryAction, secondaryAction, className = "" }: CtaStripProps) {
  return (
    <div className={`w-full py-24 flex flex-col items-center justify-center text-center px-6 ${className}`}>
      <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary tracking-tight max-w-[800px] mb-6">
        {title}
      </h2>
      {description && (
        <p className="font-sans text-[16px] text-text-muted leading-relaxed max-w-[600px] mb-10">
          {description}
        </p>
      )}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Button href={primaryAction.href} variant="primary">
          {primaryAction.label}
        </Button>
        {secondaryAction && (
          <Button href={secondaryAction.href} variant="ghost">
            {secondaryAction.label}
          </Button>
        )}
      </div>
    </div>
  )
}
