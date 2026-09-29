import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'How does NovaFlow differ from legacy automation tools like Zapier?',
      a: 'NovaFlow is built ground-up for modern engineering teams. Unlike linear trigger-and-action tools, NovaFlow features autonomous AI agents capable of reasoning, multi-step problem solving, typed TypeScript workflows, native database/VPC connectors, and local CLI emulation.',
    },
    {
      q: 'Can I host NovaFlow inside our private cloud or VPC?',
      a: 'Yes! On our Enterprise plan, NovaFlow offers single-tenant VPC deployments, AWS ECS/EKS helm charts, and air-gapped support so sensitive customer data never leaves your perimeter.',
    },
    {
      q: 'Do I need deep programming knowledge to use NovaFlow?',
      a: 'Not at all. NovaFlow provides both a visual drag-and-drop workflow canvas for product managers and operators, as well as a full code-first TypeScript/Python SDK for developers who prefer version-controlled code.',
    },
    {
      q: 'What LLM models and providers are supported?',
      a: 'NovaFlow integrates out-of-the-box with OpenAI (GPT-4o), Anthropic (Claude 3.5 Sonnet), Google Gemini, AWS Bedrock, and open-source models via Ollama or vLLM. You can bring your own API keys or use our managed high-speed pool.',
    },
    {
      q: 'What is your uptime SLA and support level?',
      a: 'Starter and Pro plans feature 99.9% uptime with 24/7 ticket and community support. Enterprise customers receive a 99.99% uptime SLA guarantee, dedicated Slack channel, and a named technical account manager.',
    },
  ];

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-400 font-semibold text-sm tracking-wider uppercase">Got Questions?</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-2">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Everything you need to know about getting started with NovaFlow.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl border border-slate-800 overflow-hidden transition-colors hover:border-slate-700"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-semibold text-white">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-brand-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/40 pt-4 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
