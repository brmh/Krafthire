"use client";

import * as React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { PillBadge } from "@/components/ui/PillBadge"

export default function ContactPage() {
  const [userType, setUserType] = useState('company')

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="w-full pt-32 pb-16 px-6 max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <span className="eyebrow mb-6">Let's talk</span>
        
        <h1 className="font-serif text-[64px] leading-[1.1] tracking-tight mb-6 max-w-[900px] text-text-primary">
          Start with a conversation.
        </h1>
        
        <p className="font-sans text-[17px] text-text-muted leading-relaxed max-w-[700px]">
          Whether you're a company looking to hire or a professional ready for your next move — we're here.
        </p>
      </section>

      {/* SPLIT LAYOUT — FORM + INFO */}
      <section className="w-full py-12 px-6 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          
          {/* Left (Form Panel) */}
          <div className="lg:col-span-7 bg-surface-1 border-[0.5px] border-border-subtle rounded-[24px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-teal/5 blur-[100px] rounded-full pointer-events-none" />
            <h2 className="font-serif text-[32px] text-text-primary mb-8">Get in touch</h2>
            
            <form className="flex flex-col gap-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] text-text-muted font-medium">Your name</label>
                  <input type="text" className="bg-surface-2 border border-border-subtle rounded-[8px] px-4 py-3 text-[14px] text-text-primary focus:outline-none focus:border-accent-teal/50 transition-colors" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] text-text-muted font-medium">Email address</label>
                  <input type="email" className="bg-surface-2 border border-border-subtle rounded-[8px] px-4 py-3 text-[14px] text-text-primary focus:outline-none focus:border-accent-teal/50 transition-colors" placeholder="john@example.com" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-[13px] text-text-muted font-medium">I am a:</label>
                <div className="flex flex-wrap gap-4">
                  {['company', 'candidate', 'freelancer'].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <div className="relative flex items-center justify-center">
                        <input 
                          type="radio" 
                          name="userType" 
                          className="peer sr-only" 
                          checked={userType === type}
                          onChange={() => setUserType(type)}
                        />
                        <div className="w-4 h-4 rounded-full border border-border-subtle peer-checked:border-accent-teal flex items-center justify-center">
                          {userType === type && <div className="w-2 h-2 rounded-full bg-accent-teal" />}
                        </div>
                      </div>
                      <span className="text-[14px] text-text-primary capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {userType === 'company' && (
                <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="text-[13px] text-text-muted font-medium">Company name</label>
                  <input type="text" className="bg-surface-2 border border-border-subtle rounded-[8px] px-4 py-3 text-[14px] text-text-primary focus:outline-none focus:border-accent-teal/50 transition-colors" placeholder="Acme Inc" />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-[13px] text-text-muted font-medium">
                  {userType === 'company' ? "Role you're hiring for" : "Job you're seeking"}
                </label>
                <input type="text" className="bg-surface-2 border border-border-subtle rounded-[8px] px-4 py-3 text-[14px] text-text-primary focus:outline-none focus:border-accent-teal/50 transition-colors" placeholder="e.g. Senior Frontend Engineer" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] text-text-muted font-medium">Region</label>
                <div className="relative">
                  <select className="w-full bg-surface-2 border border-border-subtle rounded-[8px] px-4 py-3 text-[14px] text-text-primary focus:outline-none focus:border-accent-teal/50 transition-colors appearance-none">
                    <option value="both">Both India & Gulf</option>
                    <option value="india">India</option>
                    <option value="gulf">Gulf (Middle East)</option>
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-text-muted">
                    <svg fill="none" height="16" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="16"><path d="M6 9l6 6 6-6"></path></svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] text-text-muted font-medium">Message <span className="text-text-subtle">(Optional)</span></label>
                <textarea rows={4} className="bg-surface-2 border border-border-subtle rounded-[8px] px-4 py-3 text-[14px] text-text-primary focus:outline-none focus:border-accent-teal/50 transition-colors resize-none" placeholder="Tell us more about what you need..."></textarea>
              </div>

              <div className="mt-4">
                <Button variant="primary" type="submit" className="w-full md:w-auto">
                  Send message &rarr;
                </Button>
              </div>
            </form>
          </div>

          {/* Right (Info Panel) */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-12 py-8 lg:px-8">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="eyebrow">Contact info</span>
                <a href="mailto:hello@krafthire.com" className="font-serif text-[24px] text-text-primary hover:text-accent-teal transition-colors">hello@krafthire.com</a>
                <a href="https://linkedin.com/company/krafthire" target="_blank" rel="noopener noreferrer" className="text-[15px] text-text-muted hover:text-text-primary transition-colors flex items-center gap-2 mt-2">
                  LinkedIn &nearr;
                </a>
              </div>
              <div className="flex items-center gap-3 bg-surface-2 border border-border-subtle w-fit px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-accent-teal animate-pulse" />
                <span className="text-[13px] text-text-primary">We reply within 1 business day</span>
              </div>
            </div>

            <div className="w-full h-[1px] bg-border-subtle/50" />

            <div className="flex flex-col gap-6">
              <span className="eyebrow">Offices</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <span className="font-sans font-medium text-[16px] text-text-primary">India</span>
                  <p className="text-[14px] text-text-muted leading-relaxed">
                    Ajmer, Rajasthan<br />
                    (+ remote across India)
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-sans font-medium text-[16px] text-text-primary">Gulf</span>
                  <p className="text-[14px] text-text-muted leading-relaxed">
                    Dubai, UAE<br />
                    (remote-first)
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full h-[1px] bg-border-subtle/50" />

            <div className="flex flex-col gap-2 bg-surface-2 p-6 rounded-[12px] border-l-2 border-l-accent-teal">
              <span className="font-serif text-[18px] text-text-primary">We're human.</span>
              <p className="text-[14px] text-text-muted leading-relaxed">
                No bots. No auto-replies. A real recruiter will read your message and get back to you directly.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOR COMPANIES CALLOUT */}
      <section className="w-full py-16 px-6 max-w-[1200px] mx-auto mb-20">
        <div className="bg-surface-2 border border-border-subtle rounded-[16px] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-[28px] text-text-primary">Hiring right now?</h3>
            <p className="text-[15px] text-text-muted">Share your mandate and get your first shortlist in 48 hours.</p>
          </div>
          <Button variant="white" href="/contact">
            Submit a mandate &rarr;
          </Button>
        </div>
      </section>
    </div>
  );
}
