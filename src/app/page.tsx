import * as React from "react"
import { Button } from "@/components/ui/Button"
import { PillBadge } from "@/components/ui/PillBadge"
import { StatsRow } from "@/components/ui/StatsRow"
import { FeatureCard } from "@/components/ui/FeatureCard"
import { StepIndicator } from "@/components/ui/StepIndicator"
import { TestimonialCard } from "@/components/ui/TestimonialCard"
import { JobCard } from "@/components/ui/JobCard"
import { CtaStrip } from "@/components/ui/CtaStrip"

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full pt-32 pb-20 px-6 flex flex-col items-center text-center max-w-[1200px] mx-auto">
        <PillBadge variant="teal" showPulse className="mb-8">
          Now placing talent across India & Gulf
        </PillBadge>
        
        <h1 className="font-serif text-[64px] leading-[1.1] tracking-tight mb-6 max-w-[900px] text-text-primary">
          Hire with <span className="text-accent-teal italic font-serif">craft.</span> Grow with heart.
        </h1>
        
        <p className="font-sans text-[17px] text-text-muted leading-relaxed max-w-[700px] mb-10">
          KraftHire connects companies and professionals through real relationships — not just algorithms. Built for India. Ready for the Gulf.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
          <Button href="/contact" variant="primary">
            Find talent &rarr;
          </Button>
          <Button href="/talent" variant="ghost">
            Find a job &nearr;
          </Button>
        </div>

        <StatsRow 
          stats={[
            { value: "500+", label: "Professionals placed" },
            { value: "40+", label: "Hiring partners" },
            { value: "8", label: "Industries served" },
            { value: "48h", label: "Avg first shortlist" }
          ]} 
        />
      </section>

      {/* LOGO BAR */}
      <section className="w-full border-y border-border-subtle py-8 bg-background">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <span className="eyebrow whitespace-nowrap">Trusted by teams across</span>
          <div className="flex items-center justify-between gap-8 md:gap-12 flex-wrap w-full">
            {["TECHCORP", "AXIOM GULF", "FINSERV IND", "MEDIQ", "NEXASALES", "INFRA360"].map(logo => (
              <span key={logo} className="font-serif text-[18px] text-text-subtle tracking-wider font-bold opacity-60 mix-blend-plus-lighter">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto">
        <div className="flex flex-col gap-4 mb-16 max-w-[600px]">
          <span className="eyebrow">What makes us different</span>
          <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
            Recruitment that feels human, not automated.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <FeatureCard 
            title="Human-first matching"
            description="Every placement involves a real recruiter understanding nuanced culture fits, not just keyword matching."
          />
          <FeatureCard 
            title="Cross-border expertise"
            description="Deep India and Gulf networks with comprehensive compliance and relocation knowledge."
          />
          <FeatureCard 
            title="Freelance & contract"
            description="Access to full-time, part-time, and project-based talent ready to deploy immediately."
          />
          <FeatureCard 
            title="Multi-industry depth"
            description="Specialized recruiters for tech, finance, healthcare, sales, and operations."
          />
          <FeatureCard 
            title="Speed without compromise"
            description="Get your first curated, pre-vetted shortlist within 48 hours of brief."
          />
          <FeatureCard 
            title="Long-term fit focus"
            description="Post-hire check-ins at 30, 60, and 90 days to ensure retention and alignment."
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="w-full py-24 px-6 bg-surface-1 border-y border-border-subtle">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col gap-4 mb-20 max-w-[600px]">
            <span className="eyebrow">From brief to hired in 4 steps.</span>
            <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
              Simple, transparent, fast.
            </h2>
          </div>

          <StepIndicator 
            steps={[
              { title: "Share your brief", description: "15-minute intake call to understand your exact needs." },
              { title: "We source & vet", description: "Curating talent pools from our private network." },
              { title: "You interview", description: "Meet 3–5 pre-qualified, interested candidates." },
              { title: "Hire with confidence", description: "Onboarding support + 90-day follow-up." }
            ]} 
          />
        </div>
      </section>

      {/* FOR COMPANIES — SPLIT */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">For companies</span>
            <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
              Stop guessing.<br />Start hiring right.
            </h2>
            <p className="text-[16px] text-text-muted leading-relaxed">
              We don't flood your inbox with CVs. We act as an extension of your team, sending only the candidates we would hire ourselves.
            </p>
            <ul className="flex flex-col gap-3 my-4">
              {['Dedicated account manager', 'Pre-screened shortlists', 'Salary benchmarking', 'Offer negotiation support'].map(item => (
                <li key={item} className="flex items-center gap-3 text-text-primary text-[14px]">
                  <span className="text-accent-teal">✓</span> {item}
                </li>
              ))}
            </ul>
            <div>
              <Button href="/contact" variant="primary">Talk to a recruiter &rarr;</Button>
            </div>
          </div>

          <div className="relative flex flex-col gap-4 p-8 bg-surface-1 rounded-[24px] border border-border-subtle overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background/0 to-background/80 z-10 pointer-events-none" />
            <JobCard 
              title="Senior Backend Engineer"
              companyType="FinTech" location="Bangalore" salary="₹28–35 LPA"
              type="Full-time" skills={["Node.js", "AWS", "System Design"]} hideApply
            />
            <JobCard 
              title="Head of Sales MENA"
              companyType="SaaS" location="Dubai" salary="AED 25–32k/mo"
              type="Full-time" skills={["B2B Enterprise", "Arabic", "Team Lead"]} hideApply className="scale-[0.98] opacity-80"
            />
            <JobCard 
              title="UX Designer"
              companyType="Agency" location="Remote" salary="₹12–18 LPA"
              type="Contract" skills={["Figma", "User Research", "Prototyping"]} hideApply className="scale-[0.95] opacity-50"
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="w-full py-24 px-6 bg-surface-1 border-y border-border-subtle">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col gap-4 mb-16 text-center items-center">
            <span className="eyebrow">Results that speak for themselves.</span>
            <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary max-w-[600px]">
              Trusted by teams and talent alike.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard 
              quote="KraftHire actually listened to what we needed instead of just searching for keywords. We filled a critical role in 2 weeks."
              name="Sarah Jenkins" role="VP Engineering, FinTech Co"
            />
            <TestimonialCard 
              quote="The best recruitment experience I've had in the Gulf. They understood the local market nuances perfectly."
              name="Ahmed Al-Farsi" role="HR Director, Axiom Gulf"
            />
            <TestimonialCard 
              quote="As a candidate, I felt supported throughout. They prepped me well and the role was exactly what they promised."
              name="Priya Patel" role="Senior Product Designer"
            />
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <CtaStrip 
        title="Ready to hire with craft?"
        description="Whether you're a company looking for talent or a professional seeking your next chapter — let's talk."
        primaryAction={{ label: "Partner with us \u2192", href: "/contact" }}
        secondaryAction={{ label: "Browse open roles \u2197", href: "/talent" }}
      />
    </div>
  );
}
