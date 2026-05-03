import * as React from "react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Product",
  description: "Experience the KraftHire hiring platform. Manage pipelines, review vetted candidates, and track hiring analytics all in one place.",
}
import { Button } from "@/components/ui/Button"
import { CtaStrip } from "@/components/ui/CtaStrip"

export default function ProductPage() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full pt-32 pb-20 px-6 max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <span className="eyebrow mb-6">The KraftHire platform</span>
        
        <h1 className="font-serif text-[64px] leading-[1.1] tracking-tight mb-6 max-w-[900px] text-text-primary">
          Recruitment, made transparent.
        </h1>
        
        <p className="font-sans text-[17px] text-text-muted leading-relaxed max-w-[700px] mb-10">
          Track every mandate, every candidate, and every conversation in one clean dashboard — built for companies and candidates alike.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
          <Button href="/contact" variant="primary">
            Request access &rarr;
          </Button>
          <Button href="/contact" variant="ghost">
            See a demo &nearr;
          </Button>
        </div>
      </section>

      {/* PRODUCT FEATURE HIGHLIGHTS */}
      <section className="w-full py-24 px-6 border-y border-border-subtle bg-surface-1">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-32">
          
          {/* Feature 1: Left text, Right visual */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-6 order-2 lg:order-1">
              <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
                Live mandate dashboard
              </h2>
              <p className="text-[16px] text-text-muted leading-relaxed">
                See real-time status of every active role. Know exactly who is in the pipeline and at what stage — from sourcing to placement.
              </p>
            </div>
            <div className="order-1 lg:order-2 bg-surface-2 border border-border-subtle rounded-[16px] p-6 shadow-2xl relative overflow-hidden h-[300px] flex flex-col">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-border-subtle/50">
                <span className="text-[14px] font-medium">Active Roles</span>
                <span className="text-text-muted text-[13px]">Updated 2 mins ago</span>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between p-3 rounded-[8px] bg-surface-3 border border-border-subtle/50">
                  <span className="text-[14px] font-medium">Senior Backend Eng</span>
                  <span className="text-[11px] bg-accent-blue/10 text-accent-blue px-2 py-1 rounded-full uppercase tracking-wider font-medium">Interview</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-[8px] bg-surface-3 border border-border-subtle/50">
                  <span className="text-[14px] font-medium">Head of Sales MENA</span>
                  <span className="text-[11px] bg-warning/10 text-warning px-2 py-1 rounded-full uppercase tracking-wider font-medium">Shortlisted</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-[8px] bg-surface-3 border border-border-subtle/50 opacity-50">
                  <span className="text-[14px] font-medium">Finance Manager</span>
                  <span className="text-[11px] bg-accent-teal/10 text-accent-teal px-2 py-1 rounded-full uppercase tracking-wider font-medium">Placed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Right text, Left visual */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-1 bg-surface-2 border border-border-subtle rounded-[16px] p-6 shadow-2xl relative overflow-hidden h-[300px] flex gap-4">
              <div className="flex-1 bg-surface-3 rounded-[8px] border border-border-subtle/50 p-4 flex flex-col gap-3">
                <span className="text-[13px] font-medium text-text-muted">Shortlisted (3)</span>
                <div className="h-[40px] bg-surface-1 rounded border border-border-subtle/30"></div>
                <div className="h-[40px] bg-surface-1 rounded border border-border-subtle/30"></div>
                <div className="h-[40px] bg-surface-1 rounded border border-border-subtle/30"></div>
              </div>
              <div className="flex-1 bg-surface-3 rounded-[8px] border border-border-subtle/50 p-4 flex flex-col gap-3">
                <span className="text-[13px] font-medium text-text-muted">Interviewing (1)</span>
                <div className="h-[60px] bg-surface-1 rounded border border-accent-teal/30"></div>
              </div>
              <div className="flex-1 bg-surface-3 rounded-[8px] border border-border-subtle/50 p-4 flex flex-col gap-3 opacity-50">
                <span className="text-[13px] font-medium text-text-muted">Offer Sent</span>
              </div>
            </div>
            <div className="flex flex-col gap-6 order-2">
              <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
                Candidate pipeline view
              </h2>
              <p className="text-[16px] text-text-muted leading-relaxed">
                Every candidate we send is tracked — their status, notes, and your feedback, all in one visual kanban board.
              </p>
            </div>
          </div>

          {/* Feature 3: Left text, Right visual */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-6 order-2 lg:order-1">
              <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
                Recruiter communication hub
              </h2>
              <p className="text-[16px] text-text-muted leading-relaxed">
                No more email threads. Message your dedicated recruiter, share feedback, and approve shortlists directly in the platform.
              </p>
            </div>
            <div className="order-1 lg:order-2 bg-surface-2 border border-border-subtle rounded-[16px] p-6 shadow-2xl relative overflow-hidden h-[300px] flex flex-col">
              <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent-teal-dim text-accent-teal flex items-center justify-center text-[11px] font-medium">SK</div>
                  <div className="bg-surface-3 border border-border-subtle/50 rounded-[8px] rounded-tl-none p-3 max-w-[80%]">
                    <p className="text-[13px] text-text-primary">I've added two new profiles for the Tech Lead role. Take a look when you have a moment.</p>
                  </div>
                </div>
                <div className="flex gap-3 flex-row-reverse">
                  <div className="w-8 h-8 rounded-full bg-surface-3 text-text-primary flex items-center justify-center text-[11px] font-medium">YOU</div>
                  <div className="bg-accent-teal/10 border border-accent-teal/20 text-text-primary rounded-[8px] rounded-tr-none p-3 max-w-[80%]">
                    <p className="text-[13px]">Thanks! Profile 1 looks perfect. Let's schedule a call.</p>
                  </div>
                </div>
              </div>
              <div className="h-[40px] bg-surface-3 rounded-[8px] border border-border-subtle/50 mt-4 flex items-center px-4 text-[13px] text-text-muted">
                Type your message...
              </div>
            </div>
          </div>

          {/* Feature 4: Right text, Left visual */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-1 bg-surface-2 border border-border-subtle rounded-[16px] p-6 shadow-2xl relative overflow-hidden h-[300px] flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-3 rounded-[8px] border border-border-subtle/50 p-4">
                  <span className="text-[12px] text-text-muted block mb-1">Time to hire</span>
                  <span className="text-[24px] font-serif text-text-primary">18 days</span>
                </div>
                <div className="bg-surface-3 rounded-[8px] border border-border-subtle/50 p-4">
                  <span className="text-[12px] text-text-muted block mb-1">Offer acceptance</span>
                  <span className="text-[24px] font-serif text-accent-teal">92%</span>
                </div>
              </div>
              <div className="flex-1 bg-surface-3 rounded-[8px] border border-border-subtle/50 p-4 flex items-end gap-2">
                <div className="w-1/6 bg-accent-teal/40 h-[40%] rounded-t-sm"></div>
                <div className="w-1/6 bg-accent-teal/60 h-[60%] rounded-t-sm"></div>
                <div className="w-1/6 bg-accent-teal/80 h-[50%] rounded-t-sm"></div>
                <div className="w-1/6 bg-accent-teal h-[90%] rounded-t-sm"></div>
                <div className="w-1/6 bg-accent-teal h-[100%] rounded-t-sm"></div>
                <div className="w-1/6 bg-accent-teal/70 h-[70%] rounded-t-sm"></div>
              </div>
            </div>
            <div className="flex flex-col gap-6 order-2">
              <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary">
                Analytics & reporting
              </h2>
              <p className="text-[16px] text-text-muted leading-relaxed">
                Track time-to-hire, acceptance rates, and retention metrics across all your mandates. Make data-driven hiring decisions.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PLATFORM AVAILABILITY */}
      <section className="w-full py-24 px-6 max-w-[1200px] mx-auto text-center flex flex-col items-center">
        <h2 className="font-serif text-[42px] leading-[1.2] text-text-primary mb-6">
          Available as a web platform.
        </h2>
        <p className="font-sans text-[16px] text-text-muted leading-relaxed max-w-[600px] mb-12">
          Desktop-first, mobile-accessible. No app install needed. Accessible from India and the Gulf.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {['Web-based', 'Mobile-friendly', 'Invite your team'].map(pill => (
            <span key={pill} className="px-6 py-3 bg-surface-2 border border-border-subtle rounded-[24px] text-[14px] text-text-primary font-medium">
              {pill}
            </span>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <CtaStrip 
        title="See it in action."
        description="Request a live demo and we'll walk you through everything in 20 minutes."
        primaryAction={{ label: "Book a demo \u2192", href: "/contact" }}
      />
    </div>
  );
}
