import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Shield } from 'lucide-react';

export const CTA = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="cta" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-14 lg:p-16 border border-brand-500/30 bg-gradient-to-b from-brand-950/80 via-slate-950 to-slate-950 text-center shadow-2xl shadow-brand-950/50">
          {/* Background decoration elements */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-300 text-xs font-semibold border border-brand-500/20 mb-6">
              <Shield className="w-3.5 h-3.5" /> 14-day Risk Free Trial
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Ready to automate your operations with intelligent agents?
            </h2>

            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-xl mx-auto">
              Join thousands of developers and engineering leaders saving hundreds of hours every week with NovaFlow.
            </p>

            {submitted ? (
              <div className="mt-8 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium inline-flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Thanks for signing up! We've sent your activation link to <span className="underline">{email}</span>.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
                />
                <button
                  type="submit"
                  className="whitespace-nowrap px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-lg shadow-brand-600/30 transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-brand-500/40"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <span>Instant provisioning</span>
              <span>&middot;</span>
              <span>Cancel anytime</span>
              <span>&middot;</span>
              <span>No credit card required</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
