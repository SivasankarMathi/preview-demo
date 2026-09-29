import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  const reviews = [
    {
      content:
        'NovaFlow cut down our customer provisioning flow from 4 days of manual back-and-forth to 90 seconds. Our engineering team gained back roughly 30 hours per week.',
      author: 'Elena Rostova',
      role: 'VP of Engineering',
      company: 'Synthetix AI',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: 5,
    },
    {
      content:
        'The TypeScript SDK combined with autonomous fallback agents has made our financial reconciliation pipelines virtually indestructible. 100% recommended.',
      author: 'Marcus Vance',
      role: 'Head of Infrastructure',
      company: 'PayFlow Capital',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      rating: 5,
    },
    {
      content:
        'We evaluated Zapier, Make, and internal Temporal setups. NovaFlow gives the perfect balance: zero-boilerplate agent logic with enterprise SOC2 rigor.',
      author: 'Sarah Jenkins',
      role: 'Chief Technology Officer',
      company: 'HyperGrowth Scale',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-brand-400 font-semibold text-sm tracking-wider uppercase">
            Proven Results
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mt-3">
            Loved by fast-moving teams across the globe
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            See how engineering and operations teams transform their velocity with NovaFlow.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="glass-panel p-8 rounded-3xl border border-slate-800 flex flex-col justify-between hover:border-brand-500/30 transition-all duration-300"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-6 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-300 text-base leading-relaxed italic">
                  "{rev.content}"
                </p>
              </div>

              {/* Author footer */}
              <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center gap-4">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-12 h-12 rounded-full object-cover border border-brand-500/40"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{rev.author}</h4>
                  <p className="text-xs text-slate-400">
                    {rev.role} &middot; <span className="text-brand-300">{rev.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
