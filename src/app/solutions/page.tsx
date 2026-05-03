import * as React from "react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Hiring Solutions",
  description: "From permanent placement and executive search to contract hiring. KraftHire offers flexible solutions for every team, stage, and region.",
}
import { Button } from "@/components/ui/Button"
import { CtaStrip } from "@/components/ui/CtaStrip"

export default function SolutionsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full pt-32 pb-20 px-6 max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <span className="eyebrow mb-6">Hiring solutions</span>
        
        <h1 className="font-serif text-[64px] leading-[1.1] tracking-tight mb-6 max-w-[900px] text-text-primary">
          Every team. Every stage. Every region.
        </h1>
        
        <p className="font-sans text-[17px] text-text-muted leading-relaxed max-w-[700px] mb-10">
          Whether you're a startup making your first hire or an enterprise expanding into the Gulf — KraftHire has a solution that fits.
        </p>
        
        <Button href="#solutions" variant="primary">
          Find your solution &rarr;
        </Button>
      </section>

      {/* SOLUTION CARDS — 2x2 GRID */}
      <section id="solutions" className="w-full py-24 px-6 border-y border-border-subtle bg-surface-1">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-surface-2 border border-border-subtle rounded-[16px] p-10 flex flex-col hover:border-accent-teal/50 transition-colors">
            <h3 className="font-serif text-[32px] text-text-primary mb-4">Permanent Placement</h3>
            <span className="text-[13px] text-text-muted mb-6">Best for: Companies hiring full-time employees</span>
            <ul className="flex flex-col gap-3 mb-8 flex-1">
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Includes:</b> Sourcing, vetting, shortlisting, offer negotiation</li>
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Markets:</b> India and Gulf</li>
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Turnaround:</b> 48h first shortlist</li>
            </ul>
            <Button variant="secondary" href="/contact" className="w-fit">Get started</Button>
          </div>

          <div className="bg-surface-2 border border-border-subtle rounded-[16px] p-10 flex flex-col hover:border-accent-teal/50 transition-colors">
            <h3 className="font-serif text-[32px] text-text-primary mb-4">Contract & Project</h3>
            <span className="text-[13px] text-text-muted mb-6">Best for: Teams needing flexible or time-bound talent</span>
            <ul className="flex flex-col gap-3 mb-8 flex-1">
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Includes:</b> Pre-vetted contract professionals, quick deployment</li>
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Markets:</b> India and Gulf</li>
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Lengths:</b> 1 month to 2 years</li>
            </ul>
            <Button variant="secondary" href="/contact" className="w-fit">Hire contractors</Button>
          </div>

          <div className="bg-surface-2 border border-border-subtle rounded-[16px] p-10 flex flex-col hover:border-accent-teal/50 transition-colors">
            <h3 className="font-serif text-[32px] text-text-primary mb-4">Executive Search</h3>
            <span className="text-[13px] text-text-muted mb-6">Best for: Senior and C-suite roles</span>
            <ul className="flex flex-col gap-3 mb-8 flex-1">
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Includes:</b> Retained engagement, confidential search, headhunting</li>
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Markets:</b> India and Gulf</li>
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Turnaround:</b> Bespoke timeline</li>
            </ul>
            <Button variant="secondary" href="/contact" className="w-fit">Contact executive team</Button>
          </div>

          <div className="bg-surface-2 border border-border-subtle rounded-[16px] p-10 flex flex-col hover:border-accent-teal/50 transition-colors">
            <h3 className="font-serif text-[32px] text-text-primary mb-4">Volume & Team Hiring</h3>
            <span className="text-[13px] text-text-muted mb-6">Best for: Companies scaling entire teams or departments</span>
            <ul className="flex flex-col gap-3 mb-8 flex-1">
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Includes:</b> Dedicated manager, bulk mandates, reporting</li>
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Markets:</b> India-first, Gulf expansion</li>
              <li className="flex gap-3 text-[14px] text-text-primary"><span className="text-accent-teal">✓</span> <b>Pricing:</b> Custom volumetric discounting</li>
            </ul>
            <Button variant="secondary" href="/contact" className="w-fit">Plan your scale</Button>
          </div>

        </div>
      </section>

      {/* BY INDUSTRY — HORIZONTAL SCROLL */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto overflow-hidden">
        <div className="flex flex-col gap-4 mb-12">
          <span className="eyebrow">By industry</span>
          <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
            Deep expertise, not just coverage.
          </h2>
        </div>

        <div className="flex overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar gap-6">
          {[
            { name: "Tech & Engineering", insight: "Finding devs is easy. Finding devs who understand product and system scale is our specialty.", roles: ["Senior Backend Engineer", "React Native Lead", "DevOps Architect"] },
            { name: "Sales & Marketing", insight: "We map the market to find revenue leaders with proven track records in your specific vertical.", roles: ["Head of Sales MENA", "Growth Marketing Manager", "Enterprise AE"] },
            { name: "Finance & Ops", insight: "Precision matters. We source detail-oriented professionals who keep your business running.", roles: ["VP of Finance", "Supply Chain Director", "Compliance Officer"] },
            { name: "Healthcare", insight: "Navigating complex certifications and localized experience requirements across borders.", roles: ["Medical Director", "Healthcare Admin", "Clinical Specialist"] },
          ].map((tab) => (
            <div key={tab.name} className="min-w-[350px] sm:min-w-[400px] flex-shrink-0 snap-start bg-surface-1 border border-border-subtle rounded-[12px] p-8">
              <h3 className="font-serif text-[24px] text-text-primary mb-4">{tab.name}</h3>
              <p className="text-[14px] text-text-muted italic mb-6 border-l-2 border-accent-teal pl-4">
                "{tab.insight}"
              </p>
              <div className="flex flex-col gap-3">
                <span className="text-[11px] uppercase tracking-wider text-text-muted font-medium mb-1">Example placements</span>
                {tab.roles.map(role => (
                  <div key={role} className="bg-surface-2 border border-border-subtle/50 rounded p-3 text-[14px] text-text-primary">
                    {role}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BY REGION */}
      <section className="w-full py-24 px-6 border-y border-border-subtle bg-surface-1">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border-subtle rounded-[16px] overflow-hidden">
          
          {/* Left panel (India) */}
          <div className="p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-border-subtle bg-surface-2 relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-[1px] border-text-subtle/20 rounded-full group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
            <h3 className="font-serif text-[36px] text-text-primary mb-6">India</h3>
            <p className="text-[15px] text-text-muted leading-relaxed mb-8">
              Access to one of the world's deepest talent pools. We navigate the complexities of local markets to find top-tier professionals.
            </p>
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-text-subtle font-medium mb-2 block">Key Hubs</span>
                <div className="flex flex-wrap gap-2">
                  {['Bangalore', 'Mumbai', 'Delhi NCR'].map(c => (
                    <span key={c} className="px-3 py-1 bg-surface-3 rounded-[6px] text-[13px] text-text-primary border border-border-subtle/50">{c}</span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-text-subtle font-medium mb-2 block">Active Industries</span>
                <span className="text-[14px] text-text-muted">Tech, Finance, Sales, Operations, Remote</span>
              </div>
            </div>
          </div>

          {/* Right panel (Gulf) */}
          <div className="p-12 lg:p-16 bg-surface-2 relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-[1px] border-text-subtle/20 rounded-full group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 border-[1px] border-text-subtle/20 rounded-full group-hover:scale-110 transition-transform duration-700 delay-75 pointer-events-none" />
            <h3 className="font-serif text-[36px] text-text-primary mb-6">Middle East & Gulf</h3>
            <p className="text-[15px] text-text-muted leading-relaxed mb-8">
              Deep understanding of cross-border compliance, relocation nuances, and localized experience requirements.
            </p>
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-text-subtle font-medium mb-2 block">Key Hubs</span>
                <div className="flex flex-wrap gap-2">
                  {['Dubai', 'Riyadh', 'Abu Dhabi'].map(c => (
                    <span key={c} className="px-3 py-1 bg-surface-3 rounded-[6px] text-[13px] text-text-primary border border-border-subtle/50">{c}</span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-text-subtle font-medium mb-2 block">Active Industries</span>
                <span className="text-[14px] text-text-muted">Construction, Healthcare, Enterprise Tech, Retail</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA STRIP */}
      <CtaStrip 
        title="Not sure which solution fits?"
        description="Tell us what you need and we'll recommend the right engagement model."
        primaryAction={{ label: "Talk to us \u2192", href: "/contact" }}
      />
    </div>
  );
}
