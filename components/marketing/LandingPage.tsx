"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LandingPage() {
  const router = useRouter();
  const [monthlyInvoiced, setMonthlyInvoiced] = useState<number>(3000);
  const [activeTab, setActiveTab] = useState<"invoice" | "payout" | "supervision">("payout");

  // Calculations for 5% commission model
  const platformFee = Math.round(monthlyInvoiced * 0.05);
  const clinicianPayout = monthlyInvoiced - platformFee;
  const annualPayout = clinicianPayout * 12;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
      {/* Dynamic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-fuchsia-600/15 rounded-full blur-3xl" />
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-emerald-400 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-purple-500/25">
              E
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white">Echo</span>
              <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Stripe Connect Payouts (5% Fee)
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-purple-400 transition-colors">
              Features
            </a>
            <a href="#payout-calculator" className="hover:text-purple-400 transition-colors">
              Payout Calculator
            </a>
            <a href="#comparison" className="hover:text-purple-400 transition-colors">
              Fee Structure
            </a>
            <a href="#faq" className="hover:text-purple-400 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.push("/login")}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => router.push("/register")}
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-gradient-to-r from-purple-500 to-emerald-500 text-white hover:from-purple-400 hover:to-emerald-400 transition-all shadow-lg shadow-purple-500/25 cursor-pointer"
            >
              Onboard Stripe Connect
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
            </span>
            <span>Automated 95/5 Revenue Split via Stripe Connect</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Peer Consultations & Invoicing. <span className="gradient-text-echo">Paid Directly to Your Bank</span>.
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal">
            Echo is the financial co-pilot and consultation portal for licensed mental health clinicians. Send branded digital invoices, monetize peer supervision, and receive 95% net payouts with zero monthly subscription fees.
          </p>

          {/* Hero CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => router.push("/register")}
              className="w-full sm:w-auto px-8 py-4 text-base font-bold rounded-xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-400 text-white hover:opacity-95 transition-all shadow-xl shadow-purple-500/30 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Connect Stripe Payouts (0$ Upfront)</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

            <a
              href="#payout-calculator"
              className="w-full sm:w-auto px-8 py-4 text-base font-semibold rounded-xl glass-card text-slate-200 hover:text-white hover:border-purple-500/40 transition-all flex items-center justify-center space-x-2"
            >
              <span>Calculate Net Payouts</span>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 pt-8 border-t border-slate-800/60 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-slate-400 text-xs font-medium">
            <div className="flex items-center justify-center space-x-2 glass-panel py-3 px-4 rounded-xl">
              <span className="text-purple-400">💳</span>
              <span>Stripe Connect Express</span>
            </div>
            <div className="flex items-center justify-center space-x-2 glass-panel py-3 px-4 rounded-xl">
              <span className="text-emerald-400">⚡</span>
              <span>Direct Bank Deposit</span>
            </div>
            <div className="flex items-center justify-center space-x-2 glass-panel py-3 px-4 rounded-xl">
              <span className="text-fuchsia-400">🧾</span>
              <span>PDF Receipt Generation</span>
            </div>
            <div className="flex items-center justify-center space-x-2 glass-panel py-3 px-4 rounded-xl">
              <span className="text-purple-400">📜</span>
              <span>CEU & Ethics AI Logging</span>
            </div>
          </div>

          {/* Interactive Invoice & Payout Interactive Demo Card */}
          <div className="mt-14 max-w-4xl mx-auto glass-panel rounded-2xl p-6 border border-slate-800 text-left shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400">Echo Financial & Consult Hub v1.8</span>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveTab("payout")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === "payout"
                      ? "bg-purple-500 text-white shadow-md shadow-purple-500/20"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  Stripe Payout Split
                </button>
                <button
                  onClick={() => setActiveTab("invoice")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === "invoice"
                      ? "bg-purple-500 text-white shadow-md shadow-purple-500/20"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  Digital Invoice
                </button>
                <button
                  onClick={() => setActiveTab("supervision")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === "supervision"
                      ? "bg-purple-500 text-white shadow-md shadow-purple-500/20"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  CEU Tracker
                </button>
              </div>
            </div>

            {activeTab === "payout" && (
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="bg-slate-900/90 p-4 rounded-xl border border-emerald-500/30 flex justify-between items-center">
                  <div>
                    <span className="text-emerald-400 font-bold">INV-2026-0042</span> Specialized Trauma Consultation
                    <div className="text-[11px] text-slate-400 mt-1">Client: Bay Area Counseling Group</div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-white">$450.00</span>
                    <div className="text-[10px] text-emerald-400">95% Net Payout: $427.50</div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                  <span>Stripe Connect Destination Account: acct_1Npi29X...</span>
                  <span className="text-emerald-400 font-bold">Status: TRANSFERRED</span>
                </div>
              </div>
            )}

            {activeTab === "invoice" && (
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-purple-300">Dr. Marcus Vance, PsyD</h4>
                      <p className="text-[11px] text-slate-400">Clinical Psychology & Supervisory Consults</p>
                    </div>
                    <span className="bg-purple-500/20 text-purple-300 text-[10px] px-2.5 py-1 rounded-full border border-purple-500/30">
                      1-CLICK STRIPE CHECKOUT LINK
                    </span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-800 text-slate-300 font-sans text-xs">
                    "2 Hours Clinical Case Supervision & Differential Diagnosis Audit (Rate: $175/hr = $350.00)"
                  </div>
                </div>
              </div>
            )}

            {activeTab === "supervision" && (
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                  <div className="flex justify-between items-center">
                    <span className="text-emerald-400 font-bold">Ethics & Clinical Supervision Log</span>
                    <span className="text-slate-400">42 / 50 Hours Completed</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-emerald-400 h-full w-[84%]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feature Benefit Grid */}
      <section id="features" className="py-16 md:py-24 relative z-10 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-purple-400 mb-2">
              Financial & Consultation Tools
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Monetize Consultations & Bill Clients Seamlessly
            </p>
            <p className="mt-4 text-slate-400 text-base">
              Echo handles the financial overhead so you can focus entirely on high-value clinical work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-2xl text-purple-400 mb-6">
                  💳
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Stripe Connect Payouts</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Onboard in 2 minutes. Accept all major credit cards. 95% of gross invoice revenue is directly wired to your bank account.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs font-semibold text-purple-400">
                Automated 95/5 Revenue Split →
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-2xl text-emerald-400 mb-6">
                  🧾
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Instant Digital Invoicing</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Create itemized invoices for client sessions or peer consultations with automatic invoice numbering and PDF export options.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs font-semibold text-emerald-400">
                1-Click Stripe Checkout Links →
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center text-2xl text-fuchsia-400 mb-6">
                  📋
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Supervision & CEU Tracker</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Log clinical supervision hours, track supervisee progress, and log ethics CEUs for annual state board license renewals.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs font-semibold text-fuchsia-400">
                Statutory Licensure Compliant →
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-2xl text-purple-400 mb-6">
                  🔥
                </div>
                <h3 className="text-xl font-bold text-white mb-3">The Hearth Peer Feed</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Join an anonymous, NPI-verified community feed to discuss clinical burnout, practice management, and wellness checks.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs font-semibold text-purple-400">
                Burnout Protection Network →
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-2xl text-emerald-400 mb-6">
                  🤖
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Ethics AI Co-Pilot</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Instant AI guidance on state board ethical codes, dual-relationship boundaries, and mandatory reporting protocols.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs font-semibold text-emerald-400">
                AI Ethical Code Assistant →
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center text-2xl text-fuchsia-400 mb-6">
                  🛡️
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Coverage & Leave Finder</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Find verified local or telehealth clinicians to cover client emergencies during planned vacations or medical leave.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs font-semibold text-fuchsia-400">
                Practice Continuity Protection →
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Payout Calculator */}
      <section id="payout-calculator" className="py-16 md:py-24 relative z-10 glass-panel border-t border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400 mb-2 block">
              Transparent 5% Platform Fee
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              See Your Net Clinician Payouts
            </h2>
            <p className="mt-3 text-slate-400 text-base">
              No monthly subscription cost. We only earn when you successfully process consultation invoices.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            <div className="lg:col-span-6 glass-card rounded-2xl p-8 border border-slate-800 space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="invoiced-amount" className="text-sm font-semibold text-slate-200">Monthly Invoiced Volume ($)</label>
                  <span className="text-xl font-black text-purple-400">${monthlyInvoiced.toLocaleString()}</span>
                </div>
                <input
                  id="invoiced-amount"
                  type="range"
                  min={500}
                  max={15000}
                  step={250}
                  value={monthlyInvoiced}
                  onChange={(e) => setMonthlyInvoiced(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>$500/mo</span>
                  <span>$15,000/mo</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 space-y-2">
                <div className="flex justify-between">
                  <span>Gross Invoice Revenue:</span>
                  <span className="font-bold text-white">${monthlyInvoiced.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Echo Platform Convenience Fee (5%):</span>
                  <span className="font-bold text-purple-400">-${platformFee.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 glass-panel rounded-2xl p-8 border border-purple-500/30 glow-purple flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                  Calculated Net Direct Deposit
                </span>

                <div className="mt-4 bg-slate-900/90 p-5 rounded-xl border border-emerald-500/30">
                  <span className="text-xs text-slate-400 block">Monthly Net Payout (95%)</span>
                  <span className="text-4xl font-black text-emerald-400 mt-1 block">
                    ${clinicianPayout.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-400 mt-1 block">
                    Directly deposited into your connected bank account via Stripe Express.
                  </span>
                </div>

                <div className="mt-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-slate-400 block">Annual Net Clinician Payout</span>
                    <span className="text-xl font-bold text-white mt-0.5 block">
                      ${annualPayout.toLocaleString()}/yr
                    </span>
                  </div>
                  <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1.5 rounded-lg font-semibold border border-purple-500/30">
                    $0 Subscription Costs
                  </span>
                </div>
              </div>

              <button
                onClick={() => router.push("/register")}
                className="w-full py-3.5 text-sm font-bold rounded-xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-400 text-white hover:opacity-95 transition-all shadow-lg shadow-purple-500/20 cursor-pointer"
              >
                Onboard Stripe Connect & Keep 95%
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure Comparison */}
      <section id="comparison" className="py-16 md:py-24 relative z-10 border-b border-slate-800/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Comparing Payment Processing Models
            </h2>
            <p className="text-slate-400 mt-2 text-sm">
              See why clinicians choose Echo's 5% transparent commission platform fee over high fixed EHR costs.
            </p>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/90 text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-4 px-6">Billing Model</th>
                  <th className="py-4 px-4 text-center">Monthly Fixed Fee</th>
                  <th className="py-4 px-4 text-center">Processing Cut</th>
                  <th className="py-4 px-6 text-center text-purple-400 bg-purple-500/10">Echo Platform</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                <tr>
                  <td className="py-4 px-6 font-medium text-white">Traditional EHR Systems</td>
                  <td className="py-4 px-4 text-center text-red-400">$99 – $299 / mo</td>
                  <td className="py-4 px-4 text-center text-yellow-400">3.5% + 30¢ per charge</td>
                  <td className="py-4 px-6 text-center text-purple-300 font-bold bg-purple-500/5">$0 Fixed Fee</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium text-white">Medical Billing Agencies</td>
                  <td className="py-4 px-4 text-center text-slate-400">$0 setup</td>
                  <td className="py-4 px-4 text-center text-red-400">7% – 12% gross revenue</td>
                  <td className="py-4 px-6 text-center text-purple-300 font-bold bg-purple-500/5">5% Total Commission</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium text-white">Stripe Connect Direct Payouts</td>
                  <td className="py-4 px-4 text-center text-slate-400">Slow manual transfers</td>
                  <td className="py-4 px-4 text-center text-slate-400">Variable vendor fees</td>
                  <td className="py-4 px-6 text-center text-emerald-400 font-bold bg-purple-500/5">✓ Automated 95% Payout</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24 relative z-10 glass-panel border-t border-slate-800/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2>
            <p className="text-slate-400 mt-2 text-sm">Everything you need to know about Echo payouts & fees.</p>
          </div>

          <div className="space-y-4">
            <div className="glass-card rounded-xl p-6 border border-slate-800">
              <h3 className="text-base font-bold text-white mb-2">How does the 5% platform fee work?</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                When a client or peer pays an invoice generated through Echo, Stripe automatically takes the 5% application fee (`application_fee_amount`) to maintain the platform, and instantly transfers the remaining 95% (`destination`) to your connected bank account.
              </p>
            </div>

            <div className="glass-card rounded-xl p-6 border border-slate-800">
              <h3 className="text-base font-bold text-white mb-2">Are there any monthly subscription costs?</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                None. Echo operates purely on a 5% transaction commission model. If you don't process any client or consultation invoices in a given month, your fee is exactly $0.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800/80 text-slate-500 text-xs text-center z-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-purple-500 flex items-center justify-center text-white font-bold text-xs">
              E
            </div>
            <span className="font-bold text-slate-300">Echo Financial & Consultation Network</span>
          </div>
          <p>© {new Date().getFullYear()} McMillan General Services. Powered by Stripe Connect.</p>
        </div>
      </footer>
    </div>
  );
}
