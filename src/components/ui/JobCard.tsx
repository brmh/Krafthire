import * as React from "react"
import { PillBadge } from "./PillBadge"

interface JobCardProps {
  title: string
  companyType: string
  location: string
  salary: string
  type: string
  skills: string[]
  className?: string
  hideApply?: boolean
}

export function JobCard({ title, companyType, location, salary, type, skills, className = "", hideApply = false }: JobCardProps) {
  return (
    <div className={`bg-surface-2 border-[0.5px] border-border-subtle rounded-[12px] p-8 flex flex-col gap-5 transition-colors hover:border-accent-teal/30 group ${className}`}>
      <div className="flex justify-between items-start gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="font-sans font-medium text-[16px] text-text-primary group-hover:text-accent-teal transition-colors">
            {title}
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-text-muted">
            <span>{companyType}</span>
            <span className="w-1 h-1 rounded-full bg-border-subtle" />
            <span>{location}</span>
            <span className="w-1 h-1 rounded-full bg-border-subtle" />
            <span>{salary}</span>
          </div>
        </div>
        <PillBadge variant="neutral">{type}</PillBadge>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        {skills.map(skill => (
          <span key={skill} className="px-3 py-1 bg-surface-3 rounded-[6px] text-[12px] text-text-muted border border-border-subtle/50">
            {skill}
          </span>
        ))}
      </div>

      {!hideApply && (
        <div className="mt-2 pt-5 border-t border-border-subtle/50 flex items-center justify-between">
          <span className="text-text-muted text-[13px]">Posted recently</span>
          <span className="text-accent-teal font-medium text-[13px] flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
            Apply <span>&rarr;</span>
          </span>
        </div>
      )}
    </div>
  )
}
