import * as React from "react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Talent & Skills",
  description: "Join the KraftHire network. We place top professionals in tech, finance, sales, and more across India and the Gulf.",
}
import { Button } from "@/components/ui/Button"
import { JobCard } from "@/components/ui/JobCard"
import { StepIndicator } from "@/components/ui/StepIndicator"
import { TestimonialCard } from "@/components/ui/TestimonialCard"
import { CtaStrip } from "@/components/ui/CtaStrip"
import { StatsRow } from "@/components/ui/StatsRow"

export default function TalentPage() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full pt-32 pb-20 px-6 max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <span className="eyebrow mb-6">For job seekers & freelancers</span>
        
        <h1 className="font-serif text-[64px] leading-[1.1] tracking-tight mb-6 max-w-[900px] text-text-primary">
          Your skills deserve the right stage.
        </h1>
        
        <p className="font-sans text-[17px] text-text-muted leading-relaxed max-w-[700px] mb-10">
          Whether you're looking for a full-time role, a contract gig, or your next big leap — KraftHire matches you with opportunities that actually fit.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
          <Button href="/contact" variant="primary">
            Upload your profile &rarr;
          </Button>
          <Button href="#open-roles" variant="ghost">
            Browse open roles &nearr;
          </Button>
        </div>

        <StatsRow 
          stats={[
            { value: "500+", label: "Professionals placed" },
            { value: "8", label: "Core Industries" },
            { value: "India & Gulf", label: "Active Regions" }
          ]}
          className="max-w-[800px]"
        />
      </section>

      {/* INDUSTRY TAGS SECTION */}
      <section className="w-full py-24 px-6 border-y border-border-subtle bg-surface-1">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
          <span className="eyebrow mb-10">Industries we hire across</span>
          <div className="flex flex-wrap justify-center gap-4 max-w-[800px]">
            {["Tech & Engineering", "Sales & Marketing", "Finance & Ops", "Healthcare", "HR & Admin", "Logistics", "Creative & Design", "Customer Success"].map(industry => (
              <span key={industry} className="bg-surface-2 border-[0.5px] border-border-subtle text-text-primary px-6 py-3 rounded-full text-[14px] font-sans hover:border-accent-teal/50 transition-colors cursor-default">
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* HOW CANDIDATES GET PLACED */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto">
        <div className="flex flex-col gap-4 mb-20 max-w-[600px]">
          <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
            How we find your perfect role.
          </h2>
        </div>

        <StepIndicator 
          steps={[
            { title: "Submit your profile", description: "Share your skills, experience, and what you're actually looking for." },
            { title: "Recruiter call", description: "A 20-min discovery conversation with a specialized recruiter." },
            { title: "Matched to roles", description: "Curated, targeted introductions. No mass-applications." },
            { title: "Supported through hiring", description: "Interview prep, briefing, and follow-up support." }
          ]} 
        />
      </section>

      {/* JOB LISTINGS PREVIEW */}
      <section id="open-roles" className="w-full py-24 px-6 bg-surface-1 border-y border-border-subtle">
        <div className="max-w-[1200px] mx-auto">
          <span className="eyebrow block mb-10 text-center">Open roles right now</span>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <JobCard 
              title="Senior Backend Engineer" companyType="FinTech" location="Bangalore" salary="₹28–35 LPA"
              type="Full-time" skills={["Node.js", "AWS", "System Design"]}
            />
            <JobCard 
              title="Head of Sales MENA" companyType="SaaS" location="Dubai" salary="AED 25–32k/mo"
              type="Full-time" skills={["B2B Enterprise", "Arabic", "Team Lead"]}
            />
            <JobCard 
              title="Finance Manager" companyType="Logistics" location="Mumbai" salary="₹18–22 LPA"
              type="Full-time" skills={["FP&A", "Taxation", "Reporting"]}
            />
            <JobCard 
              title="UX Designer" companyType="Agency" location="Remote India" salary="₹12–18 LPA"
              type="Contract" skills={["Figma", "User Research", "Prototyping"]}
            />
            <JobCard 
              title="HR Business Partner" companyType="Healthcare" location="Riyadh" salary="SAR 18–24k/mo"
              type="Full-time" skills={["Employee Relations", "Compliance", "Strategy"]}
            />
            <JobCard 
              title="Data Analyst" companyType="E-commerce" location="Pune" salary="₹10–15 LPA"
              type="Full-time" skills={["SQL", "Tableau", "Python"]}
            />
          </div>
          
          <div className="flex justify-center">
            <Button variant="secondary" href="#open-roles">View all open roles &rarr;</Button>
          </div>
        </div>
      </section>

      {/* FOR FREELANCERS CALLOUT */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
              Freelancers & contract pros — we see you.
            </h2>
            <p className="text-[16px] text-text-muted leading-relaxed">
              We know the gig economy requires speed, clarity, and reliability. Join our specialized talent network for immediate, high-impact project roles.
            </p>
            <ul className="flex flex-col gap-3 my-4">
              {['Vetted project opportunities', 'Transparent payment terms', 'Direct client communication', 'Continuous pipeline of work'].map(item => (
                <li key={item} className="flex items-center gap-3 text-text-primary text-[14px]">
                  <span className="text-accent-teal">✓</span> {item}
                </li>
              ))}
            </ul>
            <div>
              <Button href="/contact" variant="primary">Join as a freelancer &rarr;</Button>
            </div>
          </div>

          <div className="bg-surface-2 border border-border-subtle rounded-[16px] p-8 flex flex-col gap-6 shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-teal/5 to-transparent pointer-events-none rounded-[16px]" />
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent-teal-dim text-accent-teal flex items-center justify-center font-sans font-medium text-[20px]">
                AS
              </div>
              <div className="flex flex-col">
                <h3 className="font-medium text-text-primary text-[18px]">Arjun Sharma</h3>
                <span className="text-text-muted text-[14px]">Senior React Native Developer</span>
              </div>
              <span className="ml-auto bg-accent-teal/20 text-accent-teal text-[11px] uppercase tracking-wide font-medium px-3 py-1 rounded-full">Available Now</span>
            </div>
            
            <div className="flex flex-col gap-2 border-t border-border-subtle/50 pt-4">
              <span className="text-[13px] text-text-muted uppercase tracking-wider font-medium">Top Skills</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {['React Native', 'TypeScript', 'Expo', 'Redux', 'iOS/Android Native'].map(s => (
                  <span key={s} className="px-3 py-1 bg-surface-3 rounded-[6px] text-[12px] text-text-muted border border-border-subtle/50">{s}</span>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between items-center border-t border-border-subtle/50 pt-4 mt-2">
              <div className="flex flex-col">
                <span className="text-[13px] text-text-muted">Hourly Rate</span>
                <span className="font-medium text-[15px] text-text-primary">$45/hr</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[13px] text-text-muted">Rating</span>
                <span className="font-medium text-[15px] text-accent-teal">★ 4.9/5 (12 projects)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="w-full py-24 px-6 bg-surface-1 border-y border-border-subtle">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard 
              quote="They didn't just send my CV around. They actually coached me before the interview and gave me inside context on the team culture."
              name="Rohan Desai" role="Placed as Product Manager"
            />
            <TestimonialCard 
              quote="I was looking to move from India to Dubai. KraftHire made the transition seamless and helped me understand the market standards."
              name="Farah Al-Sayed" role="Placed as Marketing Director"
            />
            <TestimonialCard 
              quote="As a freelancer, finding consistent, high-quality work is tough. KraftHire keeps my pipeline full with interesting projects."
              name="Dev Menon" role="Freelance UX Consultant"
            />
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <CtaStrip 
        title="Your next role starts with a conversation."
        description="No mass-apply. No black hole. A real recruiter, a real fit."
        primaryAction={{ label: "Share your profile \u2192", href: "/contact" }}
      />
    </div>
  );
}
