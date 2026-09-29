import React, { useState } from 'react';
import { Check, Sparkles, HelpCircle } from 'lucide-react';

export const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annual'

  const plans = [
    {
      name: 'Starter',
      description: 'Ideal for early-stage startups and agile developers automating basic workflows.',
      priceMonthly: 29,
      priceAnnual: 22,
      popular: false,
      features: [
        'Up to 25,000 automated actions / mo',
        '5 active AI Agent pipelines',
        'Standard 50+ integrations (Slack, Sheets, GitHub)',
        '1-day execution history retention',
        'Community & Email support',
      ],
      ctaText: 'Start Free 14-day Trial',
      ctaVariant: 'secondary',
    },
    {
      name: 'Pro',
      description: 'Perfect for fast-growing companies requiring multi-agent AI execution and speed.',
      priceMonthly: 89,
      priceAnnual: 69,
      popular: true,
      features: [
        'Up to 200,000 automated actions / mo',
        'Unlimited AI Agent pipelines',
        '500+ premium integrations & webhooks',
        '30-day execution history & full tracing',
        'Parallel concurrency (up to 50 threads)',
        'Priority 24/7 Slack & ticket support',
        'Custom webhooks & TypeScript SDK',
      ],
      ctaText: 'Start 14-day Pro Trial',
      ctaVariant: 'primary',
    },
    {
      name: 'Enterprise',
      description: 'Dedicated infrastructure, VPC peering, custom SLAs, and compliance for large organizations.',
      priceMonthly: 'Custom',
      priceAnnual: 'Custom',
      popular: false,
      features: [
        'Unlimited automated actions & agents',
        'Self-hosted or dedicated single-tenant VPC',
        'Custom fine-tuned AI models & private LLMs',
        '99.99% uptime SLA with dedicated TAM',
        'SOC2 Type II, HIPAA & GDPR compliance',
        'Custom SSO (SAML, Okta, Azure AD)',
        'Custom integration development',
      ],
      ctaText: 'Contact Enterprise Sales',
      ctaVariant: 'secondary',
    },
  ];

  return (
    <section id="pricing" className="py-24 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-brand-700/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-brand-400 font-semibold text-sm tracking-wider uppercase">
            Simple, Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mt-3">
            Scale seamlessly from first test to enterprise volume
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            No surprise overage fees. Upgrade or downgrade anytime with 1-click.
          </p>

          {/* Billing switcher */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                billingCycle === 'annual'
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual Billing
              <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const price = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;
            return (
              <div
                key={idx}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'glass-panel-glow border-2 border-brand-500 shadow-2xl shadow-brand-600/20 scale-105 z-10'
                    : 'glass-panel border border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-500 text-white text-xs font-bold tracking-wider uppercase shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-400 min-h-[40px]">{plan.description}</p>

                  {/* Price */}
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white">
                      {typeof price === 'number' ? `$${price}` : price}
                    </span>
                    {typeof price === 'number' && (
                      <span className="text-slate-400 text-sm font-medium">/ month</span>
                    )}
                  </div>
                  {typeof price === 'number' && billingCycle === 'annual' && (
                    <div className="text-xs text-brand-300 mt-1 font-medium">Billed annually (${price * 12}/yr)</div>
                  )}

                  {/* Feature list */}
                  <div className="mt-8 space-y-3.5 pt-6 border-t border-slate-800/80">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-3">
                      What's included:
                    </span>
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-300 leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Button */}
                <div className="mt-10 pt-4">
                  <a
                    href="#cta"
                    className={`w-full py-3.5 px-4 rounded-xl text-center text-sm font-semibold block transition-all duration-200 ${
                      plan.popular
                        ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-600/30 hover:shadow-brand-500/50'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:text-white'
                    }`}
                  >
                    {plan.ctaText}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee footer */}
        <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <HelpCircle className="w-4 h-4 text-slate-500" />
          <span>Need custom concurrency, self-hosted deployment, or on-premise SLA? <a href="#cta" className="text-brand-400 underline hover:text-brand-300">Talk to our solutions architects</a></span>
        </div>
      </div>
    </section>
  );
};
