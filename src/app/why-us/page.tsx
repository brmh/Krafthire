import * as React from "react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Why Us",
  description: "Learn why companies and candidates choose KraftHire. We prioritize relationships over transactions and craft over volume.",
}
import { TestimonialCard } from "@/components/ui/TestimonialCard"
import { CtaStrip } from "@/components/ui/CtaStrip"

export default function WhyUsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full pt-32 pb-20 px-6 max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <span className="eyebrow mb-6">Why KraftHire</span>
        
        <h1 className="font-serif text-[64px] leading-[1.1] tracking-tight mb-6 max-w-[900px] text-text-primary">
          We hire like it matters.<br />Because it does.
        </h1>
        
        <p className="font-sans text-[17px] text-text-muted leading-relaxed max-w-[700px]">
          Recruitment is one of the most human things a company does. We built KraftHire around that belief — relationships before metrics, fit before speed.
        </p>
      </section>

      {/* PHILOSOPHY — LARGE EDITORIAL SECTION */}
      <section className="w-full py-24 px-6 border-y border-border-subtle bg-background">
        <div className="max-w-[1000px] mx-auto flex flex-col gap-20">
          <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary border-b border-border-subtle pb-8">
            Our belief.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h3 className="font-serif text-[32px] text-text-primary">People first.</h3>
            </div>
            <div className="md:col-span-8">
              <p className="font-sans text-[20px] text-text-muted leading-relaxed">
                We don't see CVs. We see careers, aspirations, and potential. Every call we make is with a person, not a profile. We take the time to understand the human behind the experience.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h3 className="font-serif text-[32px] text-text-primary">Craft over volume.</h3>
            </div>
            <div className="md:col-span-8">
              <p className="font-sans text-[20px] text-text-muted leading-relaxed">
                We'd rather send you 3 right candidates than 30 maybes. Quality of placement is our only metric. We don't play the numbers game; we play the precision game.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h3 className="font-serif text-[32px] text-text-primary">Relationships over transactions.</h3>
            </div>
            <div className="md:col-span-8">
              <p className="font-sans text-[20px] text-text-muted leading-relaxed">
                Our best clients have been with us for years. Our best candidates refer their friends. That's the only growth we care about. A successful placement is the beginning, not the end.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATORS — COMPARISON TABLE */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto">
        <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary mb-12 text-center">
          KraftHire vs the alternatives.
        </h2>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr>
                <th className="text-left font-sans font-medium text-[13px] text-text-subtle uppercase tracking-wider p-6 border-b-[0.5px] border-border-subtle w-1/4">Feature</th>
                <th className="text-left font-serif text-[24px] text-accent-teal p-6 border-b-[0.5px] border-border-subtle bg-accent-teal-dim w-1/4 rounded-t-[12px]">KraftHire</th>
                <th className="text-left font-sans font-medium text-[16px] text-text-primary p-6 border-b-[0.5px] border-border-subtle w-1/4">Job Boards</th>
                <th className="text-left font-sans font-medium text-[16px] text-text-primary p-6 border-b-[0.5px] border-border-subtle w-1/4">Generic Agencies</th>
              </tr>
            </thead>
            <tbody>
              {[
                { f: "Human recruiter on every role", k: "✓", j: "✗", g: "Sometimes" },
                { f: "Pre-vetted, briefed candidates", k: "✓", j: "✗", g: "Rarely" },
                { f: "48h first shortlist", k: "✓", j: "✗", g: "✗" },
                { f: "India + Gulf coverage", k: "✓", j: "Partial", g: "Rarely" },
                { f: "Post-hire 90-day check-in", k: "✓", j: "✗", g: "✗" },
                { f: "Freelance & contract placement", k: "✓", j: "Partial", g: "Sometimes" },
                { f: "Dedicated account manager", k: "✓", j: "✗", g: "Sometimes" }
              ].map((row, i) => {
                const isLast = i === 6;
                return (
                  <tr key={row.f}>
                    <td className={`p-6 text-[15px] text-text-primary border-b-[0.5px] border-border-subtle`}>{row.f}</td>
                    <td className={`p-6 text-[16px] font-medium text-accent-teal bg-accent-teal-dim border-b-[0.5px] border-border-subtle ${isLast ? 'rounded-b-[12px]' : ''}`}>{row.k}</td>
                    <td className={`p-6 text-[15px] text-text-muted border-b-[0.5px] border-border-subtle`}>{row.j}</td>
                    <td className={`p-6 text-[15px] text-text-muted border-b-[0.5px] border-border-subtle`}>{row.g}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* MEET THE APPROACH — 3 PILLARS */}
      <section className="w-full py-24 px-6 bg-surface-1 border-y border-border-subtle">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col gap-4 mb-16 items-center text-center">
            <span className="eyebrow">How we think</span>
            <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
              Our 3 pillars of placement.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-2 border border-border-subtle p-10 rounded-[16px] flex flex-col gap-6">
              <span className="font-serif text-[48px] text-border-subtle leading-none">01</span>
              <h3 className="font-serif text-[28px] text-text-primary">Listen first.</h3>
              <p className="text-[15px] text-text-muted leading-relaxed">
                We spend more time on discovery than most agencies spend on the entire mandate. Understanding the subtle nuances of your culture is the only way we can find a true fit.
              </p>
            </div>
            <div className="bg-surface-2 border border-border-subtle p-10 rounded-[16px] flex flex-col gap-6">
              <span className="font-serif text-[48px] text-border-subtle leading-none">02</span>
              <h3 className="font-serif text-[28px] text-text-primary">Know your market.</h3>
              <p className="text-[15px] text-text-muted leading-relaxed">
                We live in India and Gulf hiring. We know who's available, what they actually want, and what fair, competitive compensation looks like right now.
              </p>
            </div>
            <div className="bg-surface-2 border border-border-subtle p-10 rounded-[16px] flex flex-col gap-6">
              <span className="font-serif text-[48px] text-border-subtle leading-none">03</span>
              <h3 className="font-serif text-[28px] text-text-primary">Stay accountable.</h3>
              <p className="text-[15px] text-text-muted leading-relaxed">
                We follow up at 30, 60, and 90 days post-hire. Our success equals your retention. If the fit isn't right, we fix it. We don't just disappear after the offer is signed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERS SECTION */}
      <section className="w-full py-32 px-6 bg-background max-w-[1200px] mx-auto text-center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <span className="font-serif text-[56px] text-text-primary leading-none">500+</span>
            <span className="font-sans text-[14px] text-text-muted uppercase tracking-widest font-medium">Professionals placed</span>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-serif text-[56px] text-text-primary leading-none">85%</span>
            <span className="font-sans text-[14px] text-text-muted uppercase tracking-widest font-medium">1-year retention rate</span>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-serif text-[56px] text-text-primary leading-none">48h</span>
            <span className="font-sans text-[14px] text-text-muted uppercase tracking-widest font-medium">Avg first shortlist delivery</span>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-serif text-[56px] text-text-primary leading-none">92%</span>
            <span className="font-sans text-[14px] text-text-muted uppercase tracking-widest font-medium">Client re-engagement rate</span>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="w-full py-24 px-6 bg-surface-1 border-y border-border-subtle">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <TestimonialCard 
            quote="I've worked with dozens of agencies. KraftHire is the only one that feels like a true partner rather than a vendor."
            name="Elena Rodriguez" role="Director of People Ops"
          />
          <TestimonialCard 
            quote="The recruiter I worked with gave me incredibly candid feedback that helped me land the role. They actually care."
            name="Samir Khan" role="Lead Developer"
          />
          <TestimonialCard 
            quote="They understand the cultural differences between hiring in India versus the Gulf, which was critical for our expansion."
            name="Michael Chang" role="COO, Expanding Enterprise"
          />
        </div>
      </section>

      {/* CTA STRIP */}
      <CtaStrip 
        title="Let's do this right."
        description="One conversation. Zero obligation. Real insight into how we can help."
        primaryAction={{ label: "Partner with us \u2192", href: "/contact" }}
        secondaryAction={{ label: "Share your profile \u2197", href: "/contact" }}
      />
    </div>
  );
}
