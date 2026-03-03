/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  Mail, 
  Menu, 
  X, 
  ArrowRight,
  Clock,
  Settings,
  Users
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="min-h-screen bg-charcoal-900 text-text-offwhite font-sans selection:bg-brand-orange selection:text-white">
      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal-900/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-orange rounded-sm flex items-center justify-center font-bold text-white">
              E
            </div>
            <span className="text-xl font-bold tracking-tight">EstiMate AI</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-medium text-text-muted hover:text-white transition-colors">How It Works</a>
            <a href="#pilot" className="text-sm font-medium text-text-muted hover:text-white transition-colors">Pilot</a>
            <a href="#faq" className="text-sm font-medium text-text-muted hover:text-white transition-colors">FAQ</a>
            <a href="#contact" className="text-sm font-medium text-text-muted hover:text-white transition-colors">Contact</a>
            <a 
              href="#pilot" 
              className="bg-brand-orange hover:bg-brand-orange-hover text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors"
            >
              Apply for Pilot Access
            </a>
          </div>

          {/* Mobile Nav Toggle */}
          <button className="md:hidden text-white" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-charcoal-800 border-b border-white/10 px-6 py-4 flex flex-col gap-4">
            <a href="#how-it-works" onClick={toggleMobileMenu} className="text-base font-medium text-text-muted hover:text-white">How It Works</a>
            <a href="#pilot" onClick={toggleMobileMenu} className="text-base font-medium text-text-muted hover:text-white">Pilot</a>
            <a href="#faq" onClick={toggleMobileMenu} className="text-base font-medium text-text-muted hover:text-white">FAQ</a>
            <a href="#contact" onClick={toggleMobileMenu} className="text-base font-medium text-text-muted hover:text-white">Contact</a>
            <a 
              href="#pilot" 
              onClick={toggleMobileMenu}
              className="bg-brand-orange text-center text-white px-5 py-3 rounded-md text-base font-semibold mt-2"
            >
              Apply for Pilot Access
            </a>
          </div>
        )}
      </nav>

      <main className="pt-20">
        {/* 1) HERO */}
        <section id="home" className="py-20 md:py-32 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse"></span>
              <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Built in Melbourne. Currently onboarding pilot residential builders.</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              AI-Powered Residential Estimating — <span className="text-brand-orange">Delivered in 48 Hours.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl">
              Upload your plans and receive a fully trade-broken, builder-ready estimate within 24–48 hours — without the manual measuring.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a href="#pilot" className="bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 rounded-md text-base font-semibold transition-colors text-center flex items-center justify-center gap-2">
                Apply for Pilot Access <ArrowRight size={18} />
              </a>
              <a href="#how-it-works" className="border border-white/20 hover:bg-white/5 text-white px-8 py-4 rounded-md text-base font-semibold transition-colors text-center">
                See How It Works
              </a>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6">
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <CheckCircle2 size={16} className="text-brand-orange" />
                <span>Founder-led delivery</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <CheckCircle2 size={16} className="text-brand-orange" />
                <span>24–48hr turnaround</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <CheckCircle2 size={16} className="text-brand-orange" />
                <span>Structured, trade-broken output</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] md:aspect-square bg-charcoal-800 rounded-xl border border-white/10 p-6 flex flex-col relative overflow-hidden shadow-2xl">
              {/* Abstract representation of plans to estimate */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="flex-1 border border-white/5 bg-charcoal-900 rounded-lg p-4 flex flex-col gap-3 opacity-50 translate-y-4 -rotate-2 scale-95 origin-bottom-left">
                <div className="h-4 w-1/3 bg-white/10 rounded"></div>
                <div className="h-32 w-full bg-white/5 rounded"></div>
                <div className="h-4 w-1/2 bg-white/10 rounded"></div>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="bg-charcoal-700 p-3 rounded-full border border-white/10 shadow-xl">
                  <ArrowRight size={24} className="text-brand-orange" />
                </div>
              </div>
              
              <div className="flex-1 border border-white/10 bg-charcoal-900 rounded-lg p-5 flex flex-col gap-4 z-20 shadow-2xl -translate-y-4 rotate-1">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="h-5 w-32 bg-white/20 rounded"></div>
                  <div className="h-5 w-16 bg-brand-orange/80 rounded"></div>
                </div>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-orange/50"></div>
                        <div className="h-3 w-24 bg-white/10 rounded"></div>
                      </div>
                      <div className="h-3 w-12 bg-white/20 rounded"></div>
                    </div>
                  ))}
                </div>
                <div className="mt-auto pt-3 border-t border-white/10 flex justify-between">
                  <div className="h-4 w-16 bg-white/10 rounded"></div>
                  <div className="h-4 w-20 bg-white/30 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2) PROBLEM */}
        <section className="py-20 md:py-32 bg-charcoal-800 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                Estimating Is the Hidden Bottleneck in Construction.
              </h2>
              
              <ul className="space-y-4">
                {[
                  "6+ hours per estimate",
                  "Manual plan measuring, line by line",
                  "Every revision means starting again",
                  "Spreadsheet and admin overload",
                  "Delays before work even begins"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <X className="text-brand-orange shrink-0 mt-0.5" size={20} />
                    <span className="text-lg text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="bg-charcoal-900 border-l-4 border-brand-orange p-6 rounded-r-lg">
                <p className="text-lg font-medium text-white">
                  Builders can lose 80–100+ hours per month to quoting and revisions.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col gap-6 md:pl-12">
              <h3 className="text-2xl md:text-3xl font-medium leading-relaxed">
                "Construction doesn't have a labour problem.<br/>
                It has a workflow problem.<br/>
                <span className="text-brand-orange">And estimating sits at the centre of it.</span>"
              </h3>
              <p className="text-xl text-text-muted mt-4">
                There's a better way to handle estimating.
              </p>
            </div>
          </div>
        </section>

        {/* 3) HOW IT WORKS */}
        <section id="how-it-works" className="py-20 md:py-32 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How EstiMate Works</h2>
            <p className="text-text-muted text-sm uppercase tracking-widest">Pilot stage: founder-led delivery for quality control.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-white/10 z-0"></div>
            
            {[
              {
                step: "01",
                title: "Send Plans",
                desc: "Upload PDFs or email your drawings.",
                icon: <FileText size={24} className="text-brand-orange" />
              },
              {
                step: "02",
                title: "We Process",
                desc: "EstiMate AI extracts quantities and assembles a structured estimate. Our team reviews for accuracy.",
                icon: <Settings size={24} className="text-brand-orange" />
              },
              {
                step: "03",
                title: "Receive Estimate",
                desc: "Get a builder-ready, trade-broken estimate delivered via email within 24–48 hours.",
                icon: <Clock size={24} className="text-brand-orange" />
              }
            ].map((item, i) => (
              <div key={i} className="bg-charcoal-800 border border-white/10 rounded-xl p-8 relative z-10 flex flex-col items-center text-center hover:border-white/20 transition-colors">
                <div className="w-16 h-16 bg-charcoal-900 border border-white/10 rounded-full flex items-center justify-center mb-6 shadow-lg">
                  {item.icon}
                </div>
                <div className="text-brand-orange font-mono text-sm font-bold mb-2">STEP {item.step}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4) OUTPUT PREVIEW */}
        <section className="py-20 md:py-32 bg-charcoal-800 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="aspect-[3/4] md:aspect-[4/5] bg-charcoal-900 rounded-xl border border-white/10 shadow-2xl overflow-hidden flex flex-col">
                {/* Fake PDF Header */}
                <div className="bg-charcoal-700 p-4 border-b border-white/10 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-text-muted" />
                    <span className="text-sm font-medium text-text-muted">Estimate_Smith_Residence.pdf</span>
                  </div>
                  <div className="text-xs text-text-muted">Page 1 of 4</div>
                </div>
                {/* Fake PDF Content */}
                <div className="p-8 flex-1 flex flex-col gap-6 bg-white text-charcoal-900">
                  <div className="flex justify-between items-end border-b border-gray-200 pb-4">
                    <div>
                      <h4 className="text-2xl font-bold">PROJECT ESTIMATE</h4>
                      <p className="text-sm text-gray-500 mt-1">123 Smith Street, Melbourne</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-brand-orange">$482,500.00</div>
                      <p className="text-xs text-gray-500">Excl. GST</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { trade: "01. Preliminaries", amount: "$24,500.00" },
                      { trade: "02. Earthworks", amount: "$12,800.00" },
                      { trade: "03. Concrete Slab", amount: "$38,400.00" },
                      { trade: "04. Framing", amount: "$65,200.00" },
                      { trade: "05. Roofing", amount: "$28,900.00" },
                    ].map((row, i) => (
                      <div key={i} className="flex justify-between text-sm border-b border-gray-100 pb-2">
                        <span className="font-medium">{row.trade}</span>
                        <span>{row.amount}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-auto bg-gray-50 p-4 rounded-md border border-gray-100">
                    <p className="text-xs text-gray-500 leading-relaxed">
                      * Quantities extracted via EstiMate AI. Please review all scope notes before issuing contracts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 flex flex-col gap-8">
              <h2 className="text-3xl md:text-4xl font-bold">What You Receive</h2>
              
              <ul className="space-y-6">
                {[
                  "Trade-by-trade breakdown",
                  "Clear quantities & scope notes",
                  "Revision-friendly format",
                  "Ready to review / adjust / send"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={18} className="text-brand-orange" />
                    </div>
                    <span className="text-lg font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <p className="text-text-muted text-sm italic border-l-2 border-white/20 pl-4 mt-4">
                Output format can be tailored to your workflow.
              </p>
            </div>
          </div>
        </section>

        {/* 5) PILOT OFFER */}
        <section id="pilot" className="py-20 md:py-32 px-6 max-w-4xl mx-auto text-center">
          <div className="bg-charcoal-800 border border-brand-orange/30 rounded-2xl p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-orange/20 via-brand-orange to-brand-orange/20"></div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Pilot Program: Limited Builder Intake</h2>
            
            <p className="text-lg md:text-xl text-text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
              We're onboarding a small number of residential builders to refine EstiMate v1. Pilot partners get priority turnaround, direct founder support, and early access pricing.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6 mb-12 text-left max-w-3xl mx-auto">
              <div className="bg-charcoal-900 p-5 rounded-lg border border-white/5">
                <Clock size={20} className="text-brand-orange mb-3" />
                <p className="font-medium text-sm">Priority 24–48hr delivery</p>
              </div>
              <div className="bg-charcoal-900 p-5 rounded-lg border border-white/5">
                <Users size={20} className="text-brand-orange mb-3" />
                <p className="font-medium text-sm">Direct founder support (Baylin & Ashton)</p>
              </div>
              <div className="bg-charcoal-900 p-5 rounded-lg border border-white/5">
                <CheckCircle2 size={20} className="text-brand-orange mb-3" />
                <p className="font-medium text-sm">Early access pricing locked in</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              <button className="bg-brand-orange hover:bg-brand-orange-hover text-white px-10 py-5 rounded-md text-lg font-bold transition-colors w-full sm:w-auto shadow-lg shadow-brand-orange/20">
                Apply for Pilot Access
              </button>
              <p className="text-sm text-text-muted mt-2">
                Not ready? <a href="#contact" className="text-white underline underline-offset-4 hover:text-brand-orange transition-colors">Join the email list for updates.</a>
              </p>
            </div>
          </div>
        </section>

        {/* 6) FOUNDERS / TRUST */}
        <section className="py-20 md:py-32 bg-charcoal-800 border-y border-white/5">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Built by Builders' Workflow Obsessives</h2>
              <p className="text-text-muted">Australian PTY LTD. Melbourne-based.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-charcoal-900 border border-white/10 rounded-xl p-6 flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-charcoal-700 border border-white/10 shrink-0 overflow-hidden">
                  {/* Placeholder for Baylin */}
                  <div className="w-full h-full flex items-center justify-center text-text-muted text-xs">Photo</div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Baylin Spencer</h3>
                  <p className="text-text-muted text-sm leading-relaxed">Operations, industry, delivery & customer outcomes.</p>
                </div>
              </div>
              
              <div className="bg-charcoal-900 border border-white/10 rounded-xl p-6 flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-charcoal-700 border border-white/10 shrink-0 overflow-hidden">
                  {/* Placeholder for Ashton */}
                  <div className="w-full h-full flex items-center justify-center text-text-muted text-xs">Photo</div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Ashton Dobbin</h3>
                  <p className="text-text-muted text-sm leading-relaxed">Product, AI systems, estimation workflow.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7) FAQ */}
        <section id="faq" className="py-20 md:py-32 px-6 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {[
              { q: "How fast is turnaround?", a: "24–48 hours for standard residential projects." },
              { q: "What types of projects?", a: "Residential new builds, renovations, and additions." },
              { q: "How do we send plans?", a: "You can upload PDFs directly through our portal or simply email your drawings to us." },
              { q: "Is it fully automated?", a: "It is AI-assisted with mandatory human review. Our founders review every estimate before it is sent back to ensure accuracy." },
              { q: "What does the output look like?", a: "You receive a trade-broken estimate in PDF and/or Excel format. The output can be tailored to match your specific workflow." },
              { q: "Pricing?", a: "Pilot pricing varies based on volume and project complexity. Apply for the pilot and we'll confirm exact pricing for your business." }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </section>
      </main>

      {/* 8) EMAIL CAPTURE FOOTER + CONTACT */}
      <footer id="contact" className="bg-charcoal-800 border-t border-white/10 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-orange rounded-sm flex items-center justify-center font-bold text-white">
                E
              </div>
              <span className="text-xl font-bold tracking-tight">EstiMate AI</span>
            </div>
            <p className="text-text-muted max-w-sm mb-8">
              AI-Powered Residential Estimating.<br/>
              Built in Melbourne for Australian builders.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-charcoal-900 border border-white/10 flex items-center justify-center text-text-muted hover:text-white hover:border-white/30 transition-colors">
                <span className="text-xs font-bold">IN</span>
              </a>
            </div>
          </div>
          
          <div className="bg-charcoal-900 border border-white/10 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-3">Join Early Access</h3>
            <p className="text-text-muted text-sm mb-6">
              Monthly insights on estimating workflow, quoting efficiency, and EstiMate progress.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-3 mb-6" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-charcoal-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors"
                required
              />
              <button type="submit" className="bg-brand-orange hover:bg-brand-orange-hover text-white px-6 py-3 rounded-md font-semibold transition-colors">
                Join
              </button>
            </form>
            
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <Mail size={16} />
              <span>Or email: <a href="mailto:hello@estimateai.com" className="text-white hover:text-brand-orange transition-colors">hello@estimateai.com</a></span>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
          <p>© {new Date().getFullYear()} EstiMate AI Pty Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string, key?: number | string }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-white/10 rounded-lg bg-charcoal-900 overflow-hidden">
      <button 
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold text-lg">{question}</span>
        {isOpen ? <ChevronUp size={20} className="text-brand-orange shrink-0" /> : <ChevronDown size={20} className="text-text-muted shrink-0" />}
      </button>
      
      <div 
        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-text-muted leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

