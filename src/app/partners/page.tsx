import * as React from "react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Partners & Employers",
  description: "Scale your team with KraftHire. Discover our permanent, contract, and executive search hiring packages tailored for India and the Gulf.",
}
import { Button } from "@/components/ui/Button"
import { StepIndicator } from "@/components/ui/StepIndicator"
import { TestimonialCard } from "@/components/ui/TestimonialCard"
import { CtaStrip } from "@/components/ui/CtaStrip"
import { StatsRow } from "@/components/ui/StatsRow"

export default function PartnersPage() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full pt-32 pb-20 px-6 max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <span className="eyebrow mb-6">For hiring companies</span>
        
        <h1 className="font-serif text-[64px] leading-[1.1] tracking-tight mb-6 max-w-[900px] text-text-primary">
          Great teams are built on great hires.
        </h1>
        
        <p className="font-sans text-[17px] text-text-muted leading-relaxed max-w-[700px] mb-10">
          Partner with KraftHire and get pre-vetted, culture-fit candidates — not a pile of unfiltered CVs.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
          <Button href="/contact" variant="primary">
            Start a hiring mandate &rarr;
          </Button>
          <Button href="/contact" variant="ghost">
            Talk to a recruiter &nearr;
          </Button>
        </div>

        <StatsRow 
          stats={[
            { value: "48h", label: "First shortlist" },
            { value: "90%", label: "Offer acceptance rate" },
            { value: "40+", label: "Active partners" },
            { value: "85%", label: "1-year retention" }
          ]} 
        />
      </section>

      {/* HOW PARTNERSHIP WORKS */}
      <section className="w-full py-24 px-6 bg-surface-1 border-y border-border-subtle">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col gap-4 mb-20 max-w-[600px]">
            <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
              How we work with you.
            </h2>
          </div>

          <StepIndicator 
            steps={[
              { title: "Discovery call", description: "We learn your company, culture, and exact requirements." },
              { title: "Talent search", description: "We source from our curated India & Gulf network." },
              { title: "Shortlist delivery", description: "3 to 5 fully briefed, pre-vetted candidates." },
              { title: "Hire & retain", description: "Onboarding support and 90-day check-ins." }
            ]} 
          />
        </div>
      </section>

      {/* HIRING PACKAGES */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto">
        <div className="flex flex-col gap-4 mb-16 text-center items-center">
          <span className="eyebrow">Engagement models</span>
          <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
            Flexible hiring, your way.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-2 border border-border-subtle rounded-[12px] p-8 flex flex-col">
            <h3 className="font-sans font-medium text-[20px] text-text-primary mb-2">Contingency Hire</h3>
            <span className="text-[13px] text-accent-blue bg-accent-blue/10 px-3 py-1 rounded-full w-fit mb-6">Best for: Individual roles</span>
            <ul className="flex flex-col gap-3 mb-10 flex-1">
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-text-subtle">✓</span> Pay only on successful placement</li>
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-text-subtle">✓</span> Access to active candidate pool</li>
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-text-subtle">✓</span> Standard 90-day replacement</li>
            </ul>
            <Button variant="secondary" className="w-full" href="/contact">Select Plan</Button>
          </div>

          <div className="bg-surface-2 border-2 border-accent-teal rounded-[12px] p-8 flex flex-col relative shadow-[0_0_40px_-10px_rgba(29,158,117,0.15)]">
            <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-accent-teal text-white text-[11px] font-medium tracking-wider uppercase px-3 py-1 rounded-full">Recommended</div>
            <h3 className="font-sans font-medium text-[20px] text-text-primary mb-2">Retained Search</h3>
            <span className="text-[13px] text-accent-teal bg-accent-teal/10 px-3 py-1 rounded-full w-fit mb-6">Best for: Senior/Critical roles</span>
            <ul className="flex flex-col gap-3 mb-10 flex-1">
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-accent-teal">✓</span> Dedicated recruiter</li>
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-accent-teal">✓</span> Priority passive sourcing & headhunting</li>
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-accent-teal">✓</span> SLA-backed shortlist delivery</li>
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-accent-teal">✓</span> Comprehensive market mapping</li>
            </ul>
            <Button variant="primary" className="w-full" href="/contact">Talk to Sales</Button>
          </div>

          <div className="bg-surface-2 border border-border-subtle rounded-[12px] p-8 flex flex-col">
            <h3 className="font-sans font-medium text-[20px] text-text-primary mb-2">Volume Hiring</h3>
            <span className="text-[13px] text-text-primary bg-surface-3 border border-border-subtle px-3 py-1 rounded-full w-fit mb-6">Best for: Scaling teams</span>
            <ul className="flex flex-col gap-3 mb-10 flex-1">
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-text-subtle">✓</span> Bulk mandates</li>
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-text-subtle">✓</span> Dedicated account manager</li>
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-text-subtle">✓</span> Structured reporting</li>
              <li className="flex items-start gap-2 text-[14px] text-text-muted"><span className="text-text-subtle">✓</span> Discounted placement rates</li>
            </ul>
            <Button variant="secondary" className="w-full" href="/contact">Get a Quote</Button>
          </div>
        </div>
      </section>

      {/* INDUSTRIES WE HIRE FOR — GRID */}
      <section className="w-full py-24 px-6 border-y border-border-subtle bg-surface-1">
        <div className="max-w-[1200px] mx-auto text-center">
          <span className="eyebrow block mb-12">Industries we hire for</span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Tech & Engineering", "Sales & Marketing", "Finance & Ops", "Healthcare",
              "HR & Admin", "Logistics & Supply Chain", "Creative & Design", "Customer Success"
            ].map((industry) => (
              <div key={industry} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-surface-2 border border-border-subtle flex items-center justify-center text-text-subtle">
                  ❖
                </div>
                <span className="text-[15px] font-medium text-text-primary">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANDATE EXAMPLES */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto">
        <div className="flex flex-col gap-4 mb-16">
          <span className="eyebrow">Recent placements</span>
          <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
            What we've placed.
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {[
            { role: "Senior Backend Engineer", company: "FinTech startup", loc: "Bangalore", time: "Placed in 18 days", outcome: "Still with the team 14 months on" },
            { role: "Head of Sales MENA", company: "SaaS company", loc: "Dubai", time: "Placed in 22 days", outcome: "Exceeded Q1 targets by 40%" },
            { role: "Finance Manager", company: "Logistics firm", loc: "Mumbai", time: "Placed in 14 days", outcome: "Promoted within 6 months" },
          ].map((mandate, i) => (
            <div key={i} className="bg-surface-2 border-[0.5px] border-border-subtle rounded-[12px] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-accent-teal/30 transition-colors">
              <div className="flex flex-col gap-2">
                <h3 className="font-sans font-medium text-[18px] text-text-primary">{mandate.role}</h3>
                <div className="flex items-center gap-3 text-[14px] text-text-muted">
                  <span>{mandate.company}</span>
                  <span className="w-1 h-1 rounded-full bg-border-subtle" />
                  <span>{mandate.loc}</span>
                </div>
              </div>
              <div className="flex flex-col md:items-end gap-1">
                <span className="text-[13px] font-medium text-text-primary">{mandate.time}</span>
                <span className="text-[13px] text-accent-teal italic font-serif">"{mandate.outcome}"</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS — COMPANIES */}
      <section className="w-full py-24 px-6 bg-surface-1 border-y border-border-subtle">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard 
              quote="The retained search model with KraftHire is exactly what we needed. They found us a CTO when we thought the market was completely dry."
              name="David Chen" role="CEO, Series B SaaS"
            />
            <TestimonialCard 
              quote="They don't just send resumes. They send a complete analysis of why the candidate fits our specific culture. Huge time saver."
              name="Amira Hassan" role="Head of Talent, Retail Group Dubai"
            />
            <TestimonialCard 
              quote="We needed to scale our engineering team fast. KraftHire's volume hiring package helped us hire 12 devs in under two months."
              name="Vikram Singh" role="VP Engineering, Bangalore"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full py-24 px-6 max-w-[800px] mx-auto">
        <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary mb-12 text-center">
          Common questions.
        </h2>
        
        <div className="flex flex-col gap-4">
          {[
            { q: "What industries do you cover?", a: "We cover Tech & Engineering, Sales & Marketing, Finance & Ops, Healthcare, HR & Admin, Logistics, Creative & Design, and Customer Success." },
            { q: "How quickly can you deliver a shortlist?", a: "For most roles, we deliver the first curated shortlist within 48 hours of our discovery call." },
            { q: "Do you place talent in the Gulf?", a: "Yes, we specialize in cross-border hiring, placing talent from India into the Gulf (UAE, KSA, Qatar, etc.) as well as sourcing local talent." },
            { q: "How is KraftHire different from a job board?", a: "We are a full-service agency. We headhunt, pre-vet, brief, and support candidates through the entire process, acting as an extension of your team." },
            { q: "What does a retained search include?", a: "A dedicated recruiter, priority headhunting, exhaustive market mapping, and a guaranteed SLA for shortlist delivery." },
            { q: "What happens if a placed candidate leaves early?", a: "We offer a standard 90-day replacement guarantee. If a candidate leaves within 90 days, we will source a replacement at no additional cost." }
          ].map((faq, i) => (
            <details key={i} className="group bg-surface-2 border border-border-subtle rounded-[12px] overflow-hidden">
              <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-6 text-[16px] text-text-primary select-none group-open:text-accent-teal transition-colors">
                <span>{faq.q}</span>
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="p-6 pt-0 text-text-muted text-[14px] leading-relaxed border-t border-border-subtle/30 mt-2">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <CtaStrip 
        title="Let's build your team together."
        description="Share your first mandate and get a shortlist in 48 hours."
        primaryAction={{ label: "Start a mandate \u2192", href: "/contact" }}
      />
    </div>
  );
}
